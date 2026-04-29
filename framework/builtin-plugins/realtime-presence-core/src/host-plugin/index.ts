/** Host-plugin contribution for realtime-presence-core.
 *
 *  Online state, live location, typing, watch presence, heartbeats.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { realtimePresenceCoreRoutes } from "./routes/realtime-presence-core";

export const hostPlugin: HostPlugin = {
  id: "realtime-presence-core",
  version: "1.0.0",
  manifest: {
    label: "Realtime Presence",
    description: "Online state, live location, typing, watch presence, heartbeats.",
    icon: "Radio",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core"],
  resources: [
      "presence.sessions",
      "presence.channels",
      "presence.locations",
      "presence.typing-states",
      "presence.heartbeats"
  ],
  migrate,
  routes: [
    { mountPath: "/realtime-presence", router: realtimePresenceCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";
