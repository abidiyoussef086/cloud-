const express=require("express")
const app=express()
const PORT=process.env.PORT
require('dotenv').config()
const connectDB=require("./config/connectDB")
const userRouter=require("./routes/userRoutes")

connectDB()

app.use(express.json())

app.use("/user",userRouter)

app.use((req,res)=>{
   return  res.status(404).send("Not found")
})

app.listen(PORT,()=>console.log("server is running"))