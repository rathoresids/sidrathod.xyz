import "server-only";
import type { ServerKB } from "./types";
import data from "./kb.server.json";

export const serverKB = data as ServerKB;
