const express = require("express");
const { routes } = require("./routes");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// parser body request
app.use(bodyParser.urlencoded({ extended: true, limit: "10mb" }));
app.use(bodyParser.json({ limit: "10mb" }));

const corsOptions = {
  origin: [ "http://localhost:3000"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};
// cors handler
app.use(cors(corsOptions));
app.use(cookieParser());

routes(app);

app
  .listen(port, () => {
    console.log(`Server is running on port ${port}`);
  })
  .on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.log(`Port ${port} is already in use. Trying another port...`);
      app.listen(port + 1, () =>
        console.log(`Server is running on port ${port + 1}`)
      );
    } else {
      console.error("Server error:", err);
    }
  });
