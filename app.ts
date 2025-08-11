import express from "express";
import router from "./src/routes/index";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());
app.use(router);


const PORT =  4000;
app.use("/api",router)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
