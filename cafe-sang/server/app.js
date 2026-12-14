require("dotenv").config()
const express = require("express")
const cors = require("cors")
const authRouter = require("./routes/auth_route")
const app = express()

app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))


app.use("/",authRouter)




app.use((err,req,res,next)=>{
    console.error("Error Handler:",err)

    res.status(err.statusCode || 500).json({
        message: err.isOperational
        ? err.message
        : "Internal Server Error",
        code: err.code || "SERVER_ERROR"
    })
})


//const PORT = process.env.APP_PORT || 3000
//app.listen(PORT,()=>{
   // console.log(`Listen to ${PORT}`)
//)
module.exports = app