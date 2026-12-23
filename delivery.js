import key from "./support-key.js";

const options = {
  credentials: "omit",
  referrerPolicy: "no-referrer",
  redirect: "error",
  cache: "no-store",
};
const encode = (data) => btoa(String.fromCharCode(...new Uint8Array(data)));
const decode = (data) => Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
const hex = (bytes) =>
  [...bytes].map((c) => c.toString(16).padStart(2, "0")).join("");
const repo = "Morrowind-Free/PulmoStudio-Resources";
const raw = "https://raw.githubusercontent.com/" + repo + "/main/endpoint.json";
async function lookup(url, api = false) {
  const r = await fetch(url, { ...options, signal: AbortSignal.timeout(7500) });
  if (!r.ok) throw Error();
  const data = await r.json();
  const host = (api ? JSON.parse(atob(data.content)) : data).url;
  if (
    typeof host !== "string" ||
    !/^https:\/\/[a-z0-9-]+\.(?:trycloudflare\.com|app\.lhr\.life|lhr\.life|localhost\.run|localhost\.dev)$/.test(
      host,
    )
  )
    throw Error();
  return host;
}
async function call(path, body) {
  const host = await lookup(
    "https://api.github.com/repos/" + repo + "/contents/endpoint.json",
    true,
  ).catch(() => lookup(raw + "?v=" + Math.floor(Date.now() / 120000)));
  const r = await fetch(host + "/v2/" + path, {
    ...options,
    body,
    method: "POST",
    signal: AbortSignal.timeout(18000),
  });
  if (!r.ok) throw Error();
  return await r.json();
}
export async function sendEnvelope(body) {
  const algo = { name: "RSA-OAEP", hash: "SHA-256" };
  const pub = await crypto.subtle.importKey("spki", decode(key), algo, false, [
    "wrapKey",
  ]);
  const aes = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt"],
  );
  const wrapped = await crypto.subtle.wrapKey("raw", aes, pub, algo);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const nonce = hex(crypto.getRandomValues(new Uint8Array(16)));
  const reply = hex(crypto.getRandomValues(new Uint8Array(32)));
  const bytes = new TextEncoder().encode(
    JSON.stringify({ nonce, sent: Math.floor(Date.now() / 1000), body, reply }),
  );
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    aes,
    bytes,
  );
  const payload = encode(
    await new Blob([wrapped, iv, ciphertext]).arrayBuffer(),
  );
  const receipt = await call("report", payload);
  if (
    receipt.nonce !== nonce ||
    receipt.number !== parseInt(nonce.slice(0, 12), 16)
  )
    throw Error();
  const credential = receipt.number + "-" + reply;
  try {
    sessionStorage.setItem("pulmo-reply", credential);
  } catch {}
  lastReceipt = credential;
  return receipt.number;
}
let lastReceipt = "";
export function receiptCode() {
  try {
    return lastReceipt || sessionStorage.getItem("pulmo-reply") || "";
  } catch {
    return lastReceipt;
  }
}
export async function getReply(code) {
  if (!/^\d{1,15}-[a-f0-9]{64}$/.test(code)) throw Error();
  const [id, secret] = code.split("-");
  const { result } = await call("reply", id);
  if (!result) return "暂未收到回复，请稍后再查。";
  const bytes = decode(result);
  const key = await crypto.subtle.importKey(
    "raw",
    Uint8Array.from(secret.match(/../g), (h) => parseInt(h, 16)),
    "AES-GCM",
    false,
    ["decrypt"],
  );
  const data = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: bytes.slice(0, 12) },
    key,
    bytes.slice(12),
  );
  return new TextDecoder().decode(data);
}
