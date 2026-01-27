import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';



import { FaRegEye, FaRegEyeSlash, FaCircleUser } from 'react-icons/fa6';
import "../styles/Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [statusMsg, setStatusMsg] = useState("");
  const [visible, setVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const pwRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*]).{8,}$/;

  const validate = () => {
    const newErrors = { email: "", password: "" };

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (!pwRegex.test(password)) {
      newErrors.password = "Password must be 8+ chars with uppercase, number & special character";
    }

    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMsg("");

    if (!validate()) {
      return;
    }

    try {
      const saved = localStorage.getItem("allUsers");
      const allUsers = saved ? JSON.parse(saved) : [];

      // Debug: log all users
      console.log("Registered users:", allUsers);
      console.log("Login attempt - Email:", email.trim().toLowerCase(), "Password:", password.trim());

      // Find user and verify password (case-insensitive for email)
      const user = allUsers.find(u => 
        u.email.toLowerCase().trim() === email.trim().toLowerCase() && 
        u.password.trim() === password.trim()
      );

      console.log("User found:", user);

      if (!user) {
        setStatusMsg("Invalid email or password");
        return;
      }

      // Store complete user details in localStorage
      const userDetails = {
        token: Math.random().toString(36).substring(2),
        email: user.email,
        username: user.UserName || user.username || "",
        role: user.Category || user.role || "patient",
        mobileNumber: user.MobileNumber || "",
        loginTime: new Date().toLocaleString(),
        isLoggedIn: true
      };
      
      localStorage.setItem("user", JSON.stringify(userDetails));
      localStorage.setItem("userRole", userDetails.role.toLowerCase());

      console.log("User session stored:", userDetails);

      setStatusMsg("Login successful!");
      setIsLoading(true);

      setTimeout(() => {
        const role = userDetails.role.toLowerCase();
        let dashboardPath = "/login";
        
        if (role === "admin") dashboardPath = "/admin/dashboard";
        else if (role === "doctor") dashboardPath = "/doctor/dashboard";
        else if (role === "nurse") dashboardPath = "/nurse/dashboard";
        else if (role === "patient") dashboardPath = "/patient/dashboard";
        
        console.log("Navigating to:", dashboardPath);
        navigate(dashboardPath);
      }, 2000);
    } catch (error) {
      console.error("Login error:", error);
      setStatusMsg("An error occurred. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className='container' style={{ width: "320px", textAlign: "center", padding: "50px 0" }}>
        <div className="spinner-border text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className='mt-3 fw-bold'>Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className='container' style={{ width: "320px" }}>
      <form onSubmit={handleSubmit}>
        <FaCircleUser size={75} className='image' />
        <h2 className='text-primary heading'>Login Page</h2>

        {statusMsg && <p className={`text-center fw-bold ${statusMsg.includes('successful') ? 'text-success' : 'text-danger'}`}>{statusMsg}</p>}

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="text"
            className="form-control"
            placeholder="enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className='text-danger'>{errors.email}</p>}
        </div>

        <div className="mb-3 main_password">
          <label className="form-label">Password</label>
          <input
            type={visible ? "text" : "password"}
            className="form-control"
            placeholder="enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {visible 
            ? <FaRegEye className='icon' onMouseOut={() => setVisible(false)} /> 
            : <FaRegEyeSlash className='icon' onClick={() => setVisible(true)} />
          }
        </div>
        {errors.password && <p className='text-danger'>{errors.password}</p>}

        <div className="form-check mb-3">
          <input type="checkbox" className="form-check-input" id="remember" />
          <label className="form-check-label" htmlFor="remember">Remember Me</label>
        </div>

        <button type="submit" className="btn btn-primary w-100">Login</button>

        <div className="text-center mt-3">
          <p>Create an account? <Link to="/register">Register</Link></p>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
      </form>
    </div>
  );
}
