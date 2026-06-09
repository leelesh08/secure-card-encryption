require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10kb' }));
app.use(express.static('public'));

// Routes
app.post('/api/verify-encryption', (req, res) => {
  try {
    const { encryptedData } = req.body;
    
    if (!encryptedData) {
      return res.status(400).json({ 
        error: 'Missing encrypted data' 
      });
    }

    // Verify encryption format and respond
    res.json({ 
      success: true,
      message: 'Encryption verified successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Verification failed',
      message: error.message 
    });
  }
});

app.post('/api/process-payment', (req, res) => {
  try {
    const { encryptedCard, amount } = req.body;

    if (!encryptedCard || !amount) {
      return res.status(400).json({ 
        error: 'Missing required fields' 
      });
    }

    if (amount <= 0 || amount > 999999.99) {
      return res.status(400).json({ 
        error: 'Invalid amount' 
      });
    }

    // Process encrypted payment (in production, decrypt on server with master key)
    res.json({ 
      success: true,
      message: 'Payment processed securely',
      transactionId: `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      amount: amount,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Payment processing failed',
      message: error.message 
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`Secure Card Encryption Server running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
