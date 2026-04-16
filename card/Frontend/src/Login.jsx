// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // export default function Login() {
// //   const [isLogin, setIsLogin] = useState(true);
// // const navigate = useNavigate();


// // const handleLogin = () => {
// //   alert("Login Successful ✅");
// //   navigate("/dashboard");
// // };


// //   return (
// //     <div
// //       style={{
// //         backgroundImage: "url('/bg.jpg')",
// //         backgroundSize: "cover",
// //         backgroundPosition: "center",
// //         height: "100vh",//height: "400px",
// //         display: "flex",
// //         justifyContent: "center",
// //         alignItems: "flex-start",
// //       }}
// //     >
// //       {/* 1 inch gap from top */}
// //       <div style={{ marginTop: "130px" }}>
        
// //         {/* BOX (ab sahi jagah par hai) */}
// //         <div
// //           style={{
// //             width: "300px",
// //             height: "400px",
// //             background: "rgba(255,255,255,0.2)",
// //             backdropFilter: "blur(8px)",
// //             borderRadius: "15px",
// //             padding: "20px",
// //             boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
// //             display: "flex",
// //             flexDirection: "column",
// //             justifyContent: "center",
// //           }}
// //         >
// //           <h2 style={{ textAlign: "center", marginBottom: "15px" }}>
// //             {isLogin ? "Login" : "Register"}
// //           </h2>

// //           {/* INPUTS */}
// //           {!isLogin && (
// //             <input
// //               type="text"
// //               placeholder="Full Name"
// //               style={inputStyle}
// //             />
// //           )}

// //           <input
// //             type="email"
// //             placeholder="Email"
// //             style={inputStyle}
// //           />

// //           <input
// //             type="password"
// //             placeholder="Password"
// //             style={inputStyle}
// //           />

// //           {/* FORGOT */}
// //           {isLogin && (
// //             <div style={{ textAlign: "right", fontSize: "12px" }}>
// //               Forgot Password?
// //             </div>
// //           )}

// //           {/* BUTTONS */}
// //          <button style={btnStyle} onClick={handleLogin}>
// //             {isLogin ? "Login" : "Register"}
// //           </button>

// //           <button
// //             style={btnStyle}
// //             onClick={() => setIsLogin(!isLogin)}
// //           >
// //             {isLogin ? "Register" : "Login"}
// //           </button>

// //           {/* GOOGLE */}
// //           <button style={btnStyle}>
// //             Continue with Google
// //           </button>
// //         </div>

// //       </div>
// //     </div>
// //   );
// // }

// // // 🔹 styles
// // const inputStyle = {
// //   marginBottom: "10px",
// //   padding: "8px",
// //   borderRadius: "5px",
// //   border: "1px solid #ccc",
// //   width: "100%",
// // };

// // const btnStyle = {
// //   marginTop: "8px",
// //   padding: "8px",
// //   borderRadius: "5px",
// //   border: "none",
// //   backgroundColor: "#ff4d6d",
// //   color: "white",
// //   cursor: "pointer",
// // };

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [isLogin, setIsLogin] = useState(true);
//   const navigate = useNavigate();

//   // 🔥 Login Function
//   const handleLogin = () => {
//     alert("Login Successful ✅");
//     navigate("/dashboard");
//   };

//   return (
//     <div
//       style={{
//         backgroundImage: "url('/bg.jpg')", // 👉 image public folder me honi chahiye
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         height: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "flex-start",
//       }}
//     >
//       <div style={{ marginTop: "130px" }}>
//         <div
//           style={{
//             width: "300px",
//             height: "420px",
//             background: "rgba(255,255,255,0.2)",
//             backdropFilter: "blur(10px)",
//             borderRadius: "15px",
//             padding: "20px",
//             boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//           }}
//         >
//           <h2 style={{ textAlign: "center", marginBottom: "15px" }}>
//             {isLogin ? "🎨 Chandra Printing Press" : "Create Account"}
//           </h2>

//           <p style={{ textAlign: "center", marginBottom: "10px" }}>
//             {isLogin ? "Welcome Back 👋" : "Register Now 🚀"}
//           </p>

//           {/* Name (Register only) */}
//           {!isLogin && (
//             <input type="text" placeholder="Full Name" style={inputStyle} />
//           )}

//           <input type="email" placeholder="Email" style={inputStyle} />
//           <input type="password" placeholder="Password" style={inputStyle} />

//           {/* Forgot */}
//           {isLogin && (
//             <div style={{ textAlign: "right", fontSize: "12px" }}>
//               Forgot Password?
//             </div>
//           )}

//           {/* Login / Register Button */}
//           <button style={btnStyle} onClick={handleLogin}>
//             {isLogin ? "🚀 Login" : "Register"}
//           </button>

//           {/* Toggle Button */}
//           <button
//             style={{ ...btnStyle, backgroundColor: "#333" }}
//             onClick={() => setIsLogin(!isLogin)}
//           >
//             {isLogin ? "Create Account" : "Back to Login"}
//           </button>

//           {/* Google */}
//           <button style={{ ...btnStyle, backgroundColor: "#db4437" }}>
//             Continue with Google
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // 🔹 Input Style
// const inputStyle = {
//   marginBottom: "10px",
//   padding: "10px",
//   borderRadius: "5px",
//   border: "1px solid #ccc",
//   width: "100%",
// };

// // 🔹 Button Style
// const btnStyle = {
//   marginTop: "8px",
//   padding: "10px",
//   borderRadius: "5px",
//   border: "none",
//   backgroundColor: "#ff4d6d",
//   color: "white",
//   cursor: "pointer",
// };