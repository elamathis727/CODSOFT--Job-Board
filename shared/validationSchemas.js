// Simple validation helpers

export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const isValidPassword = (password) => {
  // At least 6 characters
  return typeof password === 'string' && password.length >= 6;
};
