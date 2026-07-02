require("dotenv").config();

const express=require("express");
const cors=require("cors");

const connectDB=require("./config/db");

const songRoutes=require("./routes/songRoutes");

const app=express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/uploads/images",express.static("uploads/images"));
app.use("/uploads/songs",express.static("uploads/songs"));

app.use("/api/songs",songRoutes);

app.listen(process.env.PORT,()=>{

    console.log(`Server Running ${process.env.PORT}`);

});