


// import { useState } from "react";
// import { useAuth } from "../context/authContext";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await login({ email, password });
//       navigate("/");
//     } catch {
//       setError("Invalid credentials");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-6 max-w-sm">
//       <h1 className="text-xl font-bold mb-3">Login</h1>

//       {error && <p className="text-red-600">{error}</p>}

//       <input
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         className="border p-2 mb-2 w-full"
//       />

//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         className="border p-2 mb-3 w-full"
//       />

//       <button className="bg-black text-white px-4 py-2 w-full">
//         Login
//       </button>
//     </form>
//   );
// }

// export default Login;



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authApi";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await loginUser({ email, password });

      // store user (no token yet)
      localStorage.setItem("user", JSON.stringify(user));

      navigate("/");
    } catch {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="p-6 max-w-md">
      <h2 className="text-xl font-bold mb-3">Login</h2>

      {error && <p className="text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="border p-2 w-full"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2 w-full"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-black text-white p-2 w-full">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
