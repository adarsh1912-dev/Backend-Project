import dotenv from "dotenv";
import express from "express";
import connectDB from "./db/index.js";
const app = express();

dotenv.config({
    path: "/.env"
});
connectDB()
.then(() => {
    app.on("error", (err) => {
        console.error("Server error:", err);
        throw err;
    });

    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server started on port ${process.env.PORT || 8000}`);
    });
})
.catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});

/*

(async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
    console.log("Connected to MongoDB");
    app.on("error", (err) => {
      console.error("Server error:", err);
      throw err;
    });

    app.listen(process.env.PORT, () => {
      console.log(`Server started on port ${process.env.PORT}`);
    });

  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
})();

*/

