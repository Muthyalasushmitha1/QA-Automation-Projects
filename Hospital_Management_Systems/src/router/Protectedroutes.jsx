import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Roleroute from './Roleroute'
import Admin from '../pages/Admin'
import Docter from '../pages/Docter'
import Nurse from '../pages/Nurse'
import Patient from '../pages/Patient'
import Login from '../pages/Login'
import Register from '../pages/Register'
<<<<<<< HEAD

import PatientAdd from '../pages/AddPatient'
import Forgot_password from '../pages/Forgot_password'

=======
>>>>>>> parent of ec3d0b0 (forgot password field updated)




export default function Protectedroutes() {
   
   
    return (
        <Routes>
            {/* Default route - redirect to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            
            {/* Auth routes */}
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            {/* Role-based protected routes */}
            <Route
                path="/admin/*"
                element={
                    <Roleroute allowedroles={["admin"]}>
                        <Admin />
                    </Roleroute>
                }
            />
            <Route path="/admin/patient-add" element={<PatientAdd />} />


            <Route
                path="/doctor/*"
                element={
                    <Roleroute allowedroles={["doctor"]}>
                        <Docter />
                    </Roleroute>
                }
            />

            <Route
                path="/nurse/*"
                element={
                    <Roleroute allowedroles={["nurse"]}>
                        <Nurse />
                    </Roleroute>
                }
            />

            <Route
                path="/patient/*"
                element={
                    <Roleroute allowedroles={["patient"]}>
                        <Patient />
                    </Roleroute>
                }
            />

            {/* Catch all - redirect to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    )
}
