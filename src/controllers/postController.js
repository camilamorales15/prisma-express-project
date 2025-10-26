const prisma = require("../config/database");

const getAllPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true },
      orderBy: { createdAt: "desc" }
    });
    
    res.json({
      success: true,
      data: posts,
      count: posts.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error al obtener los posts"
    });
  }
};

const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await prisma.post.findUnique({
      where: { id: parseInt(id) },
      include: { author: true }
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        error: "Post no encontrado"
      });
    }

    res.json({
      success: true,
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error al obtener el post"
    });
  }
};

const createPost = async (req, res) => {
  try {
    const { title, content, published, authorId } = req.body;

    if (!title || !authorId) {
      return res.status(400).json({
        success: false,
        error: "Título y authorId son requeridos"
      });
    }

    const post = await prisma.post.create({
      data: {
        title,
        content: content || "",
        published: published || false,
        authorId: parseInt(authorId)
      },
      include: { author: true }
    });

    res.status(201).json({
      success: true,
      data: post,
      message: "Post creado exitosamente"
    });
  } catch (error) {
    if (error.code === "P2003") {
      res.status(400).json({
        success: false,
        error: "El autor no existe"
      });
    } else {
      res.status(500).json({
        success: false,
        error: "Error al crear el post"
      });
    }
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, published } = req.body;

    const post = await prisma.post.update({
      where: { id: parseInt(id) },
      data: { title, content, published },
      include: { author: true }
    });

    res.json({
      success: true,
      data: post,
      message: "Post actualizado exitosamente"
    });
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({
        success: false,
        error: "Post no encontrado"
      });
    } else {
      res.status(500).json({
        success: false,
        error: "Error al actualizar el post"
      });
    }
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.post.delete({
      where: { id: parseInt(id) }
    });

    res.json({
      success: true,
      message: "Post eliminado exitosamente"
    });
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({
        success: false,
        error: "Post no encontrado"
      });
    } else {
      res.status(500).json({
        success: false,
        error: "Error al eliminar el post"
      });
    }
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
