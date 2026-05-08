require('dotenv').config();

const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const PUBLIC_KEY = process.env.PIX_PUBLIC_KEY;
const SECRET_KEY = process.env.PIX_SECRET_KEY;
const BASE_URL = process.env.PIX_BASE_URL || 'https://app.vizzionpay.com.br/api/v1';

// Endpoint para gerar PIX
app.post('/pix', async (req, res) => {
  try {
    const response = await axios({
      method: 'POST',
      url: `${BASE_URL}/gateway/pix/receive`,
      headers: {
        'Content-Type': 'application/json',
        'x-public-key': PUBLIC_KEY,
        'x-secret-key': SECRET_KEY
      },
      data: req.body
    });

    res.json(response.data);
  } catch (err) {
    console.error('Error generating PIX:', err.response?.data || err.message);
    res.status(err.response?.status || 500).json(err.response?.data || { error: true, message: err.message });
  }
});

// Endpoint para consultar status
app.get('/status/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/gateway/transactions?id=${id}`,
      headers: {
        'Content-Type': 'application/json',
        'x-public-key': PUBLIC_KEY,
        'x-secret-key': SECRET_KEY
      }
    });

    res.json(response.data);
  } catch (err) {
    console.error('Error checking status:', err.response?.data || err.message);
    res.status(err.response?.status || 500).json(err.response?.data || { error: true, message: err.message });
  }
});

app.get('/', (req, res) => {
  res.send('VizzionPay Relay Online');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Relay rodando na porta ${PORT}`);
});