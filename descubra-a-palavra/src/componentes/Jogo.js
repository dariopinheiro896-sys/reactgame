import "./Jogo.css";
import React, { useState, useRef } from "react";

const Jogo = ({
  verificaLetra,
  PalavraEscolhida,
  CategoriaEscolhida,
  Letras,
  letrasAdivinhadas,
  letrasErradas,
  tentativas,
  pontuacao,
}) => {
  const [letra, setLetra] = useState("");
  const letraInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    verificaLetra(letra);
    setLetra("");
    letraInputRef.current.focus();
  };

  return (
    <div className="jogo">
      <p className="pontos">
        <span>Pontuação: {pontuacao}</span>
      </p>
      <h1>Adivinhe a palavra:</h1>
      <h3 className="tipo">
        Dica sobre a palavra: <span>{CategoriaEscolhida}</span>
      </h3>
      <p>Você ainda tem {tentativas} tentativa(s).</p>
      <div className="palavraContainer">
        {Letras.map((letra, i) =>
          letrasAdivinhadas.includes(letra) ? (
            <span key={i} className="letra">
              {letra}
            </span>
          ) : (
            <span key={i} className="quadroBranco"></span>
          )
        )}
      </div>
      <div className="letraContainer">
        <p>Tente adivinhar uma letra da palavra:</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="letra"
            maxLength="1"
            required
            onChange={(e) => setLetra(e.target.value)}
            value={letra}
            ref={letraInputRef}
          />
          <button>Jogar!</button>
        </form>
      </div>
      <div className="ContainerPalavrasErradas">
        <p>Letras já utilizadas:</p>
        {letrasErradas.map((letra, i) => (
          <span key={i}>{letra}, </span>
        ))}
      </div>
    </div>
  );
};

export default Jogo;