const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "User",
  tableName: "Users",
  columns: {
    id: { type: "int", primary: true, generated: true },
    name: { type: "varchar", nullable: false },
    email: { type: "varchar", unique: true },
    password: { type: "varchar" },
    role: { type: "varchar" },
    phone: { type: "varchar" },
    city: { type: "varchar" },
    country: { type: "varchar" }
  }
});
