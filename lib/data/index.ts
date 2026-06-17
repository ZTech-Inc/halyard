import type { DataAdapter } from "./adapter";
import { mockAdapter } from "./mock/mock-adapter";
import { apiAdapter } from "./api/api-adapter";
import { dbAdapter } from "./db/db-adapter";

export function getAdapter(): DataAdapter {
  switch (process.env.DATA_SOURCE) {
    case "api":
      return apiAdapter;
    case "db":
      return dbAdapter;
    case "mock":
    default:
      return mockAdapter;
  }
}

export type { DataAdapter } from "./adapter";
export * from "./types";
