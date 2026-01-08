const e = require("express");
const express = require("express");
const app = express();
const port = 3000;
const banckRoutes = require("./src/routes/contas.routes");

app.use(express.json());

app.use("/api", banckRoutes);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
