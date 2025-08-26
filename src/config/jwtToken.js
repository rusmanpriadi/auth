const jwtLibrary = require("jsonwebtoken");


const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    console.log("JWT_SECRET is not defined");
  }

  return jwtLibrary.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

module.exports = { generateToken };
