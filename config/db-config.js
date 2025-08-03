const mongooes = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const connectMongooesDB = async () => {
  try {
    await mongooes.connect(process.env.MONGO_URL);
    console.log("Connection Successful to DB");
  } catch (error) {
    console.log("Error in connecting in DB " + error);
  }
};
module.exports = { connectMongooesDB };
