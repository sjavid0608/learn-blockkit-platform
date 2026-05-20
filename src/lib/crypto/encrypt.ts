import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default-dev-key-change-in-production';

/**
 * Encrypt a string value
 */
export function encryptValue(value: string): string {
  try {
    return CryptoJS.AES.encrypt(value, ENCRYPTION_KEY).toString();
  } catch (error) {
    console.error('Encryption error:', error);
    throw new Error('Encryption failed');
  }
}

/**
 * Decrypt a previously encrypted string
 */
export function decryptValue(encrypted: string): string {
  try {
    const bytes = CryptoJS.AES.decrypt(encrypted, ENCRYPTION_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);

    if (!decrypted) {
      throw new Error('Decryption resulted in empty string');
    }

    return decrypted;
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error('Decryption failed');
  }
}

/**
 * Encrypt an object
 */
export function encryptObject(obj: Record<string, any>): string {
  try {
    const json = JSON.stringify(obj);
    return encryptValue(json);
  } catch (error) {
    console.error('Object encryption error:', error);
    throw new Error('Object encryption failed');
  }
}

/**
 * Decrypt an object
 */
export function decryptObject<T = Record<string, any>>(encrypted: string): T {
  try {
    const json = decryptValue(encrypted);
    return JSON.parse(json) as T;
  } catch (error) {
    console.error('Object decryption error:', error);
    throw new Error('Object decryption failed');
  }
}

/**
 * Generate a hash (one-way) for password verification
 */
export function hashValue(value: string): string {
  return CryptoJS.SHA256(value + ENCRYPTION_KEY).toString();
}

/**
 * Compare a value with its hash
 */
export function verifyHash(value: string, hash: string): boolean {
  return hashValue(value) === hash;
}
