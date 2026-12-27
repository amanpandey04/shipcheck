import "dotenv/config";
import { prisma } from "../src/db/prisma.js";
import { RELEASE_STEPS } from "../src/constants/releaseSteps.js";

const recordCount = Number(process.env.BENCHMARK_RELEASE_COUNT || 200);
const benchmarkPrefix = "BENCHMARK-";

if (!Number.isInteger(recordCount) || recordCount < 1 || recordCount > 5000) {
  throw new Error("BENCHMARK_RELEASE_COUNT must be an integer between 1 and 5000.");
}

try {
  const existingCount = await prisma.release.count({
    where: {
      name: { startsWith: benchmarkPrefix },
    },
  });

  if (existingCount > 0) {
    console.log(
      `Found ${existingCount} existing benchmark releases. Skipping seeding to avoid duplicates.`,
    );
  } else {
    const now = Date.now();
    const records = Array.from({ length: recordCount }, (_, index) => {
      const completedCount = index % (RELEASE_STEPS.length + 1);
      const completedStepIds = RELEASE_STEPS.slice(0, completedCount).map((step) => step.id);

      return {
        name: `${benchmarkPrefix}${String(index + 1).padStart(4, "0")}`,
        date: new Date(now + index * 60_000),
        additionalInfo: `Benchmark dataset record ${index + 1}. Generated locally for performance testing.`,
        completedStepIds,
      };
    });

    const result = await prisma.release.createMany({ data: records });
    console.log(`Created ${result.count} benchmark releases.`);
  }
} catch (error) {
  console.error("Failed to seed benchmark data:", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
