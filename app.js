const express=require('express');
const app=express();
const port=3000;


app.use(express.json());
app.use(express.urlencoded({extended:true}));

const userRoute=require('./router/userRoute');
app.use('/api',userRoute)






app.listen(port,()=>{
    console.log(`the app is listening at ${3000}`)
})