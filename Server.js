require('dotenv').config();
const app=require('../Backend/Src/App');
const connectDb=require('../Backend/Src/Db/db');


    connectDb();

const PORT = process.env.PORT;

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})
