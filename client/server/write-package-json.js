// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require("fs");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path");

const pkg = {
  name: "my-server",
  version: "1.0.0",
  main: "index.js",
  type: "commonjs",
  scripts: {
    start: "node index.js",
  },
  dependencies: {
    "@prisma/client": "^5.13.0", // 필요 시 버전 조정
    bcrypt: "^5.1.1",
    pg: "^8.11.1",
    mysql2: "^3.6.0",
    knex: "^2.5.1",
  },
};

// 경로: bundle/package.json
const targetPath = path.join(__dirname, "bundle", "package.json");

fs.writeFileSync(targetPath, JSON.stringify(pkg, null, 2));
console.log(`✅ bundle/package.json 생성 완료`);
