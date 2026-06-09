# 🔒 Secure Card Encryption

A professional-grade client-side encryption implementation for sensitive financial data protection. This web application demonstrates best practices for secure payment processing with end-to-end encryption.

## 🎯 Features

- **Client-Side Encryption**: All sensitive card data is encrypted in the browser before transmission
- **AES-256-GCM**: Industry-standard encryption algorithm for maximum security
- **Real-Time Validation**: Luhn algorithm, expiry date, and CVV validation
- **Card Type Detection**: Automatic detection of Visa, Mastercard, American Express, and Discover
- **PCI DSS Compliance**: Designed with security best practices in mind
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **No Sensitive Data Storage**: Card details are never stored on the server
- **Debug Mode**: Development-friendly debug console for transparency
- **CORS Support**: Configurable cross-origin resource sharing
- **Helmet Security**: HTTP headers security with Helmet.js

## 🚀 Getting Started

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm or yarn
- Modern web browser with Web Crypto API support

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/secure-card-encryption.git
   cd secure-card-encryption
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Update configuration** (if needed)
   ```bash
   # Edit .env file with your settings
   ```

### Running the Application

**Development Mode:**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

Visit `http://localhost:3000` in your browser.

## 📋 Project Structure

```
secure-card-encryption/
├── public/                    # Frontend files
│   ├── index.html            # Main HTML page
│   ├── styles.css            # Application styles
│   ├── app.js                # Main application logic
│   └── encryption.js         # Encryption utilities
├── server.js                 # Express server
├── package.json              # Dependencies
├── .env                       # Environment variables
├── .gitignore               # Git ignore rules
└── README.md                # This file
```

## 🔐 Security Implementation

### Client-Side Encryption Process

1. **Data Encryption**
   - User enters card details into the form
   - JavaScript validates all input fields
   - Sensitive data is encrypted using AES-256-GCM
   - Encrypted data is sent to the server via HTTPS

2. **Encryption Algorithm Details**
   - Algorithm: AES-GCM (Galois/Counter Mode)
   - Key Size: 256 bits
   - IV (Initialization Vector): 96 bits (12 bytes)
   - Mode: Authenticated encryption

3. **Key Generation**
   - Each session generates a unique encryption key
   - Key is generated using Web Crypto API's `generateKey()` method
   - Key is never transmitted to the server

### Validation Rules

#### Card Number
- 13-19 digits
- Luhn algorithm validation
- Detects card type

#### Expiry Date
- Format: MM/YY
- Must not be expired
- Must be 01-12 for month

#### CVV
- 3 or 4 digits
- Numeric only

#### Amount
- Positive number
- Maximum: $999,999.99

## 🔧 API Endpoints

### POST `/api/process-payment`

Process encrypted payment data.

**Request Body:**
```json
{
  "encryptedCard": "base64-encoded-encrypted-card-data",
  "cardIV": "base64-encoded-initialization-vector",
  "encryptedCVV": "base64-encoded-encrypted-cvv",
  "cvvIV": "base64-encoded-cvv-iv",
  "cardHash": "sha256-hash-of-card-number",
  "cardHolder": "John Doe",
  "amount": 99.99,
  "timestamp": "ISO-8601-timestamp"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment processed securely",
  "transactionId": "TXN_1234567890_abc123def",
  "amount": 99.99,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### POST `/api/verify-encryption`

Verify encryption setup and connectivity.

**Request Body:**
```json
{
  "encryptedData": "base64-encoded-data"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Encryption verified successfully",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### GET `/api/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🌐 Browser Support

- Chrome 37+
- Firefox 34+
- Safari 11+
- Edge 79+
- Opera 24+

Web Crypto API is required for encryption functionality.

## 🛡️ Security Best Practices

1. **HTTPS Only**: Always use HTTPS in production
2. **Content Security Policy**: Implement CSP headers
3. **CORS Configuration**: Restrict origins to your domains
4. **Environment Variables**: Never commit secrets
5. **Rate Limiting**: Implement rate limiting on the server
6. **Input Validation**: Validate all user input
7. **Output Encoding**: Encode all output to prevent XSS
8. **Security Headers**: Use Helmet.js for security headers
9. **Key Management**: Rotate encryption keys regularly
10. **Audit Logging**: Log all transactions for audit trails

## 📱 Mobile Considerations

- Responsive design adapts to all screen sizes
- Touch-friendly input fields
- Prevents iOS zoom on input focus
- Optimized keyboard layouts (numeric for card fields)

## 🧪 Testing

### Manual Testing

1. **Valid Card**: Use `4532 1234 5678 9010` (Visa test number)
2. **Validation Testing**: Try invalid numbers to see validation
3. **Encryption Verification**: Check browser DevTools console for encryption logs

### Test Card Numbers

- **Visa**: 4532 1234 5678 9010
- **Mastercard**: 5425 2334 3010 9903
- **American Express**: 3782 822463 10005
- **Discover**: 6011 1111 1111 1117

## 🚨 Error Handling

The application includes comprehensive error handling:

- Form validation errors
- Encryption/decryption failures
- Server communication errors
- Network connectivity issues
- Browser compatibility warnings

## 📝 Configuration

Edit `.env` file to customize:

```env
# Server port
PORT=3000

# Environment mode
NODE_ENV=development

# Allowed origins for CORS
ALLOWED_ORIGINS=http://localhost:3000

# Encryption settings
ENCRYPTION_ALGORITHM=AES-256-GCM

# API configuration
API_TIMEOUT=30000
MAX_REQUEST_SIZE=10kb
```

## 🐛 Debugging

Enable debug mode by opening browser DevTools:

1. **Console Tab**: See encryption logs and data flows
2. **Network Tab**: Monitor API requests
3. **Application Tab**: View stored data
4. **Debug Panel**: On-page debug information section

## 📚 Architecture

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: No external framework dependencies
- **Web Crypto API**: Native browser encryption

### Backend
- **Express.js**: Lightweight web server
- **Helmet.js**: Security headers
- **CORS**: Cross-origin support
- **dotenv**: Environment configuration

## 🔄 Data Flow

```
User Input
    ↓
Form Validation
    ↓
Client-Side Encryption (AES-256-GCM)
    ↓
HTTPS Request to Server
    ↓
Server Verification
    ↓
Response with Transaction ID
    ↓
Success Display
```

## 📦 Dependencies

### Production
- `express`: Web server framework
- `cors`: Cross-origin resource sharing
- `helmet`: Security headers
- `dotenv`: Environment variables

### Development
- `nodemon`: Auto-restart on file changes
- `jest`: Testing framework

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This project is for educational purposes. For production payment processing:

1. **PCI DSS Compliance**: Ensure full PCI DSS compliance
2. **Payment Gateway Integration**: Use established payment processors (Stripe, Square, etc.)
3. **Server-Side Validation**: Validate all data on the server
4. **Key Management**: Implement proper key management systems
5. **Legal Compliance**: Consult legal and security experts

## 📞 Support

For issues, questions, or suggestions:

- Open an issue on GitHub
- Check existing documentation
- Review security best practices

## 🙏 Acknowledgments

- Web Crypto API documentation
- OWASP Security Guidelines
- PCI DSS Compliance Standards
- Express.js community

## 🔗 References

- [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [PCI DSS](https://www.pcisecuritystandards.org/)
- [Express.js](https://expressjs.com/)
- [Helmet.js](https://helmetjs.github.io/)

---

**Built with ❤️ for secure payments**

**Last Updated**: January 2024
**Version**: 1.0.0
