import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import dotenv from "dotenv";
import app from "./app.js";

dotenv.config({ path: "./.env" });

import connect_database from "./db/connection.js";

connect_database()
  .then(() => {
    app.listen(process.env.PORT || 7000, () => {
      console.log(`Server running on ${process.env.PORT}`);
    });
  })
  .catch(console.error);