const express= require('express');

const app = express();

//root route

app.get('/',(req,res)=>{
    res.send('welcome to our home page')
});

//get all products
app.get('/products',(req,res)=>{
    const products = [
        {
            id:1,
            label:'Product 1'
        },
        {
            id:2,
            label:'Product 2'
        },
        {
            id:3,
            label:'Product 3'
        },
    ];
    res.json(products);
})

//get single product '/products/:id' dymanic route
app.get('/products/:id',(req,res)=>{
    console.log('req.params',req.params);// req.params [Object: null prototype] { id: '1' }
    
    const productId= parseInt(req.params.id);
    const products = [
        {
            id:1,
            label:'Product 1'
        },
        {
            id:2,
            label:'Product 2'
        },
        {
            id:3,
            label:'Product 3'
        },
    ];
    const getSingleProduct= products.find(product=> product.id === productId);
    if(getSingleProduct){
        res.json(getSingleProduct)
    }else{
        res.status(404).send('product is not found! Try with diffrent id')
    }
})


//Server port
const port =3000;
app.listen(port,()=>{
    console.log(`Server is now running at port ${port}`);
});