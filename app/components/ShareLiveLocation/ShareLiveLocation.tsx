"use client";

import React, { useEffect, useState, useMemo } from "react";
import { jwtDecode } from "jwt-decode";
import { Box, Grid, Typography } from "@mui/material";
import StyledTrackingPage from "./sharelivetrackig"; // adjust j accordingly
import aesjs from "aes-js";
import moment from "moment";
import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  gql,
} from "@apollo/client";
import { ApolloProvider, useQuery } from "@apollo/client/react";
import { setContext } from "@apollo/client/link/context";
import config from "@/config";
import useIsTabVisible from "@/hooks/useIsTabVisible";
import axios from "axios";

// Queries
const LIVE_LOCATION_QUERY_FOR_FMS = gql`
  query GetLatestFmsObdData($uniqueId: String!) {
    getLatestFmsObdData(uniqueId: $uniqueId) {
      status
      vehicles {
        uniqueId
        trackingStatus
        address
        vehicleNumber
        vehicleModel
        vehicleType
        chassisNumber
        fuelType
        lastOnline
        trackingDataAvailable
        obdDataAvailable
        latitude
        longitude
        gpsSignal
        healthStatus
        speed
        batteryVoltage
        odometer
        currentGear
        airConditioner
        driveMode
        vehicleRegistrationNumber
      }
    }
  }
`;

const LIVE_LOCATION_QUERY_FOR_WARROOM = gql`
  query GetLatestFmsObdData($uniqueId: String!) {
    getLatestFmsObdData(uniqueId: $uniqueId) {
      status
      vehicles {
        uniqueId
        trackingStatus
        address
        vehicleNumber
        vehicleModel
        vehicleType
        chassisNumber
        fuelType
        adblueConsumption
        vehIssues
        lastOnline
        trackingDataAvailable
        obdDataAvailable
        latitude
        longitude
        direction
        gpsSignal
        speed
        fuelLevel
        remainingFuel
        fuel_tank_capacity
        adblueLevel
        mileage
        batteryVoltage
        engineOilTemperature
        engineCoolantTemperature
        ambientAirTemperature
        engineRpm
        odometer
        hourmeter
        faultCodes {
          code
          description
          faultType
          vehicleType
        }
        healthStatus
        distanceTripA
        distanceTripB
        fuelEfficiencyTripA
        fuelEfficiencyTripB
        inducementTimeTorque
        inducementTimeSpeed
        driverName
        contactNumber
        rfid
        countryCode
        license
        distanceToService
        hoursToService
        isHA
        isHB
        currentGear
        adblueQuality
        airConditioner
        adblueConsumption
        fuelConsumption
        driveMode
        cng_distance_trip_A
        cng_distance_trip_B
        cng_relayed_by_cluster_trip_A
        cng_relayed_by_cluster_trip_B
        obdDistance_from_cng_ecu
        cng_gas_pressure
        serviceData {
          serviceCount
          distanceToService
          hoursToService
          dayOfSaleToService
        }
        ambient_pressure
        vehicleRegistrationNumber
        parivaahanDetails {
          fitUpTo
          insuranceUpto
          puccNumber
          puccUpto
          permitNumber
          permitValidFrom
          permitValidUpto
          nationalPermitNumber
          nationalPermitUpto
          nationalPermitIssuedBy
          SaarathiProUpto
        }
      }
    }
  }
`;

function ShareLiveLocationInner({
  token,
  decodedData,
}: {
  token: string | null;
  decodedData: any;
}) {
  const uniqueId = decodedData?.uniqueId;

  const {
    data: fmsData,
    loading: fmsLoading,
    error: fmsError,
    startPolling: startFmsPolling,
    stopPolling: stopFmsPolling,
  } = useQuery(LIVE_LOCATION_QUERY_FOR_FMS, {
    variables: { uniqueId },
    fetchPolicy: "network-only",
    pollInterval: 10000,
    skip: decodedData?.source !== "FMS",
  });

  const isTabVisible = useIsTabVisible();

  useEffect(() => {
    if (!uniqueId) return;

    if (isTabVisible) {
      startFmsPolling(10000);
    } else {
      stopFmsPolling();
    }

    return () => {
      stopFmsPolling();
    };
  }, [isTabVisible, decodedData]);

  if (!uniqueId) {
    return (
      <Grid
        container
        height="100vh"
        width="100vw"
        justifyContent="center"
        alignContent="center"
      >
        <Grid item>
          <Typography variant="h5">Invalid URL.</Typography>
        </Grid>
      </Grid>
    );
  }

  const expiration = moment.unix(decodedData.exp);
  const isExpired = expiration.isBefore(moment());

  if (isExpired) {
    return (
      <Grid
        container
        height="100vh"
        width="100vw"
        justifyContent="center"
        alignItems="center"
        sx={{ textAlign: "center" }}
      >
        <Grid item>
          <Typography
            sx={{
              fontSize: "50px",
              fontWeight: 1000,
              fontFamily: "Manrope",
            }}
          >
            Url expired !!!.
          </Typography>
        </Grid>
      </Grid>
    );
  }

  const isLoading = fmsLoading;
  const isError = fmsError;
  const vehicleData = fmsData?.getLatestFmsObdData?.vehicles ?? [];

  if (isLoading) return <div>Loading location...</div>;
  if (isError) return <div>Error loading location: {isError.message}</div>;

  return decodedData.source === "FMS" ? (
    <StyledTrackingPage vehicleData={vehicleData} expiration={expiration} />
  ) : (
    // <StyledTrackingPageWarRoom
    //   vehicleData={vehicleData}
    //   expiration={expiration}
    // />
    <> </>
  );
}
const key = [23, 12, 75, 34, 89, 43, 65, 32, 92, 45, 12, 75, 27, 67, 44, 54];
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
function encryptAES(text: any) {
  // Ensure we operate on a string
  const textBytes = aesjs.utils.utf8.toBytes(String(text));
  const aesCtr = new aesjs.ModeOfOperation.ctr(key, new aesjs.Counter(5));
  const encryptedBytes = aesCtr.encrypt(textBytes);
  const encryptedHex = aesjs.utils.hex.fromBytes(encryptedBytes);
  return encryptedHex;
}
function ShareLiveLocation() {
  const [token, setToken] = useState<string | null>(null);
  const [decodedData, setDecodedData] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromUrl = params.get("token");
    if (tokenFromUrl) {
      setToken(tokenFromUrl);
      setDecodedData(jwtDecode(tokenFromUrl));
    }
  }, []);
  const httpLink = createHttpLink({
    uri: config.GRAPHQL_HTTP_URL,
    fetch: (uri: any, options: any) => {
      // ALWAYS include Authorization header; if no real token, send "Bearer null"

      // Build headers:
      // - Do NOT set Content-Type when options.body is FormData so axios can set boundary
      // - Otherwise set application/json
      const baseHeaders = {
        ...(options?.headers || {}),
        authorization: `Bearer ${token}`,
      };

      // If it's FormData, let fetchApiResponse send FormData (axios will add correct Content-Type)
      if (options?.body instanceof FormData) {
        const headers = { ...baseHeaders }; // no explicit Content-Type
        return fetchApiResponse(uri, options?.body, headers);
      }

      const bodyString =
        typeof options?.body === "string"
          ? options?.body
          : JSON.stringify(options?.body);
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
  const authLink = setContext((_, { headers }) => {
    const token = localStorage.getItem("token") || "null";
    return {
      headers: {
        ...headers,
        authorization: `Bearer ${token}`,
      },
    };
  });
  const apolloClient = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
  });

  if (!apolloClient) {
    return <div>Loading...</div>;
  }

  return (
    <ApolloProvider client={apolloClient}>
      <ShareLiveLocationInner token={token} decodedData={decodedData} />
    </ApolloProvider>
  );
}

export default ShareLiveLocation;
