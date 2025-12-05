import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/registros")
      .then((res) => res.json())
      .then((data) => setRegistros(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="page-wrapper">
      <div className="card-box">
        <h1 className="titulo">Log</h1>

        <div className="table-box">
          <table className="tabela">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Contato</th>
              </tr>
            </thead>

            <tbody>
              {registros.map((r) => (
                <tr key={r.ID}>
                  <td>{r.ID}</td>
                  <td>{r.NOME}</td>
                  <td>{r.CONTATO}</td>
                </tr>
              ))}

              {registros.length === 0 && (
                <tr>
                  <td colSpan="3" style={{ padding: "10px", textAlign: "center" }}>
                    Nenhum registro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default App;
