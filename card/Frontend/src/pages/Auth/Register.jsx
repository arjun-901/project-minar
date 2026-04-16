import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../utils/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    const data = await registerUser(name,email,password);
    if(data.error) return alert(data.error);
    alert("Registered successfully");
    navigate("/");
  }

  return (
    <div style={{ padding:20, maxWidth:400, margin:"auto" }}>
      <h2>Register</h2>
      <input placeholder="Name" style={input} value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" style={input} value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" style={input} value={password} onChange={e=>setPassword(e.target.value)} />
      <button style={button} onClick={handleRegister}>Register</button>
      <p>Already have an account? <a href="/">Login</a></p>
    </div>
  );
}

const input = { display:"block", width:"100%", padding:10, marginBottom:10 };
const button = { padding:10, width:"100%", background:"blue", color:"#fff", border:"none", borderRadius:6 };