const express = require('express');
const cors = require('cors');
const contestsRouter = require('./src/routes/contests');

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/contests', contestsRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});