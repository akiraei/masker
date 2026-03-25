// esbuild.config.js
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { build } = require("esbuild");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require("fs");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const dotenv = require("dotenv");

// NODE_ENV를 받아옵니다. 없으면 기본은 'development'
const nodeEnv = process.env.NODE_ENV || "development";

// env 파일 경로 결정
// const envFilePath = `.env.${nodeEnv}`;
const envFilePath = `.env`;

// .env 읽기
const env = dotenv.parse(fs.readFileSync(envFilePath));

// define용으로 가공
const define = {};
for (const key in env) {
  define[`process.env.${key}`] = JSON.stringify(env[key]);
}

build({
  entryPoints: ["src/index.ts"], // 변경: 엔트리 파일 경로
  bundle: true,
  platform: "node",
  target: "node20",
  outfile: "bundle/index.js",
  external: [
    "@prisma/client",
    "bcrypt",
    "pg",
    "pg-query-stream",
    "sqlite3",
    "oracledb",
    "mysql",
    "mysql2",
    "better-sqlite3",
    "tedious",
  ], // native 모듈은 번들에서 제외
  sourcemap: true,
  define,
}).catch(() => process.exit(1));
