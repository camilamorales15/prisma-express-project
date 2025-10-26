const prisma = require("../config/database");

const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: { posts: true },
      orderBy: { createdAt: "desc" }
    });
    
    res.json({
      success: true,
      data: users,
      count: users.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error al obtener los usuarios"
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      include: { posts: true }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "Usuario no encontrado"
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error al obtener el usuario"
    });
  }
};

const createUser = async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email || !name) {
      return res.status(400).json({
        success: false,
        error: "Email y nombre son requeridos"
      });
    }

    const user = await prisma.user.create({
      data: { email, name }
    });

    res.status(201).json({
      success: true,
      data: user,
      message: "Usuario creado exitosamente"
    });
  } catch (error) {
    if (error.code === "P2002") {
      res.status(400).json({
        success: false,
        error: "El email ya está registrado"
      });
    } else {
      res.status(500).json({
        success: false,
        error: "Error al crear el usuario"
      });
    }
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, name } = req.body;

    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { email, name }
    });

    res.json({
      success: true,
      data: user,
      message: "Usuario actualizado exitosamente"
    });
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({
        success: false,
        error: "Usuario no encontrado"
      });
    } else {
      res.status(500).json({
        success: false,
        error: "Error al actualizar el usuario"
      });
    }
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.user.delete({
      where: { id: parseInt(id) }
    });

    res.json({
      success: true,
      message: "Usuario eliminado exitosamente"
    });
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({
        success: false,
        error: "Usuario no encontrado"
      });
    } else {
      res.status(500).json({
        success: false,
        error: "Error al eliminar el usuario"
      });
    }
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
