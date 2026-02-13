export async function apiFetch(url, options = {}) {
  const user = JSON.parse(localStorage.getItem("user"));

  const headers = {
    "Content-Type": "application/json",
    ...(user?.token && {
      Authorization: `Bearer ${user.token}`,
    }),
  };

  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  return res;
}
