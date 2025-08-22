const express=require('express');
const app=express();
const port=5000;

app.get('/',(req,res)=>{res.send('Homepage')})
app.get('/about',(req,res)=>{res.send(`This is About page \n Clint Name:${req.query.name}\n Clint Age:${req.query.age}`)})
app.listen(port,()=>console.log('Server Started'))
