import "./IniciarTela.css";

const IniciarTela = ({ inicioJogo }) => {
  return (
    <div className="inicio">
      <h1>Descubra a Palavra</h1>
      <p>Clique no botão abaixo para começar o jogo</p>
      <button onClick={inicioJogo}>Começar o jogo</button>
    </div>
  );
};

export default IniciarTela;