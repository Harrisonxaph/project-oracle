const cache = "oracle-shell-v15";
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(cache)
      .then((c) =>
        c.addAll([
          "./",
          "index.html",
          "app.js",
          "style.css",
          "sky.js",
          "model.js",
          "average.js",
          "windows.js",
          "trend.js",
          "errors.js",
          "time.js",
          "grid.js",
          "backtest.js",
          "testing.js",
          "football.js",
          "mission.js",
          "competition.js",
          "statistics.js",
          "neural.js",
          "market.js",
          "engineer.js",
          "capstone.js",
          "uncertainty.js",
          "neural-data.js",
          "stat-data.js",
          "supply-data.js",
          "telemetry.js",
          "seasons.js",
          "traces.js",
        ]),
      ),
  );
self.onactivate = (e) => e.waitUntil(self.clients.claim());
self.onfetch = (e) => {
  if (e.request.method === "GET")
    e.respondWith(
      caches
        .open(cache)
        .then(
          async (c) =>
            (await c.match(e.request, { ignoreSearch: true })) ||
            fetch(e.request),
        ),
    );
};
