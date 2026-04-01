export function decodeToken(token : string) {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64").toString(),
    );
    return payload;
  } catch (e) { 
    return null;
  }
}
