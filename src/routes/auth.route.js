const { Router } = require("express");

const { getAllUser } = require("../controllers/auth/getAllUser.controller");
const { authMiddleware, isAdmin } = require("../middleware/auth.middleware");
const { loginUserCtrl } = require("../controllers/auth/login.controller");
const { registerUser } = require("../controllers/auth/register.controller");
const { logout } = require("../controllers/auth/logout.controller");
const { updateUser } = require("../controllers/auth/updateUsers.controller");
const {
  forgotPasswordCtrl,
} = require("../controllers/auth/forgotPassword.controller");
const {
  resetPasswordLink,
} = require("../controllers/auth/resetPassword.controller");
const { getUserById } = require("../controllers/auth/getUserById.controller");

const AuthRouter = Router();

AuthRouter.post("/register", registerUser);
AuthRouter.get("/all-user", authMiddleware, getAllUser);
AuthRouter.get("/:id", authMiddleware, getUserById);
AuthRouter.post("/login", loginUserCtrl);

AuthRouter.post("/logout", logout);
AuthRouter.put("/forgot-password", forgotPasswordCtrl);
AuthRouter.put("/reset-password", resetPasswordLink);

AuthRouter.put("/edit-user", authMiddleware, updateUser);


module.exports = { AuthRouter };
