import React, { useState } from "react";
import { apiCall } from "../utils/api";
import { saveToken, saveUser } from "../utils/auth";
import { Link, useNavigate } from "react-router-dom";

export default function Login(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const nav = useNavigate();

  async function submit(e){
    e?.preventDefault();
    if (!email || !password) { alert("Please enter email and password"); return; }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRe.test(email)) { alert("Enter a valid email"); return; }

    const res = await apiCall("/api/auth/login","POST",{ email, password });
    if (res.token) {
      saveToken(res.token);
      saveUser(res.user);
      nav("/dashboard");
    } else {
      alert(res.message || "Login failed");
    }
  }

  return (
    <div style={{display:"flex", minHeight:"100vh", alignItems:"center", justifyContent:"center", background:"#eef6ff"}}>
      <div className="card" style={{width:420}}>
        <h2>Login</h2>
        <p style={{color:"#6b7280"}}>Sign in to access</p>
        <form onSubmit={submit}>
          <div className="form-row"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
          <div className="form-row"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
          <div style={{display:"flex", gap:8}}>
            <button className="btn primary" type="submit">Login</button>
            <Link to="/register"><button type="button" className="btn">Register</button></Link>
          </div>
        </form>
      </div>
    </div>
  );
}
