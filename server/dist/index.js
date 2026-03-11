"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const cors_1 = __importDefault(require("cors"));
const socket_io_1 = require("socket.io");
const CrisisEngine_1 = require("./engine/CrisisEngine");
const CrisisEvents_1 = require("./events/CrisisEvents");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
const server = http_1.default.createServer(app);
const io = new socket_io_1.Server(server, {
    cors: { origin: "*" }
});
const engine = new CrisisEngine_1.CrisisEngine();
io.on("connection", (socket) => {
    socket.emit("state", engine.getState());
    socket.on("bankRun", () => {
        engine.triggerEvent(CrisisEvents_1.CrisisEventType.BANK_RUN);
    });
    socket.on("marginCall", () => {
        engine.triggerEvent(CrisisEvents_1.CrisisEventType.MARGIN_CALL);
    });
    socket.on("fireSale", () => {
        engine.triggerEvent(CrisisEvents_1.CrisisEventType.FIRE_SALE);
    });
});
setInterval(() => {
    io.emit("state", engine.getState());
}, 1000);
server.listen(5000, () => {
    console.log("Server running on port 5000");
});
