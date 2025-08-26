const { getId } = require("../../services/auth.service");

const getUserById = async (req, res, next) => {
  const { id } = req.params;
  const userId = parseInt(id, 10);

  if (isNaN(userId)) {
    return res.status(400).json({
      success: false,
      code: 400,
      message: "Invalid user ID format",
    });
  }

  try {
    const user = await getId(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        code: 404,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      code: 200,
      message: "User retrieved successfully",
      data: user,
    });
  } catch (error) {
    console.error("GetUserById error:", error);
    next(error); // lempar ke global error handler
  }
};

module.exports = { getUserById };
