const mongoose = require("mongoose");

const connectToDb = ()=>{
    mongoose.connect(process.env.MONGO_URL)
    .then(
        console.log("db Connected")
   )
}

module.exports = connectToDb;