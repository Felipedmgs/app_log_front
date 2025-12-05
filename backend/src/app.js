import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import oracledb from "oracledb";

dotenv.config();


//console.log("ORACLE_CONNECT_STRING =>", `"${process.env.ORACLE_CONNECT_STRING}"`);

const app = express();
app.use(express.json());
app.use(cors());

// Config oracle
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

async function getConnection() {
  return await oracledb.getConnection({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
  });
}

// Endpoint simples
app.get("/api/registros", async (req, res) => {
  let connection;
  try {
    connection = await getConnection();

    const result = await connection.execute(`      
      SELECT id, nome, contato
      FROM cliente
      ORDER BY id`);

    res.json(result.rows);

  } catch (err) {
    console.error("Erro na consulta:", err);
    res.status(500).json({ error: "Erro ao consultar o banco Oracle" });
  } finally {
    if (connection) await connection.close();
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor rodando na porta", PORT);
});
