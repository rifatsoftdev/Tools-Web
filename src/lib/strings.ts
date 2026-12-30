export function randomString(length: number, charset: string): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let result = '';
  for (let i = 0; i < length; i++) {
    result += charset[bytes[i] % charset.length];
  }
  return result;
}

export function randomStrings(count: number, length: number, charset: string): string[] {
  const results: string[] = [];
  for (let i = 0; i < count; i++) {
    results.push(randomString(length, charset));
  }
  return results;
}
