/**
 * Main application logic for Secure Card Encryption
 */

class SecureCardApp {
  constructor() {
    this.encryptionKey = null;
    this.debugMode = true;
    this.cardTypes = {
      visa: /^4[0-9]{12}(?:[0-9]{3})?$/,
      mastercard: /^5[1-5][0-9]{14}$/,
      amex: /^3[47][0-9]{13}$/,
      discover: /^6(?:011|5[0-9]{2})[0-9]{12}$/
    };

    this.init();
  }

  async init() {
    this.log('Initializing Secure Card App...');
    
    // Generate encryption key
    try {
      this.encryptionKey = await cardEncryption.generateKey();
      this.log('Encryption key generated successfully');
    } catch (error) {
      this.error('Failed to generate encryption key:', error);
    }

    // Attach event listeners
    this.attachEventListeners();
    this.log('Event listeners attached');

    // Update last update time
    document.getElementById('lastUpdate').textContent = `Last updated: ${new Date().toLocaleString()}`;
  }

  attachEventListeners() {
    const form = document.getElementById('cardForm');
    const cardNumberInput = document.getElementById('cardNumber');
    const expiryInput = document.getElementById('expiryDate');
    const cvvInput = document.getElementById('cvv');
    const cardHolderInput = document.getElementById('cardHolder');

    // Form submission
    form.addEventListener('submit', (e) => this.handleFormSubmit(e));

    // Real-time validation and preview updates
    cardHolderInput.addEventListener('input', (e) => this.updateCardPreview('holder', e.target.value));
    cardNumberInput.addEventListener('input', (e) => this.handleCardNumberInput(e));
    expiryInput.addEventListener('input', (e) => this.handleExpiryInput(e));
    cvvInput.addEventListener('input', (e) => this.validateCVV(e));
  }

  updateCardPreview(field, value) {
    const holderDisplay = document.getElementById('holderDisplay');
    const expiryDisplay = document.getElementById('expiryDisplay');

    switch (field) {
      case 'holder':
        holderDisplay.textContent = value || 'Your Name';
        break;
      case 'expiry':
        expiryDisplay.textContent = value || 'MM/YY';
        break;
    }
  }

  handleCardNumberInput(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formatted = '';

    // Allow only digits
    value = value.replace(/\D/g, '');

    // Format as groups of 4
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) {
        formatted += ' ';
      }
      formatted += value[i];
    }

    e.target.value = formatted;

    // Detect card type
    this.detectCardType(value);

    // Clear error
    this.clearError('numberError');

    // Real-time validation
    if (value.length === 16) {
      if (!cardEncryption.validateCardNumber(value)) {
        this.showError('numberError', 'Invalid card number');
      } else {
        this.clearError('numberError');
      }
    }
  }

  handleExpiryInput(e) {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';

    if (value.length > 0) {
      formatted = value.substring(0, 2);
      if (value.length > 2) {
        formatted += '/' + value.substring(2, 4);
      }
    }

    e.target.value = formatted;
    this.updateCardPreview('expiry', formatted);
    this.clearError('expiryError');

    // Validate if complete
    if (formatted.length === 5) {
      if (!cardEncryption.validateExpiryDate(formatted)) {
        this.showError('expiryError', 'Card expired or invalid date');
      } else {
        this.clearError('expiryError');
      }
    }
  }

  validateCVV(e) {
    const value = e.target.value.replace(/\D/g, '');
    e.target.value = value;

    if (value.length >= 3) {
      if (!cardEncryption.validateCVV(value)) {
        this.showError('cvvError', 'Invalid CVV (3-4 digits)');
      } else {
        this.clearError('cvvError');
      }
    }
  }

  detectCardType(cardNumber) {
    const cardTypeEl = document.getElementById('cardType');
    let type = 'Unknown';

    for (const [name, regex] of Object.entries(this.cardTypes)) {
      if (regex.test(cardNumber)) {
        type = name.toUpperCase();
        break;
      }
    }

    cardTypeEl.textContent = type;
  }

  async handleFormSubmit(e) {
    e.preventDefault();

    // Reset errors
    this.clearAllErrors();

    // Get form data
    const cardHolder = document.getElementById('cardHolder').value.trim();
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;
    const amount = parseFloat(document.getElementById('amount').value);

    // Validate all fields
    if (!this.validateFormData(cardHolder, cardNumber, expiryDate, cvv, amount)) {
      return;
    }

    // Show loading state
    this.showLoadingState();

    try {
      // Encrypt sensitive data
      const encryptedCard = await this.encryptCardData(cardNumber);
      const encryptedCVV = await this.encryptCardData(cvv);
      const cardHash = await cardEncryption.hashData(cardNumber);

      this.log('Card data encrypted successfully');
      this.log(`Encrypted card: ${encryptedCard.encryptedData.substring(0, 50)}...`);
      this.log(`Card hash: ${cardHash}`);

      // Send to server
      const response = await this.sendToServer({
        encryptedCard: encryptedCard.encryptedData,
        cardIV: encryptedCard.iv,
        encryptedCVV: encryptedCVV.encryptedData,
        cvvIV: encryptedCVV.iv,
        cardHash: cardHash,
        cardHolder: cardHolder,
        amount: amount,
        timestamp: new Date().toISOString()
      });

      if (response.success) {
        this.showSuccess(response, cardNumber, amount);
        document.getElementById('cardForm').reset();
        this.updateCardPreview('holder', 'Your Name');
        this.updateCardPreview('expiry', 'MM/YY');
      } else {
        throw new Error(response.error || 'Payment processing failed');
      }
    } catch (error) {
      this.error('Payment processing error:', error);
      this.showError('numberError', `Error: ${error.message}`);
    } finally {
      this.hideLoadingState();
    }
  }

  validateFormData(holder, cardNumber, expiry, cvv, amount) {
    let isValid = true;

    if (!holder || holder.length < 2) {
      this.showError('holderError', 'Invalid card holder name');
      isValid = false;
    }

    if (!cardEncryption.validateCardNumber(cardNumber)) {
      this.showError('numberError', 'Invalid card number');
      isValid = false;
    }

    if (!cardEncryption.validateExpiryDate(expiry)) {
      this.showError('expiryError', 'Invalid or expired card');
      isValid = false;
    }

    if (!cardEncryption.validateCVV(cvv)) {
      this.showError('cvvError', 'Invalid CVV');
      isValid = false;
    }

    if (amount <= 0 || amount > 999999.99) {
      this.showError('amountError', 'Invalid amount');
      isValid = false;
    }

    return isValid;
  }

  async encryptCardData(data) {
    try {
      return await cardEncryption.encryptData(data, this.encryptionKey);
    } catch (error) {
      throw new Error(`Encryption failed: ${error.message}`);
    }
  }

  async sendToServer(payload) {
    try {
      const response = await fetch('/api/process-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Server communication failed: ${error.message}`);
    }
  }

  showSuccess(response, cardNumber, amount) {
    const maskedCard = cardEncryption.maskCardNumber(cardNumber);
    
    document.getElementById('resultTxnId').textContent = response.transactionId;
    document.getElementById('resultAmount').textContent = amount.toFixed(2);
    document.getElementById('resultCard').textContent = maskedCard;
    document.getElementById('resultTimestamp').textContent = new Date(response.timestamp).toLocaleString();
    
    document.getElementById('encryptionDetails').textContent = 
      `Algorithm: AES-256-GCM\n` +
      `Status: ✅ Successfully Encrypted & Transmitted\n` +
      `Timestamp: ${response.timestamp}`;

    document.getElementById('resultsSection').style.display = 'block';
    window.scrollTo({ top: document.getElementById('resultsSection').offsetTop, behavior: 'smooth' });
  }

  showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
      element.textContent = message;
      element.style.display = 'block';
    }
  }

  clearError(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
      element.textContent = '';
      element.style.display = 'none';
    }
  }

  clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => {
      el.textContent = '';
      el.style.display = 'none';
    });
  }

  showLoadingState() {
    const submitBtn = document.getElementById('submitBtn');
    const btnLoader = document.getElementById('btnLoader');
    const btnText = submitBtn.querySelector('.btn-text');

    submitBtn.disabled = true;
    btnLoader.style.display = 'inline';
    btnText.style.display = 'none';

    document.getElementById('encryptionStatus').style.display = 'block';
  }

  hideLoadingState() {
    const submitBtn = document.getElementById('submitBtn');
    const btnLoader = document.getElementById('btnLoader');
    const btnText = submitBtn.querySelector('.btn-text');

    submitBtn.disabled = false;
    btnLoader.style.display = 'none';
    btnText.style.display = 'inline';

    document.getElementById('encryptionStatus').style.display = 'none';
  }

  log(message, data = null) {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = `[${timestamp}] ${message}`;
    console.log(logMessage, data);
    this.updateDebugLog(logMessage);
  }

  error(message, error) {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = `[${timestamp}] ❌ ${message}`;
    console.error(logMessage, error);
    this.updateDebugLog(logMessage);
  }

  updateDebugLog(message) {
    const debugLog = document.getElementById('debugLog');
    if (debugLog) {
      const timestamp = new Date().toLocaleTimeString();
      debugLog.textContent += `${message}\n`;
      // Keep only last 50 lines
      const lines = debugLog.textContent.split('\n');
      if (lines.length > 50) {
        debugLog.textContent = lines.slice(-50).join('\n');
      }
    }
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new SecureCardApp();
});
