function CardConceito({
  id,
  titulo,
  explicacao,
  exemplo,
  erro,
  correcao,
  revisado,
  alternarRevisao,
}) {
  return (
    <article className={`card ${revisado ? "revisado" : ""}`}>
      <div className="card-cabecalho">
        <h3>{titulo}</h3>
        {revisado && <span className="selo">✓ Revisado</span>}
      </div>

      <p>{explicacao}</p>

      <div className="exemplo">
        <strong>Exemplo prático</strong>
        <p>{exemplo}</p>
      </div>

      {erro && (
        <div className="correcao-erro">
          <p className="erro">
            <strong>Erro comum:</strong> {erro}
          </p>
          <p className="correcao">
            <strong>Como corrigir:</strong> {correcao}
          </p>
        </div>
      )}

      <button
        className={revisado ? "btn-revisado" : "btn"}
        onClick={() => alternarRevisao(id)}
        aria-pressed={revisado}
      >
        {revisado ? "Desmarcar revisão" : "Marcar como revisado"}
      </button>
    </article>
  );
}

export default CardConceito;
