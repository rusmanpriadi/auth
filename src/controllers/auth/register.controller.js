const {
  createUser,
  findByEmail,
  findByNik,
} = require("../../services/auth.service");

const registerUser = async (req, res, next) => {
  const { email, nik, password, confirmPassword } = req.body;

  try {
    const findEmail = await findByEmail(email);
    const findNik = await findByNik(nik);

    if (findNik) {
      return res.status(409).json({
        success: false,
        code: 409,
        message: "NIK already registered",
      });
    }

    if (findEmail) {
      return res.status(409).json({
        success: false,
        code: 409,
        message: "Email already registered",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        code: 400,
        message: "Password and confirmation password do not match",
      });
    }

    const newUser = await createUser(req.body);

    return res.status(201).json({
      success: true,
      code: 201,
      message: "User created successfully",
      data: {
        id: newUser.id,
        email: newUser.email,
        nik: newUser.nik,
        // jangan kirim password ke client
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    next(error); // dilempar ke global error handler
  }
};

module.exports = { registerUser };
