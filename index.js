const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // 1. Import mongoose

const app = express();
app.use(cors());
app.use(express.json());

// 2. Paste your connection string here
// IMPORTANT: Replace <password> with the actual password you copied!
const mongoURI = "mongodb+srv://user_1:Heiqi3m5JPgghCZC@cluster0.nrcs4kw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// 3. Connect to MongoDB
mongoose.connect(mongoURI)
  .then(() => console.log('Successfully connected to MongoDB!'))
  .catch(err => console.error('Could not connect to MongoDB:', err));


// Your existing API endpoint (for testing)
app.get('/api/greeting', (req, res) => {
  res.json({ message: 'Hello from Wastewise server' });
});


const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});