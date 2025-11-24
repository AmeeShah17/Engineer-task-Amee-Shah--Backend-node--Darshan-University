require("dotenv").config();

module.exports = {
  type: "mssql",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,

  synchronize: true,
  logging: false,

  options: {
    encrypt: false,
    trustServerCertificate: true
  },

  entities: [
    "src/entity/*.js"
  ]
};
