import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import router from "./routes.js";

const app = express();

mongoose
  .connect("mongodb://localhost:27017", { dbName: "bet" })
  .then((c) => console.log("DB Succesfully connected to:", c.connection.name))
  .catch((err) => console.log(err));

app.use(express.json());
app.use(cors());
app.use("/api", router);

app.listen(3030, () => console.log("App is listening on port 3030"));
