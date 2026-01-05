require("dotenv").config();
const express = require("express");
const route = require("./src/routes");
const errorHandle = require("./src/middlewares/exceptionHandler");
const notFoundHandle = require("./src/middlewares/notFoundHandler");
const createRateLimiter = require("./src/middlewares/rateLimiter");
const response = require("./src/middlewares/responseFormat");
const app = express();
const port = 3000;

app.use(express.json());
app.use(createRateLimiter);
app.use(response);
app.use("/api", route);
app.use(notFoundHandle);
app.use(errorHandle);
app.listen(port, () => {
    console.log("Running on localhost:" + port);
});
