import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  dbHost: process.env.DB_HOST || "localhost",
  dbPort: Number(process.env.DB_PORT || 3306),
  dbName: process.env.DB_NAME || "elintz",
  dbUser: process.env.DB_USER || "root",
  dbPassword: process.env.DB_PASSWORD || "Omlin0121",
  jwtSecret: process.env.JWT_SECRET || "unsafe-dev-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  adminEmail: process.env.ADMIN_EMAIL || "admin@elintz.com",
  adminPassword: process.env.ADMIN_PASSWORD || "ChangeMe123!"
};
