const express = require("express");
const productRoutes = require("./src/product.routes");
const { logRequest } = require("./src/middleware");
const { errorResponder } = require("./src/error.middleware");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logRequest);
app.use(productRoutes);

app.use(errorResponder);

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
