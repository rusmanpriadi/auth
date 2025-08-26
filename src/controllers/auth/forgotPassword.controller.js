const { prisma } = require("../../config/prisma");

const { generateRefreshToken } = require("../../config/refreshToken");
const kirimEmail = require("../../helper/sendEmail");

const forgotPasswordCtrl = async (req, res, next) => {
  const { email } = req.body;
  
  try {
    const findUser = await prisma.users.findFirst({ where: { email } });

    if (!findUser) {
      return res.status(200).json({
        status: false,
        statusCode: 422,
        message: "Email tidak ditemukan",
      });
    }

    const token = generateRefreshToken(findUser.id);
    await prisma.users.update({
      where: { id: findUser.id },
      data: { resetPasswordLink: token },
    });

    const templateEmail = {
      from: "JOBBRIDGE",
      to: email,
      subject: "Reset Password",
      html: `<!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta http-equiv="X-UA-Compatible" content="IE=edge">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Reset Password</title>
        </head>
        <body>
           <p>Kami menerima permintaan reset password. Klik link berikut:</p>
            <p>Click the link below to reset your password: <a href="${process.env.CLIENT_URL}/reset-password/${token}">Reset Password</a></p>
            <p>Jika bukan kamu, abaikan email ini.</p>
<p>Salam,<br>Jobbridge</p>
        </body>
        </html>`,
    };
    kirimEmail(templateEmail);
    return res.status(201).json({
      status: true,
      statusCode: 201,
      message: "Email sent successfully",
    });
  } catch (error) {
   console.log(error);
    next(error);

  }
};

module.exports = { forgotPasswordCtrl };
