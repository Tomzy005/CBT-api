import express from "express"
import { ConnectToDb } from "./config/db";
const app = express();
const port = 5000;
app.use (express.json());
require("dotenv").config();
ConnectToDb();

const authRoutes = require ("./routes/authRoutes");
const userRoutes = require ("./routes/userRoutes");


app.get("/", (req, res) =>{
    res.json ({message: "Hello World"})
});

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);



app.listen(port, () => {
  console.log(`server listening on port ${port}`);
});