import dotenv from "dotenv";
import app from "./app/index.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Escuchando por el puerto ${PORT}`);
});
