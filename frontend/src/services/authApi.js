// // const API_URL = "https://localhost:5260/api/auth";

// // export async function loginUser(credentials) {
// //   const res = await fetch(`${API_URL}/login`, {
// //     method: "POST",
// //     headers: { "Content-Type": "application/json" },
// //     body: JSON.stringify(credentials),
// //   });

// //   if (!res.ok) {
// //     throw new Error("Invalid login");
// //   }

// //   return res.json();
// // }


// import axios from "axios";

// const API = "http://localhost:5271/api/auth";

// export const registerUser = (data) =>
//   axios.post(`${API}/register`, data);

// export const loginUser = (data) =>
//   axios.post(`${API}/login`, data);


import axios from "axios";

const BASE_URL = "http://localhost:5260";

export const registerUser = async (data) => {
  const res = await axios.post(
    `${BASE_URL}/api/auth/register`,
    data,
    { headers: { "Content-Type": "application/json" } }
  );
  return res.data;
};

export const loginUser = async (data) => {
  const res = await axios.post(
    `${BASE_URL}/api/auth/login`,
    data,
    { headers: { "Content-Type": "application/json" } }
  );
  return res.data;
};
