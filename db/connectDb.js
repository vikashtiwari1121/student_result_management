const mongoose = require('mongoose');

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.LiveMongo_URI) 
    console.log("Database connection successful");
  } 
  catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};



module.exports = connectDb;