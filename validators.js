const EMAIL_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function validateName(value) {
  if (typeof value !== "string" || !value.trim()) {
    return "Name cannot be empty.";
  }
  return "";
}

function validateEmail(value) {
  if (typeof value !== "string" || !value.trim()) {
    return "Email cannot be empty.";
  }
  if (!EMAIL_PATTERN.test(value.trim())) {
    return "Enter a valid email address.";
  }
  return "";
}

function validatePassword(value) {
  if (typeof value !== "string" || !value.trim()) {
    return "Password cannot be empty.";
  }
  if (value.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (!/\d/.test(value)) {
    return "Password must contain at least one number.";
  }
  return "";
}

const validators = { validateName, validateEmail, validatePassword, EMAIL_PATTERN };

if (typeof module !== "undefined" && module.exports) {
  module.exports = validators;
} else {
  window.Validators = validators;
}
