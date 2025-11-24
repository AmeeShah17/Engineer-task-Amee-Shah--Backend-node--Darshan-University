// Basic validators used for registration and login
function validateEmail(email) {
  if (!email) return { valid: false, message: "Email required" };
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(String(email).toLowerCase())) return { valid: false, message: "Invalid email" };
  return { valid: true };
}

function validatePassword(password) {
  if (!password) return { valid: false, message: "Password required" };
  if (password.length < 6) return { valid: false, message: "Password must be at least 6 characters" };
  return { valid: true };
}

function validateRegisterPayload(payload) {
  if (!payload.name) return { valid: false, message: "Name required" };
  const e = validateEmail(payload.email); if (!e.valid) return e;
  const p = validatePassword(payload.password); if (!p.valid) return p;
  if (!payload.role) return { valid: false, message: "Role required (Admin/Staff)" };
  if (!["Admin", "Staff"].includes(payload.role)) return { valid: false, message: "Role must be Admin or Staff" };
  return { valid: true };
}

module.exports = { validateEmail, validatePassword, validateRegisterPayload };
