import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.memo.createMany({
    data: [
      {
        title: "Next.js 시작",
        content: "App Router로 프로젝트 만들었다.",
      },
      {
        title: "TypeScript props",
        content: "MemoCard에 타입을 붙였다.",
      },
    ],
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
