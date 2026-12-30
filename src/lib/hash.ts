function leftRotate(value: number, shift: number) {
  return ((value << shift) | (value >>> (32 - shift))) >>> 0;
}

function addUnsigned(a: number, b: number) {
  return ((a >>> 0) + (b >>> 0)) >>> 0;
}

function uint8ToHex(bytes: Uint8Array): string {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function sha256(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return uint8ToHex(new Uint8Array(hash));
}

export async function sha384(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hash = await crypto.subtle.digest('SHA-384', data);
  return uint8ToHex(new Uint8Array(hash));
}

export async function sha512(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hash = await crypto.subtle.digest('SHA-512', data);
  return uint8ToHex(new Uint8Array(hash));
}

export async function sha1(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const msgBytes = encoder.encode(message);
  const bitLen = msgBytes.length * 8;
  const padLen = Math.ceil((msgBytes.length + 8) / 64) * 64;
  const blocks = new Uint8Array(padLen);
  blocks.set(msgBytes);
  blocks[msgBytes.length] = 0x80;
  const view = new DataView(blocks.buffer);
  view.setUint32(padLen - 4, bitLen, false);

  let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476;

  function sha1_f(t: number, b: number, c: number, d: number) {
    return t < 20 ? (b & c) | (~b & d) : t < 40 ? b ^ c ^ d : t < 60 ? (b & c) | (b & d) | (c & d) : b ^ c ^ d;
  }

  function sha1_k(t: number) {
    return t < 20 ? 0x5a827999 : t < 40 ? 0x6ed9eba1 : t < 60 ? 0x8f1bbcdc : 0xca62c1d6;
  }

  for (let offset = 0; offset < padLen; offset += 64) {
    const w = new Uint32Array(80);
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 80; i++) w[i] = leftRotate(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);

    let a = h0, b = h1, c = h2, d = h3, e = 0;
    for (let i = 0; i < 80; i++) {
      const temp = addUnsigned(leftRotate(a, 5), addUnsigned(sha1_f(i, b, c, d), addUnsigned(e, addUnsigned(sha1_k(i), w[i]))));
      e = d; d = c; c = leftRotate(b, 30); b = a; a = temp;
    }
    h0 = addUnsigned(h0, a); h1 = addUnsigned(h1, b); h2 = addUnsigned(h2, c); h3 = addUnsigned(h3, d);
  }

  const hex = (n: number) => n.toString(16).padStart(8, '0');
  return hex(h0) + hex(h1) + hex(h2) + hex(h3);
}

export async function md5(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const bitLen = data.length * 8;
  const padLen = Math.ceil((data.length + 8) / 64) * 64;
  const blocks = new Uint8Array(padLen);
  blocks.set(data);
  blocks[data.length] = 0x80;
  const view = new DataView(blocks.buffer);
  view.setUint32(padLen - 4, bitLen, true);

  let a = 0x67452301, b = 0xefcdab89, c = 0x98badcfe, d = 0x10325476;

  const s = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  const K = new Uint32Array([0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee, 0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501, 0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be, 0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821, 0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa, 0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8, 0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed, 0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a, 0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c, 0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70, 0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05, 0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665, 0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039, 0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1, 0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1, 0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391]);

  for (let i = 0; i < blocks.length; i += 64) {
    const x = new Uint32Array(16);
    for (let j = 0; j < 16; j++) x[j] = view.getUint32(i + j * 4, true);
    let aa = a, bb = b, cc = c, dd = d;
    for (let j = 0; j < 64; j++) {
      const f = j < 16 ? (bb & cc) | (~bb & dd) : j < 32 ? (dd & bb) | (~dd & cc) : j < 48 ? bb ^ cc ^ dd : cc ^ (bb | ~dd);
      const g = j < 16 ? j : j < 32 ? (5 * j + 1) % 16 : j < 48 ? (3 * j + 5) % 16 : (7 * j) % 16;
      const temp = addUnsigned(aa, addUnsigned(addUnsigned(f, K[j]), x[g]));
      dd = cc; cc = bb; bb = aa; aa = temp;
    }
    a = addUnsigned(a, aa); b = addUnsigned(b, bb); c = addUnsigned(c, cc); d = addUnsigned(d, dd);
  }

  const hex = (n: number) => n.toString(16).padStart(8, '0');
  return hex(a) + hex(b) + hex(c) + hex(d);
}

export function crc32(message: string): string {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  let crc = 0 ^ (-1 >>> 0);
  for (let i = 0; i < data.length; i++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ data[i]) & 0xff];
  }
  return ((crc ^ (-1)) >>> 0).toString(16).padStart(8, '0');
}

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

export function base64Encode(message: string): string {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(message);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

export function base64Decode(encoded: string): string {
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function urlEncode(message: string): string {
  return encodeURIComponent(message);
}

export function urlDecode(encoded: string): string {
  return decodeURIComponent(encoded);
}

export async function fileHash(
  file: File,
  algorithm: 'SHA-256' | 'SHA-384' | 'SHA-512'
): Promise<string> {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest(algorithm, buffer);
  return uint8ToHex(new Uint8Array(hashBuffer));
}

export async function hashText(
  text: string,
  algorithm: 'SHA-256' | 'SHA-384' | 'SHA-512' | 'SHA-1' | 'MD5'
): Promise<string> {
  switch (algorithm) {
    case 'SHA-256': return sha256(text);
    case 'SHA-384': return sha384(text);
    case 'SHA-512': return sha512(text);
    case 'SHA-1': return sha1(text);
    case 'MD5': return md5(text);
  }
}
