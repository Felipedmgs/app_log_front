import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/api/registros", (req, res) => {
  const dados = [
    { ID: 1, NOME: "Felipe", STATUS: "ATIVO" },
    { ID: 2, NOME: "Mirelle", STATUS: "ATIVO" },
    { ID: 3, NOME: "Teste", STATUS: "INATIVO" },
  ];

  res.json(dados);
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
