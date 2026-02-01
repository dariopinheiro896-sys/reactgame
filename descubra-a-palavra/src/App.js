import './App.css';
import { useState } from 'react';
import { wordsList } from './data/words';
import IniciarTela from './componentes/IniciarTela';
import Jogo from './componentes/Jogo';
import JogoFim from './componentes/JogoFim';

const estagios = [
  { id: 1, name: "inicio" },
  { id: 2, name: "jogo" },
  { id: 3, name: "fim" },
];

function App() {
  const [EstagioJogo, setEstagioJogo] = useState(estagios[0].name);
  const [words] = useState(wordsList);
  
  // Estados do jogo
  const [PalavraEscolhida, setPalavraEscolhida] = useState("");
  const [CategoriaEscolhida, setCategoriaEscolhida] = useState("");
  const [Letras, setLetras] = useState([]);
  const [letrasAdivinhadas, setLetrasAdivinhadas] = useState([]);
  const [letrasErradas, setLetrasErradas] = useState([]);
  const [tentativas, setTentativas] = useState(3);
  const [pontuacao, setPontuacao] = useState(0);

  const PegarPalavraeCategoria = () => {
    const categorias = Object.keys(words);
    const categoria = categorias[Math.floor(Math.random() * categorias.length)];
    
    const word = words[categoria][Math.floor(Math.random() * words[categoria].length)];
    
    return { word, categoria };
  };

  const inicioJogo = () => {
    const { word, categoria } = PegarPalavraeCategoria();
    
    let PalavraLetras = word.split("");
    PalavraLetras = PalavraLetras.map((l) => l.toLowerCase());
    
    setPalavraEscolhida(word);
    setCategoriaEscolhida(categoria);
    setLetras(PalavraLetras);
    
    setLetrasAdivinhadas([]);
    setLetrasErradas([]);
    setTentativas(3);
    
    setEstagioJogo(estagios[1].name);
  };

  const verificaLetra = (letra) => {
    const letraNormalizada = letra.toLowerCase();
    
    if (letrasAdivinhadas.includes(letraNormalizada) || letrasErradas.includes(letraNormalizada)) {
      return;
    }
    
    if (Letras.includes(letraNormalizada)) {
      setLetrasAdivinhadas([...letrasAdivinhadas, letraNormalizada]);
      // Atualizar pontuação? (opcional)
      // setPontuacao(pontuacao + 10);
    } else {
      setLetrasErradas([...letrasErradas, letraNormalizada]);
      setTentativas(tentativas - 1);
    }
    
    // Verificar se o jogo terminou
    if (tentativas <= 1) {
      setEstagioJogo(estagios[2].name);
    }
  };

  const reinicia = () => {
    setEstagioJogo(estagios[0].name);
    setPontuacao(0);
  };

  return (
    <div className="App">
      {EstagioJogo === "inicio" && <IniciarTela inicioJogo={inicioJogo} />}
      {EstagioJogo === "jogo" && (
        <Jogo
          verificaLetra={verificaLetra}
          PalavraEscolhida={PalavraEscolhida}
          CategoriaEscolhida={CategoriaEscolhida}
          Letras={Letras}
          letrasAdivinhadas={letrasAdivinhadas}
          letrasErradas={letrasErradas}
          tentativas={tentativas}
          pontuacao={pontuacao}
        />
      )}
      {EstagioJogo === "fim" && <JogoFim reinicia={reinicia} pontuacao={pontuacao} />}
    </div>
  );
}

export default App;