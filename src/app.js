const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Logger middleware con colores
app.use((req, res, next) => {
  const methodColors = {
    GET: '\x1b[32m',    // Verde
    POST: '\x1b[34m',   // Azul
    PUT: '\x1b[33m',    // Amarillo
    DELETE: '\x1b[31m', // Rojo
  };
  
  const color = methodColors[req.method] || '\x1b[37m'; // Blanco por defecto
  const reset = '\x1b[0m';
  
  console.log(`${color}${req.method}${reset} ${req.path} - ${new Date().toLocaleTimeString()}`);
  next();
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

// Health check mejorado
app.get("/health", (req, res) => {
  const healthCheck = {
    status: "HEALTHY",
    message: "API Prisma ORM + Express funcionando perfectamente",
    timestamp: new Date().toISOString(),
    uptime: `${process.uptime().toFixed(2)}s`,
    database: "SQLite",
    environment: process.env.NODE_ENV,
    port: process.env.PORT
  };
  res.json(healthCheck);
});

// Home route con documentación interactiva
app.get("/", (req, res) => {
  const documentation = {
    message: "Bienvenido a la API con Prisma ORM y Express",
    description: "API REST completa con autenticación y base de datos SQLite",
    version: "1.0.0",
    endpoints: {
      users: {
        "GET /api/users": "Obtener todos los usuarios",
        "GET /api/users/:id": "Obtener usuario por ID", 
        "POST /api/users": "Crear nuevo usuario",
        "PUT /api/users/:id": "Actualizar usuario",
        "DELETE /api/users/:id": "Eliminar usuario"
      },
      posts: {
        "GET /api/posts": "Obtener todos los posts",
        "GET /api/posts/:id": "Obtener post por ID",
        "POST /api/posts": "Crear nuevo post", 
        "PUT /api/posts/:id": "Actualizar post",
        "DELETE /api/posts/:id": "Eliminar post"
      },
      system: {
        "GET /health": "Estado del servidor",
        "GET /": "Esta documentación"
      }
    },
    examples: {
      createUser: {
        method: "POST",
        url: "/api/users",
        body: {
          "email": "usuario@ejemplo.com",
          "name": "Nombre del Usuario"
        }
      },
      createPost: {
        method: "POST", 
        url: "/api/posts",
        body: {
          "title": "Título del post",
          "content": "Contenido del post",
          "published": true,
          "authorId": 1
        }
      }
    }
  };
  res.json(documentation);
});

// Ruta de estadísticas
app.get("/stats", async (req, res) => {
  try {
    const prisma = require("./config/database");
    
    const [userCount, postCount, publishedPosts] = await Promise.all([
      prisma.user.count(),
      prisma.post.count(),
      prisma.post.count({ where: { published: true } })
    ]);

    res.json({
      success: true,
      data: {
        users: userCount,
        posts: postCount,
        publishedPosts: publishedPosts,
        unpublishedPosts: postCount - publishedPosts
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error obteniendo estadísticas"
    });
  }
});

// 404 handler con estilo
app.use("*", (req, res) => {
  res.status(404).json({ 
    error: "Ruta no encontrada",
    message: `La ruta ${req.originalUrl} no existe`,
    availableEndpoints: [
      "GET /",
      "GET /health", 
      "GET /stats",
      "GET /api/users",
      "GET /api/posts"
    ]
  });
});

// Error handler mejorado
app.use((error, req, res, next) => {
  console.error("Error:", error);
  
  const errorResponse = {
    success: false,
    error: "Error interno del servidor",
    message: process.env.NODE_ENV === "development" ? error.message : "Algo salió mal",
    ...(process.env.NODE_ENV === "development" && { stack: error.stack })
  };
  
  res.status(500).json(errorResponse);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("\x1b[36m%s\x1b[0m", "✨ " + "=".repeat(50));
  console.log("\x1b[36m%s\x1b[0m", "SERVIDOR INICIADO CORRECTAMENTE");
  console.log("\x1b[36m%s\x1b[0m", "✨ " + "=".repeat(50));
  console.log("\x1b[32m%s\x1b[0m", `Puerto: ${PORT}`);
  console.log("\x1b[33m%s\x1b[0m", `Entorno: ${process.env.NODE_ENV}`);
  console.log("\x1b[34m%s\x1b[0m", `Base de datos: SQLite`);
  console.log("\x1b[35m%s\x1b[0m", `Iniciado: ${new Date().toLocaleString()}`);
  console.log("");
  console.log("\x1b[36m%s\x1b[0m", "ENDPOINTS DISPONIBLES:");
  console.log("\x1b[32m%s\x1b[0m", `Documentación: http://localhost:${PORT}/`);
  console.log("\x1b[33m%s\x1b[0m", `Health Check: http://localhost:${PORT}/health`);
  console.log("\x1b[34m%s\x1b[0m", `Estadísticas: http://localhost:${PORT}/stats`);
  console.log("\x1b[35m%s\x1b[0m", `Usuarios: http://localhost:${PORT}/api/users`);
  console.log("\x1b[36m%s\x1b[0m", `Posts: http://localhost:${PORT}/api/posts`);
  console.log("\x1b[32m%s\x1b[0m", `Prisma Studio: npx prisma studio`);
  console.log("");
  console.log("\x1b[36m%s\x1b[0m", "✨ " + "=".repeat(50));
});
