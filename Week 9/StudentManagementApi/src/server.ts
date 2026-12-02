import dotenv from "dotenv";
import app from "./app.js";
import connectDatabase from "./config/database.js";

dotenv.config({
  path: "./.env",
});

async function startServer() {
  try {
    await connectDatabase();

    const port = process.env.PORT || 4000;

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.log("Server startup failed:", error);
    process.exit(1);
  }
}

startServer();