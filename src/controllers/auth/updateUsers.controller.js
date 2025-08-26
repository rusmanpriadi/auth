const { prisma } = require("../../config/prisma");

const updateUser = async (req, res, next) => {
  const { id } = req.user;
  const userId = parseInt(id, 10);

  if (isNaN(userId)) {
    return res.status(400).json({
      success: false,
      code: 400,
      message: "Invalid user ID",
    });
  }

  try {
    const user = await prisma.pelamars.update({
      where: { id: userId },
      data: {
        // aman: pilih field yang boleh diupdate
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address,
        // tambahkan sesuai kebutuhan
      },
    });

    return res.status(200).json({
      success: true,
      code: 200,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    console.error("UpdateUser error:", error);

    if (error.code === "P2025") {
      // Prisma: Record not found
      return res.status(404).json({
        success: false,
        code: 404,
        message: "User not found",
      });
    }

    next(error);
  }
};

module.exports = { updateUser };
