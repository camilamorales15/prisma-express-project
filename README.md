# 🚀 Proyecto Prisma ORM + Express + SQLite

Este proyecto es una implementación completa de una API REST utilizando **Prisma ORM**, **Express.js** y **SQLite** como base de datos.

## ✨ Características Implementadas

- ✅ **Prisma ORM** - ORM moderno para gestión de base de datos
- ✅ **Express.js** - Framework web para Node.js
- ✅ **SQLite** - Base de datos relacional (configurable para Supabase)
- ✅ **API REST Completa** - CRUD completo para Users y Posts
- ✅ **Manejo de Errores** - Respuestas estandarizadas
- ✅ **Validaciones** - Validación de datos de entrada
- ✅ **Documentación API** - Endpoints auto-documentados

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **ORM**: Prisma
- **Database**: SQLite (configurable para PostgreSQL/Supabase)
- **Seguridad**: Helmet, CORS
- **Desarrollo**: Nodemon

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js (v16 o superior)
- npm o yarn

### Instalación
1. Clonar el repositorio:
\`\`\`bash
git clone <url-del-repositorio>
cd prisma-express-project
\`\`\`

2. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

3. Configurar variables de entorno:
\`\`\`bash
# El archivo .env ya está configurado para SQLite
# Para usar Supabase, actualiza DATABASE_URL en .env
\`\`\`

4. Configurar la base de datos:
\`\`\`bash
# Generar cliente Prisma
npx prisma generate

# Sincronizar base de datos
npx prisma db push

# (Opcional) Poblar con datos de ejemplo
npm run prisma:seed
\`\`\`

5. Ejecutar la aplicación:
\`\`\`bash
# Desarrollo
npm run dev

# Producción
npm start
\`\`\`

## 🗄️ Estructura de la Base de Datos

### Modelo User
\`\`\`prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  posts     Post[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  @@map("users")
}
\`\`\`

### Modelo Post
\`\`\`prisma
model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  Int
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  @@map("posts")
}
\`\`\`

## 📡 Endpoints de la API

### 👥 Users
- \`GET /api/users\` - Obtener todos los usuarios
- \`GET /api/users/:id\` - Obtener usuario por ID
- \`POST /api/users\` - Crear nuevo usuario
- \`PUT /api/users/:id\` - Actualizar usuario
- \`DELETE /api/users/:id\` - Eliminar usuario

### 📝 Posts
- \`GET /api/posts\` - Obtener todos los posts
- \`GET /api/posts/:id\` - Obtener post por ID
- \`POST /api/posts\` - Crear nuevo post
- \`PUT /api/posts/:id\` - Actualizar post
- \`DELETE /api/posts/:id\` - Eliminar post

### 🩺 Health Check
- \`GET /health\` - Estado del servidor
- \`GET /\` - Documentación de la API

## 🔧 Comandos Útiles

\`\`\`bash
# Desarrollo
npm run dev

# Generar cliente Prisma
npm run prisma:generate

# Sincronizar base de datos
npm run prisma:migrate

# Abrir Prisma Studio (interfaz visual)
npm run prisma:studio

# Poblar base de datos
npm run prisma:seed
\`\`\`

## 🎯 Prisma ORM - Investigación y Beneficios

### ¿Qué es Prisma ORM?
Prisma es un ORM (Object-Relational Mapping) moderno que proporciona una forma type-safe de interactuar con la base de datos. A diferencia de ORMs tradicionales, Prisma genera un cliente de base de datos type-safe basado en el esquema de datos.

### Características principales:
- **Type Safety**: Detección de errores en tiempo de compilación
- **Migrations**: Sistema robusto de migraciones de base de datos
- **Intuitive API**: API fácil de entender y usar
- **Performance**: Consultas optimizadas
- **Tooling**: Prisma Studio, CLI herramientas poderosas

### Beneficios implementados en este proyecto:
- ✅ **Productividad**: Desarrollo más rápido con menos código boilerplate
- ✅ **Seguridad**: Validaciones automáticas y prevención de SQL injection
- ✅ **Mantenibilidad**: Código más limpio y fácil de mantener
- ✅ **Flexibilidad**: Fácil cambio entre diferentes bases de datos

## 📁 Estructura del Proyecto

\`\`\`
prisma-express-project/
├── prisma/
│   ├── schema.prisma      # Esquema de la base de datos
│   ├── dev.db            # Base de datos SQLite
│   └── seed.js           # Datos de ejemplo
├── src/
│   ├── controllers/       # Lógica de negocio
│   │   ├── userController.js
│   │   └── postController.js
│   ├── routes/           # Definición de rutas
│   │   ├── userRoutes.js
│   │   └── postRoutes.js
│   ├── config/           # Configuraciones
│   │   └── database.js
│   └── app.js           # Aplicación principal
├── package.json
├── .env
└── README.md
\`\`\`

## 🚀 Despliegue

### Para producción:
1. Configurar variables de entorno de producción
2. Ejecutar \`npm run prisma:migrate\` para migraciones
3. Ejecutar \`npm start\` para iniciar el servidor

### Para usar con Supabase:
1. Actualizar \`DATABASE_URL\` en .env con la connection string de Supabase
2. Cambiar \`provider\` en schema.prisma a \`postgresql\`
3. Ejecutar \`npx prisma db push\`

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (\`git checkout -b feature/AmazingFeature\`)
3. Commit tus cambios (\`git commit -m 'Add some AmazingFeature'\`)
4. Push a la rama (\`git push origin feature/AmazingFeature\`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto es con fines educativos como parte de una tarea de implementación con Prisma ORM.

---

**Nota**: Este proyecto fue configurado inicialmente con SQLite debido a problemas de conexión con Supabase durante el desarrollo, pero está preparado para migrar fácilmente a Supabase/PostgreSQL actualizando las variables de entorno y el schema de Prisma.
