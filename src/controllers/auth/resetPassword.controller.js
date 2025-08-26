const { prisma } = require("../../config/prisma");

const bcrypt = require("bcrypt");


const resetPasswordLink = async (req, res, next) => {
    const {token, password} = req.body;
    console.log(token, password);
    try {
        const findUser = await prisma.users.findFirst({where: {resetPasswordLink: token}});
        console.log("users",findUser);

        if (!findUser) {
            return res.status(200).json({
                status: false,
                statusCode: 422,
                message: "Invalid token",
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const updateUser = await prisma.users.update({
            where: { id: findUser.id },
            data: { password: hashedPassword, resetPasswordLink: null },
        });
        res.status(201).json({
            status: true,
            statusCode: 201,
            message: "Password updated successfully",
            data: updateUser,
        });
    } catch (error) {
        console.log(error);
        next(error);
    }
}

module.exports = {
    resetPasswordLink
}