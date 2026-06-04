import { PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const topic = await prisma.topic.upsert({
    where: { slug: "daily-essentials" },
    update: {},
    create: {
      name: "Daily Essentials",
      slug: "daily-essentials",
      description: "Từ vựng giao tiếp hằng ngày",
      sortOrder: 1
    }
  });

  await prisma.vocabulary.upsert({
    where: {
      topicId_word: {
        topicId: topic.id,
        word: "consistency"
      }
    },
    update: {},
    create: {
      topicId: topic.id,
      word: "consistency",
      pronunciation: "/kənˈsɪstənsi/",
      partOfSpeech: "noun",
      meaningVi: "sự đều đặn, tính nhất quán",
      meaningEn: "the quality of always behaving or performing in a similar way",
      exampleSentence: "Consistency helps learners build a daily study habit.",
      exampleTranslation: "Sự đều đặn giúp người học xây dựng thói quen học mỗi ngày."
    }
  });

  await prisma.userProfile.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      id: "00000000-0000-4000-8000-000000000001",
      email: "admin@example.com",
      name: "EnglishFlow Admin",
      role: UserRole.admin
    }
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
