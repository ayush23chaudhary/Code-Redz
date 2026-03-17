import React from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function CPStats({ data }){
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Solved',
        data: data.solved,
        backgroundColor: 'rgba(255,45,45,0.8)'
      }
    ]
  }

  return (
    <div className="card">
      <div className="font-semibold mb-4">Competitive Programming</div>
      <Bar data={chartData} />
    </div>
  )
}
