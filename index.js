require("dotenv").config();
const express = require ("express");
const mongoose = require ("mongoose");
const app = express();
const port = 3000;
const connectionString = process.env.CONNECT_STRING;

mongoose 
	.connect(connectionString)
	.then(() => console.log("Connected to MongoDB"))
	.catch((err) => console.log(err));


app.listen(port, () => {
	console.log(`Server is running on port${port}`);
});

	
		
// username: djonasb4lane_db_user password: 7jFiUNn1AoGtbz3C

//const connectionString = "mongodb+srv://djonasb4lane_db_user:7jFiUNn1AoGtbz3C@justine.xofxiqt.mongodb.net/?appName=Justine"
// constring: mongodb+srv://djonasb4lane_db_user:7jFiUNn1AoGtbz3C@justine.xofxiqt.mongodb.net/?appName=Justine
//CONNECT_STRING = mongodb+srv://djonasb4lane_db_user:7jFiUNn1AoGtbz3C@justine.xofxiqt.mongodb.net/?retryWrites=true&w=majority&appName=Justine
//mongodb+srv://djonasb4lane_db_user:7jFiUNn1AoGtbz3C@justine.xofxiqt.mongodb.net/?appName=Justine
