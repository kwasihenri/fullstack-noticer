const express = require('express')
const cors = require('cors')
const path = require('path')
require('dotenv').config({ path: './config.env' })
const noticesRouter = require("./routes/noticeRoutes")
const usersRouter = require('./routes/userRoutes')
const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());
// const __dirname = path.resolve();

app.use("/api/notices", noticesRouter);
app.use("/api/users", usersRouter);
const FRONTEND_PATH = path.join(__dirname, "../frontend/dist")
app.use(express.static(FRONTEND_PATH));

app.get(/^\/(?!api).*/, (request, response) => {
    response.sendFile(path.join(FRONTEND_PATH, "index.html"));
});
app.listen(PORT, () => {
    console.log(`${FRONTEND_PATH} Server listening for requests on port ${PORT}`);
})

