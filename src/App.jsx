import { useState } from 'react';
import './App.css';

function App() {
  const [tela, setTela] = useState('inicio'); // controla qual tela exibir
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);

  const multiplicar = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    if (!isNaN(n1) && !isNaN(n2)) {
      setResultado(n1 * n2);
    } else {
      setResultado('Digite números válidos!');
    }
  };

  return (
    <div className="container">
      {tela === 'inicio' && (
        <>
          <div className="nome">Jennifer Berto de Oliveira Nascimento</div>
          <h1>Informatica B</h1>
          <button className="btn" onClick={() => setTela('mensagem')}>
            Ir para Mensagem
          </button>
        </>
      )}

      {tela === 'mensagem' && (
        <>
          <h1>Multiplicador de Números</h1>
          <input
            type="number"
            placeholder="Número 1"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
          <input
            type="number"
            placeholder="Número 2"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
          <button className="btn" onClick={multiplicar}>
            Multiplicar
          </button>
          <p className="resultado">{resultado !== null && `Resultado: ${resultado}`}</p>
          <button className="btn" onClick={() => setTela('inicio')}>
            Voltar
          </button>
        </>
      )}
    </div>
  );
}

export default App;
