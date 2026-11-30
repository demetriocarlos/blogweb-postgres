require('dotenv').config();      
const express = require("express");
const app = express();
const cors = require('cors');

const blogRouter = require("./controllers/blog")
const userRouter = require("./controllers/user")
const loginRouter = require("./controllers/login")
const authorRouter = require("./controllers/authors")
const resetRouter = require('./controllers/reset')
const readingRouter = require('./controllers/readingList')
const logoutRouter = require('./controllers/logout')

const middleware = require("./middleware/middleware")
const errorHandler = require("./middleware/errorHandler")
const authMiddleware = require('./middleware/authMiddleware')

app.use(cors());
app.use(express.json());


app.use('/api/reset',  resetRouter)

app.use('/api/login', loginRouter)
app.use('/api/users', userRouter)


app.use(authMiddleware.tokenExtractor)

app.use('/api/logout', logoutRouter)
app.use('/api/readinglists',readingRouter)
app.use('/api/blogs', blogRouter)
app.use('/api/authors', authorRouter)


app.get("/", (req, res) => {
  res.status(200).send("Servidor funcionando");
});

app.use(middleware.unknownEndpoint)
app.use(errorHandler)

module.exports = app;