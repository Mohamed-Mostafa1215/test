import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EncryptionService {
  private readonly algorithm = { name: 'AES-GCM', length: 256 };
  private key: CryptoKey | null = null;
  private readonly STORAGE_SALT = 'nisab-v1-salt';

  constructor() {}

  /**
   * Generates or retrieves a key from a simple passphrase (could be browser fingerprint or similar)
   * For the Hackathon, we use a consistent salt/passphrase pattern.
   */
  async initialize(): Promise<void> {
    if (this.key || typeof crypto === 'undefined' || !crypto.subtle) return;

    const encoder = new TextEncoder();
    const passphrase = encoder.encode('nisab-secure-vault-2026');
    
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      passphrase,
      'PBKDF2',
      false,
      ['deriveKey']
    );

    this.key = await crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: encoder.encode(this.STORAGE_SALT),
        iterations: 100000,
        hash: 'SHA-256'
      },
      keyMaterial,
      this.algorithm,
      false,
      ['encrypt', 'decrypt']
    );
  }

  async encrypt(data: string): Promise<string> {
    if (typeof crypto === 'undefined' || !crypto.subtle) return data; // Fallback for SSR
    await this.initialize();
    if (!this.key) return data;

    const encoder = new TextEncoder();
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encodedData = encoder.encode(data);

    const encryptedContent = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      this.key,
      encodedData
    );

    // Combine IV and Encrypted Content
    const combined = new Uint8Array(iv.length + encryptedContent.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(encryptedContent), iv.length);

    return btoa(String.fromCharCode(...combined));
  }

  async decrypt(encryptedBase64: string): Promise<string> {
    if (typeof crypto === 'undefined' || !crypto.subtle) return encryptedBase64;
    await this.initialize();
    if (!this.key) return encryptedBase64;

    const combined = new Uint8Array(
      atob(encryptedBase64).split('').map(c => c.charCodeAt(0))
    );

    const iv = combined.slice(0, 12);
    const data = combined.slice(12);

    const decryptedContent = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      this.key,
      data
    );

    return new TextDecoder().decode(decryptedContent);
  }
}
