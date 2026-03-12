const express = require("express");
const cors = require("cors");

const safetyRoutes = require("./routes/safetyRoutes");
const sosRoutes = require("./routes/sosRoutes");
const walkRoutes = require("./routes/walkRoutes");
const contactRoutes = require("./routes/contactRoutes");
const policeRoutes = require("./routes/policeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", safetyRoutes);
app.use("/api", sosRoutes);
app.use("/api", walkRoutes);
app.use("/api", contactRoutes);
app.use("/api", policeRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on port 5000");
});