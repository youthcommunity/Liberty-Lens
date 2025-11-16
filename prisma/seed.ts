import { PrismaClient } from '../src/generated/prisma'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create main categories with their subcategories
  const categories = [
    {
      name: 'Freedom',
      slug: 'freedom',
      description: 'Exploring personal liberties, constitutional rights, and freedom-focused topics',
      color: '#E8D5FF',
      icon: 'freedom',
      orderIndex: 1,
      subcategories: [
        { name: 'Privacy', slug: 'privacy', description: 'Digital privacy, data protection, and surveillance concerns', orderIndex: 1 },
        { name: 'Free Speech', slug: 'free-speech', description: 'First Amendment rights, censorship, and expression freedoms', orderIndex: 2 },
        { name: 'Constitutional Rights', slug: 'constitutional-rights', description: 'Constitutional interpretation and civil liberties', orderIndex: 3 },
        { name: 'Civil Liberties', slug: 'civil-liberties', description: 'Individual rights and civil liberty protections', orderIndex: 4 }
      ]
    },
    {
      name: 'News',
      slug: 'news',
      description: 'Current events, political analysis, and news commentary',
      color: '#D5E8FF',
      icon: 'news',
      orderIndex: 2,
      subcategories: [
        { name: 'Politics', slug: 'politics', description: 'Political news, analysis, and commentary', orderIndex: 1 },
        { name: 'World Events', slug: 'world-events', description: 'International news and global affairs', orderIndex: 2 },
        { name: 'Local News', slug: 'local-news', description: 'Community news and local developments', orderIndex: 3 },
        { name: 'Investigative Journalism', slug: 'investigative-journalism', description: 'In-depth investigations and exposés', orderIndex: 4 }
      ]
    },
    {
      name: 'Technology',
      slug: 'technology',
      description: 'Tech innovations, digital trends, and technological advancements',
      color: '#D5FFE8',
      icon: 'technology',
      orderIndex: 3,
      subcategories: [
        { name: 'AI & Machine Learning', slug: 'ai-machine-learning', description: 'Artificial intelligence, ML developments, and ethical AI', orderIndex: 1 },
        { name: 'Digital Privacy', slug: 'digital-privacy', description: 'Online privacy, encryption, and digital rights', orderIndex: 2 },
        { name: 'Tech Reviews', slug: 'tech-reviews', description: 'Product reviews and technology analysis', orderIndex: 3 },
        { name: 'Cybersecurity', slug: 'cybersecurity', description: 'Security threats, protection, and cyber defense', orderIndex: 4 }
      ]
    }
  ]

  // Seed categories and subcategories
  for (const categoryData of categories) {
    const { subcategories, ...categoryFields } = categoryData
    const category = await prisma.category.upsert({
      where: { slug: categoryData.slug },
      update: categoryFields,
      create: categoryFields,
    })

    console.log(`✅ Created/Updated category: ${category.name}`)

    // Seed subcategories
    for (const subcategoryData of categoryData.subcategories) {
      const subcategory = await prisma.subcategory.upsert({
        where: { slug: subcategoryData.slug },
        update: {
          ...subcategoryData,
          categoryId: category.id,
        },
        create: {
          ...subcategoryData,
          categoryId: category.id,
        },
      })

      console.log(`  ✅ Created/Updated subcategory: ${subcategory.name}`)
    }
  }

  // Create default admin user
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@libertylens.com'
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'
  const hashedPassword = await bcrypt.hash(adminPassword, 12)

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: 'Liberty Lens Admin',
      role: 'ADMIN',
      passwordHash: hashedPassword,
    },
    create: {
      email: adminEmail,
      name: 'Liberty Lens Admin',
      role: 'ADMIN',
      passwordHash: hashedPassword,
    },
  })

  console.log(`👤 Created/Updated admin user: ${admin.email}`)

  console.log('🎉 Database seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })