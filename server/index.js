const express = require("express");
const cors = require("cors");
require("dotenv").config();

const notesRouter = require("./Routes/notes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/notes", notesRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is Running on port ${PORT}`);
});
