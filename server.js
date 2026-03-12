// import modules
require("dotenv").config();                     //Opens .env file,Reads all variables Injects them into Node's environment

const dotenv = require("dotenv");               // import dotenv to read .env file
const express = require("express");             // without this api create nhi hogi , like login ya create ride , framework
const cors = require("cors");                   // 2 server h front and backend, cant intercomm if cors not there 
const connectDB = require("./config/db");       // import connectdb
const mongoose = require("mongoose");           // import mongoose to connect to database

const app = express();                          // create an instance of express, backend server , all route attached to this instance

connectDB();                                    // connect to database

//middleware are functions that run between request and response , ferry
app.use(cors());                                // cors middleware
app.use(express.json());                        // aloow to read json file 
app.use(express.urlencoded({extended:false}));   // allow to read url encoded file

//routes

app.get("/",(req,res)=>{                        // it is a get request,if / is typed in url it will show this
    res.send("api running successfully");       // communicate to client on front end 
});

app.listen(5000,()=>{                           // listen to port 5000
    console.log("server started on port 5000"); // comms to dev on terminal 
});