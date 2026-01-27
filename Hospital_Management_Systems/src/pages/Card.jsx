import React from 'react'

export default function Card({title,children}) {
  return (
    <div>
        <div style={{ border: '1px solid red', padding: 10, margin: 10, borderRadius: 5 }}>
    <h3> Title:{title}</h3>
   {children}
    </div>
    </div>
  )
}
