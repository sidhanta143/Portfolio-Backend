const express=require('express');
const app=express();
const postmodel=require('./modoles/data.model');
const cors=require('cors');

app.use(cors());


// app.use(express.json());

// app.post("/create-post",async(req,res)=>{
//     console.log(req.body);
 
//     const post=await postmodel.create({
//     name:req.body.name,
//     email:req.body.Email,
//     message:req.body.message
// })
//     return res.status(201).json({
//         message:"data received successfully",
//         data:post
//     })
// })


app.use(express.json());

app.post("/create-post", async (req, res) => {
    try {
        const post = await postmodel.create({
            name: req.body.name,
            email: req.body.email,
            message: req.body.message,
        });

        res.status(201).json({
            message: "data received successfully",
            data: post,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message,
        });
    }
});









// app.get("/create-post",async(req,res)=>{
// const posts=await postmodel.find();

// return res.status(200).json({
//     message:"data fetched successfully",
//     data:posts
// })
// })






module.exports=app;
