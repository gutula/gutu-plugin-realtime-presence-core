/** realtime-presence-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const realtimePresenceCoreRoutes = new Hono();
realtimePresenceCoreRoutes.use("*", requireAuth);

realtimePresenceCoreRoutes.get("/", (c) => c.json({
  plugin: "realtime-presence-core",
  status: "scaffold",
  resources: ["presence.sessions","presence.channels","presence.locations","presence.typing-states","presence.heartbeats"],
}));
