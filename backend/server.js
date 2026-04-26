import app from "./app.js";
import { sequelize } from "./config/db.js";

const PORT = 5000;

sequelize.sync().then(() => {
  console.log("DB connected");
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
});