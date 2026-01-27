import React from 'react'
import Card from './Card';

export default function Docter() {
    const cardsData = [
  {
    title: 'todayapointments',
    content: (
      <ul>
        <li>10:00AM-mani</li>
        <li>11:00AM-sharu</li>
      </ul>
    ),
  },
  {
    title: 'patientdieses',
    content: <p>previourse medical reports ....</p>,
  },
  {
    title: 'precription',
    content: <p>write precription here...</p>,
  },
];
  return (
    <div>
         {cardsData.map(({ title, content }) => (
        <Card key={title} title={title}>
          {content}
        </Card>
      ))}
         </div>
  )
}
