const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const accountsRoutes = require('./routes/accountsRoutes');
app.use('/api', accountsRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to VitalSwap API');
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});