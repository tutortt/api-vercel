import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const MENSAJE = process.env.MENSAJE;

app.get('/', (req, res) => {
    res.send("Pagina principal");
});

app.get('/contacto', (req, res) => {
    res.send("Pagina de contacto");
});

export default app;


