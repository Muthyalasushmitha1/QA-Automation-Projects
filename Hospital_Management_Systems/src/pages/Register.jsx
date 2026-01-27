import React, { useState } from 'react';
import { FaRegEye } from 'react-icons/fa';
import { FaRegEyeSlash } from 'react-icons/fa6';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import "../styles/Register.css";
import { Link } from 'react-router-dom';

export const validationSchema = Yup.object({
  UserName: Yup.string().required('User Name is required'),
  Email: Yup.string()
    .matches("^(?=.*[a-zA-Z].*[a-zA-Z].*[a-zA-Z].*[a-zA-Z].*[a-zA-Z].*[a-zA-Z])[a-zA-Z0-9._%+-]+@gmail\.com$"





, 'Invalid email format')
    .required('Email is required'),
  Password: Yup.string()
    .matches(
     "/^(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*]).{8,}$/",

      'Password must be 8+ characters with uppercase, number & special character'
    )
    .required('Password is required'),
  ConfirmPassword: Yup.string()
    .oneOf([Yup.ref('Password'), null], 'Passwords do not match')
    .required('Confirm Password is required'),
  MobileNumber: Yup.string()
    .matches(/^[6-9][0-9]{9}$/, 'Mobile Number must start with 6-9 and be 10 digits long')
    .required('Mobile Number is required'),
    // Category: Yup.string().required('User Type is required'),
   Category:Yup.string(),
});

// Save to localStorage (Prevent duplicate registration)
export function processRegistration(values, storage = localStorage, alertFn = alert) {
  // Get existing users from allUsers key (used by login)
  const existingUsers = JSON.parse(storage.getItem('allUsers')) || [];

  // Check for duplicates by email or mobile (case-insensitive for email)
  const isUserExists = existingUsers.some(
    (user) => user.email.toLowerCase() === values.Email.toLowerCase() || 
              user.MobileNumber === values.MobileNumber
  );

  if (isUserExists) {
    alertFn('User with this email or mobile number already exists!');
    return { success: false };
  }

  // Add new user to allUsers (store email in lowercase)
  const newUser = {
    email: values.Email.toLowerCase().trim(),
    password: values.Password.trim(),
    UserName: values.UserName.trim(),
    MobileNumber: values.MobileNumber.trim(),
    Category: values.Category.trim(),
    token: Math.random().toString(36).substring(2),
    registrationTime: new Date().toLocaleString()
  };
  
  existingUsers.push(newUser);
  storage.setItem('allUsers', JSON.stringify(existingUsers));
  
  console.log("User registered:", newUser);
  console.log("All users:", existingUsers);
  
  // Also save to users key for duplicate checking
  const users = JSON.parse(storage.getItem('users')) || [];
  users.push(values);
  storage.setItem('users', JSON.stringify(users));
  
  alertFn('Registration Successful!');
  return { success: true };
}

export default function Register() {
  const [visible, setVisible] = useState(false);
  const [showIcon, setShowIcon] = useState(false);

  return (
    <div className="main bg-gray-50 rounded">
      <Formik
        initialValues={{
          UserName: '',
          Email: '',
          Password: '',
          ConfirmPassword: '',
          MobileNumber: '',
          Category: '',
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          const result = processRegistration(values, localStorage, alert);
          if (result.success) {
            // Redirect to login after successful registration
            setTimeout(() => {
              window.location.href = "/login";
            }, 1500);
            resetForm();
          }
        }}
      >
        {() => (
          <Form className="rounded-2xl shadow-lg p-3">
            <h2>Register Page</h2>

            <div className="mb-3">
              <label className="form-label">UserName<span className="red">*</span></label>
              <Field type="text" className="form-control" name="UserName" placeholder="Enter Your Name" />
              <ErrorMessage name="UserName" component="p" className="text-danger" />
            </div>

            <div className="mb-3">
              <label className="form-label">Email<span className="red">*</span></label>
              <Field type="email" className="form-control" name="Email" placeholder="Enter Valid @gmail.com" />
              <ErrorMessage name="Email" component="p" className="text-danger" />
            </div>

            <div className="mb-3">
              <label className="form-label">Password<span className="red">*</span></label>
              <Field
                type={visible ? 'text' : 'password'}
                className="form-control"
                name="Password"
                placeholder="Enter Password"
              />
              {visible ?
                <FaRegEye className="icon" onMouseOut={() => setVisible(false)} /> :
                <FaRegEyeSlash className="icon" onClick={() => setVisible(true)} />
              }
              <ErrorMessage name="Password" component="p" className="text-danger" />
            </div>

            <div className="mb-3">
              <label className="form-label">Confirm Password<span className="red">*</span></label>
              <Field
                type={showIcon ? 'text' : 'password'}
                className="form-control"
                name="ConfirmPassword"
                placeholder="Confirm Password"
              />
              {showIcon ?
                <FaRegEye className="icon" onMouseOut={() => setShowIcon(false)} /> :
                <FaRegEyeSlash className="icon" onClick={() => setShowIcon(true)} />
              }
              <ErrorMessage name="ConfirmPassword" component="p" className="text-danger" />
            </div>

            <div className="mb-3">
              <label className="form-label">Mobile Number<span className="red">*</span></label>
              <Field type="tel" className="form-control" name="MobileNumber" placeholder="Enter 10 Digit Mobile Number" />
              <ErrorMessage name="MobileNumber" component="p" className="text-danger" />
            </div>

            <div className="mb-3">
              <label className="me-3">User Type:</label>
              <Field as="select" className="form-control" name="Category">
                <option value="">Select</option>
                <option value="Admin">Admin</option>
                <option value="Doctor">Doctor</option>
                <option value="Patient">Patient</option>
                <option value="Nurse">Nurse</option>
              </Field>
              <ErrorMessage name="Category" component="p" className="text-danger" />
            </div>

            <button type="submit" className="btn btn-primary">Register</button>
            <p className="mt-2">Already Have an Account? <Link to="/login">Login</Link></p>
          </Form>
        )}
      </Formik>
    </div>
  );
}