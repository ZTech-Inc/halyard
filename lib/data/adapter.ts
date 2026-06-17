import type {
  Launch,
  Tier,
  TeamMember,
  IntakeInput,
  IntakeResult,
  OperationsDoc,
} from "./types";

/**
 * DataAdapter: the contract every data source implements.
 * Phase 3.7 (scaffold-finalize) wires real domain types from briefs/*.md.
 *
 * All methods are async. Resource-oriented. One interface, one place.
 * Swap the source by setting DATA_SOURCE in .env.local; no component changes.
 *
 * Server components call getAdapter() directly.
 * Client components receive data as props from a server component.
 * Forms submit through server actions that call the adapter.
 * Nothing accesses data outside this interface.
 */
export interface DataAdapter {
  // Launches
  listLaunches(): Promise<Launch[]>;
  getLaunch(slug: string): Promise<Launch | null>;

  // Team
  listTeam(): Promise<TeamMember[]>;

  // Tiers
  listTiers(): Promise<Tier[]>;

  // Start / intake
  submitIntake(input: IntakeInput): Promise<IntakeResult>;

  // Operations runbook (/operations)
  getOperations(): Promise<OperationsDoc>;
}

export class NotImplemented extends Error {
  constructor(method: string) {
    super(
      `${method} is not implemented for this data source yet. See lib/data/README or the project CLAUDE.md for how to wire it.`
    );
    this.name = "NotImplemented";
  }
}
