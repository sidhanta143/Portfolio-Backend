require('dotenv').config();
const app=require('../Backend/Src/App');
const connectDb=require('../Backend/Src/Db/db');


app.get("/",(req,res)=>{
    res.send("Backend Runing..")
})


    connectDb();

const PORT = process.env.PORT;

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})
