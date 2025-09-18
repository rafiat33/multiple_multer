mongoose = require('mongoose');
 require('dotenv').config();

 const DB = process.env.MONGO_URI

 mongoose.connect(DB)
 .then(() => {
    console.log('Database connected successfully')
 })
 .catch(() =>{
    console.log('Error in connecting to database')
 })