require('dotenv').config();
const mongoose = require('mongoose');
const Incident = require('./models/Incident');

async function seed() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    
    console.log('⏳ Connecting to MongoDB Atlas with Standard String...');
    // Connect with explicit database name to avoid URI parsing issues
    await mongoose.connect(MONGODB_URI, {
      dbName: 'incident_reporter',
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000
    });
    console.log('✅ Connected successfully!');

    // Create a sample incident
    const sampleIncident = new Incident({
      location: {
        type: 'Point',
        coordinates: [77.2090, 28.6139]
      },
      incidentType: 'traffic_jam',
      description: 'Initial test incident to create database and collection.',
      address: 'Central Delhi, India',
      weather: {
        temperature: 25,
        condition: 'Clear',
        humidity: 45
      }
    });

    console.log('📝 Attempting to save initial document...');
    await sampleIncident.save();
    console.log('🚀 SUCCESS! The "incident_reporter" database and "incidents" collection are now created in your Atlas dashboard.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

seed();
