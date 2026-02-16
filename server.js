const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, 'upgrade.env') }); // <-- load your custom file

const app = express();
app.use(cors());
app.use(express.json());

// Example usage of env variables
const PORT = process.env.PORT || 5000;
const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;

// In-memory user storage (replace with database later)
let users = [];

// REGISTER USER
app.post('/api/register', (req, res) => {
  const { email, password } = req.body;
  if (users.find(u => u.email === email)) return res.status(400).json({ msg: "User exists" });
  users.push({ email, password, isPro: false });
  res.json({ msg: "User registered" });
});

// LOGIN USER
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(400).json({ msg: "Invalid credentials" });
  res.json({ msg: "Login successful", isPro: user.isPro });
});

// VERIFY PAYMENT
app.post('/api/verify-payment', async (req, res) => {
  const { reference, email } = req.body;

  try {
    const response = await axios.get(https://api.paystack.co/transaction/verify/${reference}, {
      headers: { Authorization: Bearer ${process.env.PAYSTACK_SECRET_KEY} }
    });

    if (response.data.data.status === 'success') {
      // Mark user as Pro
      const user = users.find(u => u.email === email);
      if (user) user.isPro = true;

      res.json({ success: true, msg: "Payment verified, Pro unlocked" });
    } else {
      res.json({ success: false, msg: "Payment failed" });
    }
  } catch (err) {
    res.json({ success: false, msg: "Error verifying payment" });
  }
});

app.listen(process.env.PORT, () => console.log(Server running on port ${process.env.PORT}));