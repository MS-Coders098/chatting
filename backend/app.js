import express from 'express';
import { createServer } from "http";
import { Server } from "socket.io";
import connectToMongo from "./config/connection.js";
import "dotenv/config";
import MongoStore from "connect-mongo";
import session from "express-session";
import cors from "cors";
import cookieParser from 'cookie-parser';

// Routes Imports:
import * as userRouter from "./routes/user.routes.js"
import * as aiRouter from "./routes/ai.routes.js"

// Sockets Imports:
import aiSocket from "./sockets/aichat.socket.js";
import userSocket from "./sockets/userchat.socket.js";

// Express App, Server and Socket.io Initialization:
const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    },
    connectionStateRecovery: {
        maxDisconnectionDuration: 2 * 60 * 1000,
        skipMiddlewares: true
    }
});

// Socket.io Namespaces:
const aiNameSpace = io.of("/ai-chat");
const userChatNameSpace = io.of("/user-chat");

// Middlewares:
connectToMongo()
const sessionMiddleware = session({
    cookie: { maxAge: 15 * 24 * 60 * 60 * 1000, httpOnly: true, secure: false },
    store: new MongoStore({ mongoUrl: process.env.MONGO_URL }),
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false
})
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(sessionMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
io.engine.use(sessionMiddleware);

// Routes Handling:
app.use("/api/user", userRouter.default)
app.use("/api/ai", aiRouter.default)

// Sockets Handling:
aiSocket(aiNameSpace);
userSocket(userChatNameSpace);

app.get("/", (req, res) => {
    console.log(req.session);
    res.send("server is running");
});

// Server Listening:
server.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
