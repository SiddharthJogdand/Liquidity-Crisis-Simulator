import { useEffect, useState } from "react"
import { socket } from "../socket"
import LCRChart from "../components/LCRChart"

export default function LiquidityDashboard(){

  const [state,setState] = useState<any>(null)
  const [history,setHistory] = useState<any[]>([])

  useEffect(()=>{

    socket.on("state",(data)=>{

      setState(data)

      setHistory(prev => [

        ...prev.slice(-20),
        {
          time:new Date().toLocaleTimeString(),
          lcr:data.lcr
        }

      ])

    })

  },[])

  if(!state){
    return <h2>Connecting to Crisis Engine...</h2>
  }

  return(

    <div style={{
      background:"#0f172a",
      minHeight:"100vh",
      color:"white",
      padding:"40px"
    }}>

      <h1>Liquidity Crisis Monitor</h1>

      <div style={{display:"flex",gap:"40px"}}>

        <div>

          <h2>LCR</h2>
          <h1>{state.lcr.toFixed(2)}%</h1>

          <p>Confidence Index: {state.market.confidenceIndex}</p>
          <p>Stress Index: {state.market.stressIndex}</p>

          <p>Cash: ${state.balance.cash.toLocaleString()}</p>

        </div>

        <div>

          <h2>LCR Trend</h2>

          <LCRChart data={history}/>

        </div>

      </div>

      <br/>

      <h2>Crisis Controls</h2>

      <button onClick={()=>socket.emit("bankRun")}>
        Bank Run
      </button>

      <button onClick={()=>socket.emit("marginCall")}>
        Margin Call
      </button>

      <button onClick={()=>socket.emit("fireSale")}>
        Fire Sale
      </button>

    </div>

  )

}