import express from "express"
const app = express()
import sum from "./sum.js"
const port = 8080
app.listen(port, ()=>{
    console.log("server running")
})

app.get("/", (req, res)=>{
    res.send("app working")
})

app.get("/sum/:a/:b", async(req, res)=>{
    const {a,b}=req.params
    res.json({
        ans: sum(parseInt(a), parseInt(b))
    })
})