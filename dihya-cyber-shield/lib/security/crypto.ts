/** AES-256-GCM encryption for client-side vault (Web Crypto API). */

const IV_LEN = 12;

function toBase64(buf: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(buf)));
}

function fromBase64(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deriveKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const saltBytes = new Uint8Array(salt);
  const base = await crypto.subtle.importKey("raw", enc.encode(passphrase), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: saltBytes, iterations: 120_000, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

export async function encryptText(plaintext: string, passphrase: string): Promise<string> {
  const enc = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(IV_LEN));
  const key = await deriveKey(passphrase, salt);
  const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(plaintext));
  return JSON.stringify({
    v: 1,
    salt: toBase64(salt.buffer),
    iv: toBase64(iv.buffer),
    data: toBase64(cipher),
  });
}

export async function decryptText(payload: string, passphrase: string): Promise<string> {
  const { salt, iv, data } = JSON.parse(payload) as { salt: string; iv: string; data: string };
  const key = await deriveKey(passphrase, fromBase64(salt));
  const ivBytes = new Uint8Array(fromBase64(iv));
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: ivBytes },
    key,
    new Uint8Array(fromBase64(data))
  );
  return new TextDecoder().decode(plain);
}

export interface VaultEntry {
  id: string;
  label: string;
  encrypted: string;
  createdAt: string;
}

export const VAULT_STORAGE_KEY = "a7-password-vault";
