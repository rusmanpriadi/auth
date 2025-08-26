const jwt = require("jsonwebtoken");

const { prisma } = require("../config/prisma");

const authMiddleware = async (req, res, next) => {
  let token;

  if (req?.headers?.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      code: 401,
      message: "No token provided, authorization denied",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await prisma.users.findFirst({
      where: { id: decoded?.id },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        code: 404,
        message: "User not found",
      });
    }

    req.user = user; // simpan user ke request
    next();
  } catch (error) {
    console.error("Auth error:", error);

    return res.status(401).json({
      success: false,
      code: 401,
      message: "Invalid or expired token",
    });
  }
};

const isAdmin = async (req, res, next) => {
  const { email } = req.user;
  const adminUser = await prisma.users.findFirst({ where: { email } });
  if (adminUser?.role !== "admin") {
   console.log("You are not an admin");
  } else {
    next();
  }
};

module.exports = { authMiddleware, isAdmin };
