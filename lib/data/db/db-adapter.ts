// To use a real database: implement these methods via your db client (Prisma, Drizzle, etc.),
// then set DATA_SOURCE=db in .env.local.
// Example with Prisma:
//   listLaunches: () => prisma.launch.findMany({ orderBy: { launchDate: "desc" } })
//   getLaunch: (slug) => prisma.launch.findUnique({ where: { slug } })
//   submitIntake: (input) => prisma.intake.create({ data: input }).then(computeRecommendation)

import type { DataAdapter } from "../adapter";
import { NotImplemented } from "../adapter";

export const dbAdapter: DataAdapter = {
  listLaunches: () => { throw new NotImplemented("db.listLaunches"); },
  getLaunch: () => { throw new NotImplemented("db.getLaunch"); },
  listTeam: () => { throw new NotImplemented("db.listTeam"); },
  listTiers: () => { throw new NotImplemented("db.listTiers"); },
  submitIntake: () => { throw new NotImplemented("db.submitIntake"); },
  getOperations: () => { throw new NotImplemented("db.getOperations"); },
};
