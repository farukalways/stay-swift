import mongoose from "mongoose";
import dns from "node:dns/promises";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectMongo = async () => {
  try {
    const connectionDb = await mongoose.connect(
      String(process.env.MONGODB_CONNECTION_STRING),
    );

    // console.log("DB Name:", connectionDb.connection.name);

    return connectionDb;
  } catch (error) {
    console.log(error);
  }
};

export default connectMongo;
