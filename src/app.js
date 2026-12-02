import express from "express";
import cors from "cors";
import JuegoRouter from "./service/JuegoService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/partidas", JuegoRouter);

export default app;