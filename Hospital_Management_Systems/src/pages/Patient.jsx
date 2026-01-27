import React from 'react'
import Card from "./Card"
export default function Patient() {
  return (
    <div>
     <div>
        <Card title="bills genated">
        <p>your payment history</p>

      </Card>
      </div>
      <div>
        <Card title="medicalrecors">
            <p> your medical records</p>
        </Card>
  
      </div>
    </div>
  )
}
