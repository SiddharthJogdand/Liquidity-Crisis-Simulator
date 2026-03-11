import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"

interface Props {
  data: any[]
}

export default function LCRChart({ data }: Props) {

  return (

    <LineChart width={600} height={300} data={data}>

      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="time" />

      <YAxis />

      <Tooltip />

      <Line type="monotone" dataKey="lcr" stroke="#00ff99" strokeWidth={3} />

    </LineChart>

  )
}