import {
  ApolloClient,
  createHttpLink,
  InMemoryCache,
 
  split,
} from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { setContext } from "@apollo/client/link/context";
import axios from "axios";
import aesjs from "aes-js";
import { WebSocketLink } from "@apollo/client/link/ws";
import { SubscriptionClient } from  "subscriptions-transport-ws";

import config from "../../config/index";
import { getMainDefinition } from "@apollo/client/utilities";

// --- AES key (same as your original file) ---
const key = [23, 12, 75, 34, 89, 43, 65, 32, 92, 45, 12, 75, 27, 67, 44, 54];

// Helper to get latest token (keeps parity with your existing code patterns)
const getLatestToken = () => {
  return localStorage.getItem("token") || "null";
};

// AES helpers
function encryptAES(text: string) {
  // Ensure we operate on a string
  const textBytes = aesjs.utils.utf8.toBytes(String(text));
  const aesCtr = new aesjs.ModeOfOperation.ctr(key, new aesjs.Counter(5));
  const encryptedBytes = aesCtr.encrypt(textBytes);
  const encryptedHex = aesjs.utils.hex.fromBytes(encryptedBytes);
  return encryptedHex;
}
function decryptAES(encryptedHex: string): Promise<string> {
  return new Promise((resolve) => {
    const CHUNK_SIZE = 64 * 1024; // 64 KB
    const aesCtr = new aesjs.ModeOfOperation.ctr(key, new aesjs.Counter(5));

    let decryptedText = "";
    let offset = 0;

    const processChunk = () => {
      const end = Math.min(offset + CHUNK_SIZE, encryptedHex.length);
      const chunkHex = encryptedHex.slice(offset, end);

      const encryptedBytes = aesjs.utils.hex.toBytes(chunkHex);
      const decryptedBytes = aesCtr.decrypt(encryptedBytes);

      decryptedText += new TextDecoder("utf-8", { fatal: false }).decode(
        new Uint8Array(decryptedBytes),
        { stream: true },
      );

      offset = end;

      if (offset < encryptedHex.length) {
        // Yield to event loop (prevents UI freeze)
        setTimeout(processChunk, 0);
      } else {
        resolve(decryptedText);
      }
    };

    processChunk();
  });
}

// Utility to create a Response-like object Apollo expects (mirrors your prior helper)
function createResponseFromAxiosResp(axiosResp: any, data: any) {
  data = data || axiosResp.data;
  // Wrap the processed data into a Response so apollo-link-http can read response.text()
  // Keep the status/headers fields that Response init supports.
  const init = {
    status: axiosResp.status,
    statusText: axiosResp.statusText,
    headers: axiosResp.headers,
  };
  return new Response(JSON.stringify(data), init);
}

// Use axios to send encrypted payload and decrypt the returned payload
const fetchApiResponse = async (url: string, reqBody: any, headers: any) => {
  try {
    // If reqBody is FormData, axios will handle it (multipart with boundary). Else send JSON string.
    const axiosResp = await axios.post(
      url,
      reqBody instanceof FormData ? reqBody : JSON.stringify(reqBody),
      {
        headers,
      },
    );

    // If server responds with { Payload: "<hex>" } decrypt and parse
    if (
      axiosResp &&
      axiosResp.data &&
      typeof axiosResp.data === "object" &&
      axiosResp.data.Payload
    ) {
      const decrypted = await decryptAES(axiosResp.data.Payload);
      let parsed;
      try {
        parsed = JSON.parse(decrypted);
        console.log("Decrypted response:", parsed);
      } catch (e) {
        console.error("Error parsing decrypted response JSON:", e);
        parsed = decrypted;
      }
      return Promise.resolve(createResponseFromAxiosResp(axiosResp, parsed));
    }

    // Otherwise pass through server response
    return Promise.resolve(
      createResponseFromAxiosResp(axiosResp, axiosResp.data),
    );
  } catch (error) {
    throw error;
  }
};

// createHttpLink with custom fetch to encrypt/decrypt
const httpLink = createHttpLink({
  uri: config.GRAPHQL_HTTP_URL,
  fetch: (uri: any, options: any) => {
    // ALWAYS include Authorization header; if no real token, send "Bearer null"
    const token = getLatestToken();
    // Build headers:
    // - Do NOT set Content-Type when options.body is FormData so axios can set boundary
    // - Otherwise set application/json
    const baseHeaders = {
      ...(options.headers || {}),
      authorization: `Bearer ${token}`,
    };

    // If it's FormData, let fetchApiResponse send FormData (axios will add correct Content-Type)
    if (options.body instanceof FormData) {
      const headers = { ...baseHeaders }; // no explicit Content-Type
      return fetchApiResponse(uri, options.body, headers);
    }

    const bodyString =
      typeof options.body === "string"
        ? options.body
        : JSON.stringify(options.body);

    // encrypt exact string that server expects
    const reqBody = {
      Payload: encryptAES(bodyString),
    };

    // send as JSON
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      Accept: "application/json",
      ...baseHeaders,
    };

    return fetchApiResponse(uri, reqBody, headers);
  },
});

const wsLink = new WebSocketLink(
  new SubscriptionClient(config.GRAPHQL_WS_URL, {
    reconnect: true,
    connectionParams: {
      Authorization: `Bearer ${getLatestToken()}`,
    },
  }),
);
// Keep authLink consistent with getLatestToken behavior
const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem("token") || "null";
  return {
    headers: {
      ...headers,
      authorization: `Bearer ${token}`,
    },
  };
});
const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === "OperationDefinition" &&
      definition.operation === "subscription"
    );
  },
  wsLink, // web socket connection for subscriptions
  httpLink, // http connection for query and mutation
);

const apolloClient = new ApolloClient({
  link: authLink.concat(splitLink),
  cache: new InMemoryCache(),
});

export { apolloClient, ApolloProvider };
