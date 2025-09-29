import crypto from "crypto";

export function createHmac(n) {
  const bytes = crypto.randomBytes(32);
  const secretKey = bytes.toString("hex");
  const randomInt = bytes.readUInt32BE(0);
  const mortysChoice = (randomInt % n) + 1;
  const hmac = crypto
    .createHmac("sha256", secretKey)
    .update(mortysChoice.toString())
    .digest("hex");
  return { hmac, mortysChoice, secretKey };
}
