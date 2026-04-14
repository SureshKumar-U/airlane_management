import express,{type Application}from "express"

const app:Application = express()
app.listen(8080,()=>console.log("app running on 8080 port"))