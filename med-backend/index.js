require("dotenv").config();
console.log("MongoDB URL:", process.env.MONGO_URL);
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const mongoURL = process.env.MONGO_URL;


const app=express();
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log("MongoDB connection error:", err));

const PORT=5000;

app.use(cors());
app.use(express.json());

app.get("/", (req,res)=>{
    res.send("hello dis is backend");
});

const authRoutes = require("./routes/auth.js");
const profileRoutes=require(`./routes/profile.js`);
const appointmentRoutes = require('./routes/appointments');
app.use("/api", authRoutes);
app.use(`/api/profile`, profileRoutes);
app.use('/api/appointments', appointmentRoutes);

app.listen(PORT, ()=>{
    console.log(`server is running on http://localhost:${PORT}`);
});
