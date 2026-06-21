import app from "./src/app";
import ENV from "./src/config/ENV";
import { Server } from "socket.io";

const PORT = ENV.PORT || 5000;

const server = app.listen(PORT,()=>console.log(`Server is running at port ${PORT}`));

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
  },
});
