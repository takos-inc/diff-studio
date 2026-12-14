export const TEXT_SAMPLES = {
  typescript: {
    label: "TypeScript API Refactor",
    leftName: "src/router.before.ts",
    rightName: "src/router.after.ts",
    left: `export interface RouteConfig {
  path: string;
  method: "GET" | "POST";
  authRequired?: boolean;
}

export async function handleRequest(req: Request, routes: RouteConfig[]) {
  const url = new URL(req.url);
  const route = routes.find((r) => r.path === url.pathname && r.method === req.method);

  if (!route) {
    return new Response("Not Found", { status: 404 });
  }

  if (route.authRequired && !req.headers.get("authorization")) {
    return new Response("Unauthorized", { status: 401 });
  }

  return new Response(JSON.stringify({ ok: true, path: route.path }), {
    headers: { "content-type": "application/json" },
  });
}
`,
    right: `export interface RouteConfig {
  path: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  authRequired?: boolean;
  rateLimitPerMinute?: number;
}

export async function handleRequest(req: Request, routes: RouteConfig[]): Promise<Response> {
  const url = new URL(req.url);
  const route = routes.find((r) => r.path === url.pathname && r.method === req.method);

  if (!route) {
    return Response.json({ error: "route_not_found", path: url.pathname }, { status: 404 });
  }

  if (route.authRequired && !req.headers.get("authorization")?.startsWith("Bearer ")) {
    return Response.json({ error: "missing_bearer_token" }, { status: 401 });
  }

  return Response.json(
    {
      ok: true,
      path: route.path,
      rateLimit: route.rateLimitPerMinute ?? 60,
    },
    { headers: { "cache-control": "no-store" } },
  );
}
`,
  },
  json: {
    label: "JSON Config Diff",
    leftName: "config.v1.json",
    rightName: "config.v2.json",
    left: `{
  "service": "edge-gateway",
  "version": "1.2.0",
  "limits": {
    "maxFiles": 256,
    "maxFileSizeMb": 8,
    "timeoutMs": 5000
  },
  "caching": {
    "enabled": false,
    "ttlSeconds": 60
  },
  "regions": ["nrt", "sjc"]
}
`,
    right: `{
  "service": "edge-gateway",
  "version": "2.0.0",
  "limits": {
    "maxFiles": 512,
    "maxFileSizeMb": 16,
    "timeoutMs": 15000
  },
  "caching": {
    "enabled": true,
    "ttlSeconds": 300,
    "staleWhileRevalidate": true
  },
  "regions": ["nrt", "sjc", "fra"]
}
`,
  },
  yaml: {
    label: "Deployment Manifest",
    leftName: "deploy.v1.yaml",
    rightName: "deploy.v2.yaml",
    left: `apiVersion: apps/v1
kind: Service
metadata:
  name: api-worker
  tier: edge
spec:
  replicas: 2
  runtime: static-bundle
  healthcheck:
    path: /health
    intervalSeconds: 30
  env:
    LOG_LEVEL: info
`,
    right: `apiVersion: apps/v1
kind: Service
metadata:
  name: api-worker
  tier: edge
  immutable: true
spec:
  replicas: 4
  runtime: static-bundle
  healthcheck:
    path: /healthz
    intervalSeconds: 15
    timeoutSeconds: 3
  env:
    LOG_LEVEL: warn
    METRICS_ENABLED: "true"
`,
  },
};

export const SAMPLE_GIT_PATCH = `diff --git a/src/cache.ts b/src/cache.ts
index 3a41d8b..91cf220 100644
--- a/src/cache.ts
+++ b/src/cache.ts
@@ -1,14 +1,19 @@
 export class MemoryCache<T> {
   private readonly store = new Map<string, { value: T; expiresAt: number }>();
+  private readonly maxEntries: number;
 
-  constructor(private readonly ttlMs = 30_000) {}
+  constructor(private readonly ttlMs = 30_000, maxEntries = 500) {
+    this.maxEntries = maxEntries;
+  }
 
   get(key: string): T | undefined {
     const item = this.store.get(key);
     if (!item) return undefined;
     if (Date.now() > item.expiresAt) {
       this.store.delete(key);
       return undefined;
     }
     return item.value;
   }
 
   set(key: string, value: T): void {
+    if (this.store.size >= this.maxEntries) {
+      const oldestKey = this.store.keys().next().value;
+      if (oldestKey !== undefined) this.store.delete(oldestKey);
+    }
     this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
   }
 }
diff --git a/src/metrics.ts b/src/metrics.ts
new file mode 100644
index 0000000..c510a2e
--- /dev/null
+++ b/src/metrics.ts
@@ -0,0 +1,11 @@
+export interface CacheStats {
+  hits: number;
+  misses: number;
+  evictions: number;
+}
+
+export function hitRatio(stats: CacheStats): number {
+  const total = stats.hits + stats.misses;
+  if (total === 0) return 0;
+  return Number(((stats.hits / total) * 100).toFixed(2));
+}
`;
