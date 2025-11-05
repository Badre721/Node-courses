const express = require('express');
const app= express();

//define middlware function
const myFirstMiddleware= (req,res,next)=>{
    console.log('this first middleware will run on every request');

    next();
    
};
app.use(myFirstMiddleware);

app.get('/',(req,res)=>{
    res.send('Home page');
})

app.get('/about',(req,res)=>{
    res.send('About page');
})

app.listen(3000,()=>{
    console.log('server is now running on port 3000');
    
});