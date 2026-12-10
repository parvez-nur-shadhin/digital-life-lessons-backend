import "dotenv/config";
import connectDataBase from "./db/index.js";
import { app } from "./app.js";

connectDataBase()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Server is Running at PORT: ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed.", error);
  });
