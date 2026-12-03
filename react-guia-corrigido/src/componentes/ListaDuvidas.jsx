import { useRef, useState } from "react";

function ListaDuvidas() {
  const [texto, setTexto] = useState("");
  const [duvidas, setDuvidas] = useState([]);
  const [mensagem, setMensagem] = useState("");
  const proximoId = useRef(1);

  function adicionarDuvida() {
    const pergunta = texto.trim();

    if (pergunta === "") {
      setMensagem("Digite uma dúvida antes de adicionar.");
      return;
    }

    const novaDuvida = { id: proximoId.current, pergunta };
    proximoId.current += 1;

    setDuvidas((anterior) => [...anterior, novaDuvida]);
    setTexto("");
    setMensagem("");
  }

  return (
    <section id="duvidas" className="duvidas">
      <h2>Minhas dúvidas 💡</h2>

      <div className="form-duvida">
        <input
          type="text"
          placeholder="Digite sua dúvida..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") adicionarDuvida();
          }}
        />
        <button className="btn" onClick={() => adicionarDuvida()}>
          Adicionar
        </button>
      </div>

      {mensagem && <p className="aviso">{mensagem}</p>}

      {duvidas.length === 0 ? (
        <p className="vazio">Nenhuma dúvida cadastrada ainda.</p>
      ) : (
        <ul className="lista-duvidas">
          {duvidas.map((duvida) => (
            <li key={duvida.id}>{duvida.pergunta}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListaDuvidas;
