const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

const ADMIN_EMAIL = 'shihabulislam.ugv@gmail.com'
const DEFAULT_OWNER_HASH = '$2b$10$qFH6GHrHyKuFgKjcWCLDXeDC470DlowVMO3AQuGgxcs/1mbmcgBnm'

async function main() {
  const hashedPassword = process.env.ADMIN_PASSWORD
    ? await bcrypt.hash(process.env.ADMIN_PASSWORD, 10)
    : DEFAULT_OWNER_HASH

  await prisma.user.deleteMany({
    where: { email: { not: ADMIN_EMAIL } },
  })

  const owner = await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: { password: hashedPassword },
    create: {
      email: ADMIN_EMAIL,
      password: hashedPassword,
    },
  })

  console.log({ owner: { id: owner.id, email: owner.email } })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
