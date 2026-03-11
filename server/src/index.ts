import express from "express"
import http from "http"
import cors from "cors"
import { Server } from "socket.io"

import { CrisisEngine } from "./engine/CrisisEngine"
import { CrisisEventType } from "./events/CrisisEvents"

const app = express()
app.use(cors())

const server = http.createServer(app)

const io = new Server(server,{
  cors:{origin:"*"}
})

const engine = new CrisisEngine()

io.on("connection",(socket)=>{

  socket.emit("state",engine.getState())

  socket.on("bankRun",()=>{
    engine.triggerEvent(CrisisEventType.BANK_RUN)
  })

  socket.on("marginCall",()=>{
    engine.triggerEvent(CrisisEventType.MARGIN_CALL)
  })

  socket.on("fireSale",()=>{
    engine.triggerEvent(CrisisEventType.FIRE_SALE)
  })

})

setInterval(()=>{

  io.emit("state",engine.getState())

},1000)

server.listen(5000,()=>{
  console.log("Server running on port 5000")
})