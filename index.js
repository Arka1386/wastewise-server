const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
const PORT = 3001;

// This is our new API endpoint. 
// It's good practice to prefix API routes with /api/
app.get('/api/greeting', (req, res) => {
  // Instead of res.send(), we use res.json()
  // This sends data in the JSON format, which is perfect for our React app
  res.json({ message: 'Hello from the WasteWise server! Fetched from the API.' });
});

app.listen(PORT, () => {
  console.log(`Server is running successfully on http://localhost:${PORT}`);
});