const { prisma } = require("../config/prisma");
const bcrypt = require("bcrypt");

const createUser = async (newRegister) => {
  const hashing = await bcrypt.hash(newRegister.password, 10);
  const registerUsers = await prisma.users.create({
    data: {
      nik: newRegister.nik,
      name: newRegister.name,
      email: newRegister.email,
      password: hashing,
      role: newRegister.role,
      refreshToken: "",
    },
  });

  return registerUsers;
};

const findByEmail = async (email) => {
  return await prisma.users.findUnique({
    where: {
      email,
    },
  });
};
const findByNik = async (nik) => {
  return await prisma.users.findUnique({
    where: {
      nik,
    },
  });
};

const getId = async (id) => {
  if (!id || isNaN(Number(id))) {
    throw new Error("Invalid ID");
  }

  return prisma.users.findUnique({
    where: { id: Number(id) },
    select: {
      id: true,
      email: true,
      nik: true,
      name: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

module.exports = { createUser, findByEmail, findByNik, getId };
