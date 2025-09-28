const express = require("express");
const app = express();
const studentRoutes = require("./routes/studentRoutes");
require("./db"); // ensures DB & table creation


app.use(express.json());

app.use("/students", studentRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});