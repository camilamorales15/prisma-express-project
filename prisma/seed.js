const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');
  
  // Limpiar datos existentes
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  // Crear usuarios
  const user1 = await prisma.user.create({
    data: { 
      email: 'alice@example.com', 
      name: 'Alice Johnson' 
    }
  });

  const user2 = await prisma.user.create({
    data: { 
      email: 'bob@example.com', 
      name: 'Bob Smith' 
    }
  });

  const user3 = await prisma.user.create({
    data: { 
      email: 'carol@example.com', 
      name: 'Carol Davis' 
    }
  });

  // Crear posts
  await prisma.post.createMany({
    data: [
      {
        title: 'Mi primer post con Prisma',
        content: 'Estoy aprendiendo a usar Prisma ORM con Express.js',
        published: true,
        authorId: user1.id
      },
      {
        title: 'API REST con Express',
        content: 'Cómo crear una API REST usando Express.js y Prisma',
        published: true,
        authorId: user1.id
      },
      {
        title: 'Supabase Integration',
        content: 'Integrando Prisma con Supabase PostgreSQL',
        published: false,
        authorId: user2.id
      },
      {
        title: 'Buenas prácticas de desarrollo',
        content: 'Las mejores prácticas para desarrollar APIs modernas',
        published: true,
        authorId: user3.id
      }
    ]
  });

  console.log('✅ Seed completed successfully!');
  console.log(`📊 Created ${await prisma.user.count()} users`);
  console.log(`📊 Created ${await prisma.post.count()} posts`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
