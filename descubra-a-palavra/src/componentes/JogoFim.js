import "./JogoFim.css";

const JogoFim = ({ reinicia, pontuacao }) => {
  return (
    <div className="fim">
      <h1>Fim de Jogo</h1>
      <h2>A sua pontuação foi: <span>{pontuacao}</span></h2>
      <button onClick={reinicia}>Resetar jogo</button>
    </div>
  );
};

export default JogoFim;