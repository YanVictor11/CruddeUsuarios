import express from "express";
import "dotenv/config";
import cors from 'cors'; // Importação única do CORS
import usersRouter from "./routes/users.routes.js"; 

const port = process.env.PORT || 3000

const app = express();


app.use(cors()); 

app.use(express.json());

app.use("/users", usersRouter);


app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
