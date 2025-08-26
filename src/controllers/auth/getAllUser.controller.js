const { prisma } = require("../../config/prisma");

const {
  createUser,
  findByEmail,
  findByNik,
  getId,
} = require("../../services/auth.service");
const { generateRefreshToken } = require("../../config/refreshToken");

// Register user

// Get all users
const getAllUser = async (req, res, next) => {
  try {
    const users = await prisma.users.findMany();

    return res.status(200).json({
      success: true,
      code: 200,
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);

    // bisa dilempar ke error handler global
    return res.status(500).json({
      success: false,
      code: 500,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });

    // Atau kalau sudah ada middleware error handler:
    // next(error);
  }
};

module.exports = { getAllUser };