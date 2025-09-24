const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// --- 1. MONGODB CONNECTION ---
const mongoURI = "mongodb+srv://user_1:Heiqi3m5JPgghCZC@cluster0.nrcs4kw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"; // Make sure your connection string is here!
mongoose.connect(mongoURI)
  .then(() => console.log('Successfully connected to MongoDB!'))
  .catch(err => console.error('Could not connect to MongoDB:', err));



const wasteDataSchema = new mongoose.Schema({
    deviceId: { type: String, required: true },
    wet_waste_kg: { type: Number, required: true },
    dry_waste_kg: { type: Number, required: true },
    penalties: { type: Number, default: 0 },
    segregationScore: { type: Number }, 
    timestamp: { type: Date, default: Date.now } 
});

// A Model to interact with a specific collection in the database.
const WasteData = mongoose.model('WasteData', wasteDataSchema);


// --- 3. API ENDPOINTS ---

// Hardware to SEND data TO the server
app.post('/api/waste-data', async (req, res) => {
    
    const penaltyWeight = 7;
    const penalties = req.body.penalties || 0;
    
   
    const calculatedScore = 100 - (penalties * penaltyWeight);
    const finalScore = Math.max(0, calculatedScore);
    
   
    const newData = new WasteData({
        deviceId: req.body.deviceId,
        wet_waste_kg: req.body.wet_waste_kg,
        dry_waste_kg: req.body.dry_waste_kg,
        penalties: penalties,
        segregationScore: finalScore
    });

   

    try {
        await newData.save();
        res.status(201).json({ message: 'Data received and saved successfully!' });
    } catch (error) {
        console.error("Failed to save data:", error);
        res.status(500).json({ message: 'Failed to save data' });
    }
});
//  To GET data FROM the server
app.get('/api/waste-data', async (req, res) => {
    try {
        // Find the most recent data entry in the database
        const latestData = await WasteData.findOne().sort({ timestamp: -1 });
        if (latestData) {
            res.status(200).json(latestData);
        } else {
            res.status(404).json({ message: 'No data found' });
        }
    } catch (error) {
        console.error("Failed to fetch data:", error);
        res.status(500).json({ message: 'Failed to fetch data' });
    }
});


// --- SERVER START ---
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});