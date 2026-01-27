import React from 'react'
import Card from './Card'
import { useNavigate } from "react-router-dom";


  
  export default function Admin() {
    const navigate=useNavigate();
    const stats = [
  { title: 'totalDoctors', value: 120 },
  { title: 'totalPatients', value: 300 },
  { title: 'totalAppointments', value: 45 },
  { title: 'avalibleRooms', value: 20 },
];
    return (
      <div>
        
    <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        {stats.map((item) => (
          <Card key={item.title} title={item.title}>
            {item.value}
          </Card>
        ))}
      </div>

      <Card title="Animated">
        <div
          style={{
            height: 150,
            backgroundColor: '#eee',
            textAlign: 'center',
            lineHeight: '150px',
          }}
        >
          Chart Here
        </div>
      </Card>

     <Card title="Quick Actions">
  <button>Add Doctor</button>
  <button onClick={() => navigate("/admin/patient-add")}>Add Patient</button>
  <button>Schedule Appointment</button>
  <button>Manage Rooms</button>
</Card>

    </div>
  );
        
     
    
  }
  
