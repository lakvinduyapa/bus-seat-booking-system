export const getAdminToken = () => localStorage.getItem("adminToken");

export const setAdminToken = (token) => {
  localStorage.setItem("adminToken", token);
};

export const removeAdminToken = () => {
  localStorage.removeItem("adminToken");
};

export const isAdminLoggedIn = () => {
  return !!localStorage.getItem("adminToken");
};