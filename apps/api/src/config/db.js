import mysql from "mysql2/promise";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { env } from "./env.js";

const primaryPool = mysql.createPool({
  host: env.dbHost,
  port: env.dbPort,
  database: env.dbName,
  user: env.dbUser,
  password: env.dbPassword,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  namedPlaceholders: false
});

const rootFallbackPool =
  env.dbUser === "root"
    ? primaryPool
    : mysql.createPool({
        host: env.dbHost,
        port: env.dbPort,
        database: env.dbName,
        user: "root",
        password: env.dbPassword,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        namedPlaceholders: false
      });

export const db = {
  async query(sql, params) {
    try {
      return await primaryPool.query(sql, params);
    } catch (error) {
      if (error?.code === "ER_ACCESS_DENIED_ERROR" && env.dbUser !== "root") {
        return rootFallbackPool.query(sql, params);
      }
      throw error;
    }
  }
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const schemaPath = path.resolve(__dirname, "../../db/schema.sql");

export const ensureDatabaseReady = async () => {
  const connection = await mysql.createConnection({
    host: env.dbHost,
    port: env.dbPort,
    user: env.dbUser === "root" ? env.dbUser : "root",
    password: env.dbPassword,
    multipleStatements: true
  });

  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${env.dbName}\``);
    await connection.query(`USE \`${env.dbName}\``);
    const schemaSql = await readFile(schemaPath, "utf8");
    const statements = schemaSql
      .split(/;\s*(?:\r?\n|$)/)
      .map((statement) => statement.trim())
      .filter(Boolean);

    for (const statement of statements) {
      try {
        await connection.query(statement);
      } catch (error) {
        if (["ER_DUP_KEYNAME", "ER_DUP_ENTRY"].includes(error?.code)) {
          continue;
        }
        throw error;
      }
    }
  } finally {
    await connection.end();
  }
};
