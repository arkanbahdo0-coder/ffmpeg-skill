const { chromium } = require("playwright"); const fs = require("fs"), path = require("path");
(async () => { const br = await chromium.launch(); const p = await br.newPage(); p.on("pageerror", (e) => console.log("ERR", e.message));
  await p.goto("file://" + path.resolve(__dirname, "beat.html")); const b64 = await p.evaluate(() => window.make());
  fs.writeFileSync(process.argv[2], Buffer.from(b64, "base64")); await br.close(); console.log("ok"); })();
