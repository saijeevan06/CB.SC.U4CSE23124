import express from "express";
import Log from "./logger.js";
import vehicleRoute from "./vehicle_scheduler/vehicleRoute.js"

const app = express();
app.use(express.json());

// app.get("/", function(req,res) {
//     Log("backend","info","route","Home Page");
//     res.send("Server Running");
// })

// app.get("/login",function(req,res) {
//     Log("backend","warn","auth","User trying to login");
//     res.send("Login Route");
// });

// app.get("/error",function(req,res) {
//     Log("backend","error","handler","Some error happened");
//     res.send("Error Route");
// }) 

app.use("/",vehicleRoute);

app.listen(3000,function() {
    //Log("backend","info","service","server started at 3000");
    console.log("Server started at port 3000");
})

