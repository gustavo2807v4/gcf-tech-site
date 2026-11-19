module.exports = {
  apps: [{
    name: "gcf-tech-site",
    cwd: "/root/gcf-tech-site",
    script: "node_modules/next/dist/bin/next",
    args: "start -H 127.0.0.1 -p 3100",
    env: { NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1" },
    max_memory_restart: "400M",
    time: true
  }]
};
