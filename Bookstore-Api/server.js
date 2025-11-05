//Loads .env file contents into process.env by default. If DOTENV_KEY is present
require('dotenv').config();
//create the main root app
const express= require('express');
const app=express();
//Data base connected to the mongodb database or cluster
const connectToDB= require('./database/db.js')
//the routes to link
const bookRoutes=require('./routes/book-routes.js')

//connect to the port in .env
const port= process.env.Port || 3000;

//connect to the database
connectToDB();

//middleware -> express.json()
app.use(express.json());

//routes here
app.use('/api/books',bookRoutes);

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
    
})
