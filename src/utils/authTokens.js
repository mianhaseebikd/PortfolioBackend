import crypto from "crypto";

const TOKEN_SECRET = process.env.ADMIN_TOKEN_SECRET || "portfolio-admin-secret";
const PASSWORD_SECRET = process.env.ADMIN_PASSWORD_SECRET || "portfolio-password-secret";

const base64UrlEncode = (value) =>
  Buffer.from(value).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");

const base64UrlDecode = (value) => {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  return Buffer.from(padded, "base64").toString();
};

const hashPassword = (password) =>
  crypto.createHmac("sha256", PASSWORD_SECRET).update(String(password)).digest("hex");

const createAdminToken = (payload) => {
  const body = base64UrlEncode(JSON.stringify(payload));
  const signature = crypto
    .createHmac("sha256", TOKEN_SECRET)
    .update(body)
    .digest("hex");
  return `${body}.${signature}`;
};

const verifyAdminToken = (token) => {
  if (!token || typeof token !== "string") return null;

  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  const expected = crypto
    .createHmac("sha256", TOKEN_SECRET)
    .update(body)
    .digest("hex");

  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return null;
  }

  const payload = JSON.parse(base64UrlDecode(body));
  if (payload.exp && Date.now() > payload.exp) {
    return null;
  }

  return payload;
};

const parseBearerToken = (value) => {
  if (!value) return null;
  const [scheme, token] = value.split(" ");
  return scheme === "Bearer" ? token : value;
};

export {
  hashPassword,
  createAdminToken,
  verifyAdminToken,
  parseBearerToken,
};
