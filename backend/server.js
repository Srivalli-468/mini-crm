const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const leadRoutes = require('./routes/leads');

const app = express();

app.use(cors());
app.use(express.json());

// Lead Routes
app.use('/api/leads', leadRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Database Connected Successfully! 🎉");
  })
  .catch((err) => {
    console.log("Database Connection Error:", err.message);
  });

app.get('/', (req, res) => {
  res.send('CRM Backend Server Running Perfectly!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server successfully started on port ${PORT}`);
});