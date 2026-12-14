import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "webporto2",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-14",
    compatibilityFlags: ["nodejs_compat"],
    workersDev: true,
    domains: ["hafizzul.my.id"],
    observability: {
      enabled: true,
      logs: {
        enabled: true,
      },
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
