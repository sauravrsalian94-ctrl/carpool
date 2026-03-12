const mongoose = require("mongoose");

function connectDB() {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("Database Error:", err));
}

module.exports = connectDB;

// 1.module import kro 
// 2.function create kro 
// 3.url extract kro 
// 4. then catch block liko 
// 5. module export kro