require('dotenv').config();      
const express = require("express");
const app = express();
const cors = require('cors');

const blogRouter = require("./controllers/blog")

app.use(cors());
app.use(express.json());

app.use('/api', blogRouter)

app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

module.exports = app;