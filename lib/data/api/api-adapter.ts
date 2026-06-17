// To use a real API: implement these methods against ${process.env.API_BASE_URL},
// then set DATA_SOURCE=api in .env.local.
// Example:
//   listLaunches: () => fetch(`${base}/launches`).then(r => r.json())
//   getLaunch: (slug) => fetch(`${base}/launches/${slug}`).then(r => r.json())
//   submitIntake: (input) => fetch(`${base}/intake`, { method: "POST", body: JSON.stringify(input) }).then(r => r.json())

import type { DataAdapter } from "../adapter";
import { NotImplemented } from "../adapter";

export const apiAdapter: DataAdapter = {
  listLaunches: () => { throw new NotImplemented("api.listLaunches"); },
  getLaunch: () => { throw new NotImplemented("api.getLaunch"); },
  listTeam: () => { throw new NotImplemented("api.listTeam"); },
  listTiers: () => { throw new NotImplemented("api.listTiers"); },
  submitIntake: () => { throw new NotImplemented("api.submitIntake"); },
  getOperations: () => { throw new NotImplemented("api.getOperations"); },
};
