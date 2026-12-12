import app from "./app";
import config from "./config";
import { initDb } from "./db";

const main = () => {
  initDb();

  app.listen(config.PORT, () => {
    console.log(`Server is ruining on port: ${config.PORT}`);
  });
};

main();
