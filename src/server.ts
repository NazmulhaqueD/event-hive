import app from "./app";
import config from "./config";

const main = () => {
  app.listen(config.PORT, () => {
    console.log(`Server is ruining on port: ${config.PORT}`);
  });
};

main();
