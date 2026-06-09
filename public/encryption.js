/**
 * Encryption utilities for secure card data handling
 * Uses Web Crypto API for client-side encryption
 */

class CardEncryption {
  constructor() {
    this.algorithm = 'AES-GCM';
    this.keyLength = 256;
  }

  /**
   * Generate a random encryption key
   * @returns {Promise<CryptoKey>} - Encryption key
   */
  async generateKey() {
    return await window.crypto.subtle.generateKey(
      {
        name: this.algorithm,
        length: this.keyLength
      },
      true, // extractable
      ['encrypt', 'decrypt']
    );
  }

  /**
   * Generate a random initialization vector (IV)
   * @returns {Uint8Array} - Random IV
   */
  generateIV() {
    return window.crypto.getRandomValues(new Uint8Array(12));
  }

  /**
   * Encrypt card data
   * @param {string} data - Plain text data to encrypt
   * @param {CryptoKey} key - Encryption key
   * @returns {Promise<{encryptedData: string, iv: string}>} - Encrypted data and IV
   */
  async encryptData(data, key) {
    try {
      const iv = this.generateIV();
      const encoder = new TextEncoder();
      const encodedData = encoder.encode(data);

      const encryptedBuffer = await window.crypto.subtle.encrypt(
        {
          name: this.algorithm,
          iv: iv
        },
        key,
        encodedData
      );

      // Convert to base64 for storage/transmission
      const encryptedArray = new Uint8Array(encryptedBuffer);
      const encryptedBase64 = btoa(String.fromCharCode(...encryptedArray));
      const ivBase64 = btoa(String.fromCharCode(...iv));

      return {
        encryptedData: encryptedBase64,
        iv: ivBase64
      };
    } catch (error) {
      throw new Error(`Encryption failed: ${error.message}`);
    }
  }

  /**
   * Decrypt card data
   * @param {string} encryptedData - Base64 encoded encrypted data
   * @param {string} iv - Base64 encoded IV
   * @param {CryptoKey} key - Decryption key
   * @returns {Promise<string>} - Decrypted data
   */
  async decryptData(encryptedData, iv, key) {
    try {
      const encryptedArray = Uint8Array.from(
        atob(encryptedData),
        c => c.charCodeAt(0)
      );
      const ivArray = Uint8Array.from(
        atob(iv),
        c => c.charCodeAt(0)
      );

      const decryptedBuffer = await window.crypto.subtle.decrypt(
        {
          name: this.algorithm,
          iv: ivArray
        },
        key,
        encryptedArray
      );

      const decoder = new TextDecoder();
      return decoder.decode(decryptedBuffer);
    } catch (error) {
      throw new Error(`Decryption failed: ${error.message}`);
    }
  }

  /**
   * Validate credit card number using Luhn algorithm
   * @param {string} cardNumber - Card number to validate
   * @returns {boolean} - Valid or not
   */
  validateCardNumber(cardNumber) {
    const digits = cardNumber.replace(/\D/g, '');
    
    if (digits.length < 13 || digits.length > 19) {
      return false;
    }

    let sum = 0;
    let isEven = false;

    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits[i], 10);

      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  }

  /**
   * Validate expiry date (MM/YY format)
   * @param {string} expiryDate - Expiry date to validate
   * @returns {boolean} - Valid or not
   */
  validateExpiryDate(expiryDate) {
    const [month, year] = expiryDate.split('/');
    
    if (!month || !year || month.length !== 2 || year.length !== 2) {
      return false;
    }

    const monthNum = parseInt(month, 10);
    const yearNum = parseInt(year, 10);

    if (monthNum < 1 || monthNum > 12) {
      return false;
    }

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;

    if (yearNum < currentYear) {
      return false;
    }

    if (yearNum === currentYear && monthNum < currentMonth) {
      return false;
    }

    return true;
  }

  /**
   * Validate CVV (3-4 digits)
   * @param {string} cvv - CVV to validate
   * @returns {boolean} - Valid or not
   */
  validateCVV(cvv) {
    const cvvNum = cvv.replace(/\D/g, '');
    return cvvNum.length === 3 || cvvNum.length === 4;
  }

  /**
   * Format card number (add spaces every 4 digits)
   * @param {string} cardNumber - Card number to format
   * @returns {string} - Formatted card number
   */
  formatCardNumber(cardNumber) {
    return cardNumber.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
  }

  /**
   * Mask card number (show only last 4 digits)
   * @param {string} cardNumber - Card number to mask
   * @returns {string} - Masked card number
   */
  maskCardNumber(cardNumber) {
    const lastFour = cardNumber.replace(/\D/g, '').slice(-4);
    return `**** **** **** ${lastFour}`;
  }

  /**
   * Hash sensitive data using SHA-256
   * @param {string} data - Data to hash
   * @returns {Promise<string>} - Hashed data in hex format
   */
  async hashData(data) {
    try {
      const encoder = new TextEncoder();
      const encodedData = encoder.encode(data);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', encodedData);
      
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      
      return hashHex;
    } catch (error) {
      throw new Error(`Hashing failed: ${error.message}`);
    }
  }
}

// Export for use
const cardEncryption = new CardEncryption();
