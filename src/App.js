import React, { useState } from 'react';
import './App.css';

function App() {
  const [numbers, setNumbers] = useState({ a: '', b: '', c: '' });
  const [result, setResult] = useState('');
  const [comparisons, setComparisons] = useState([]);

  const findGreatest = () => {
    const { a, b, c } = numbers;
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    const numC = parseFloat(c);

    if (isNaN(numA) || isNaN(numB) || isNaN(numC)) {
      setResult('Please enter all three numbers');
      setComparisons([]);
      return;
    }

    const comps = [
      `Compare A (${numA}) and B (${numB}): ${numA > numB ? 'A > B' : 'B ≥ A'}`,
      `Compare A (${numA}) and C (${numC}): ${numA > numC ? 'A > C' : 'C ≥ A'}`,
      `Compare B (${numB}) and C (${numC}): ${numB > numC ? 'B > C' : 'C ≥ B'}`
    ];
    
    setComparisons(comps);

    if (numA >= numB && numA >= numC) {
      setResult(`The greatest number is A = ${numA}`);
    } else if (numB >= numA && numB >= numC) {
      setResult(`The greatest number is B = ${numB}`);
    } else {
      setResult(`The greatest number is C = ${numC}`);
    }
  };

  const handleChange = (e) => {
    setNumbers({
      ...numbers,
      [e.target.name]: e.target.value
    });
  };

  const resetAll = () => {
    setNumbers({ a: '', b: '', c: '' });
    setResult('');
    setComparisons([]);
  };

  return (
    <div
        className="App"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/program-bg.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
      <div className="container">
        <h1>Greatest of Three Numbers</h1>
        <p>Enter three numbers to find the largest one</p>
        
        <div className="input-section">
          {['a', 'b', 'c'].map((letter) => (
            <div key={letter} className="input-group">
              <label>Number {letter.toUpperCase()}:</label>
              <input
                type="number"
                name={letter}
                value={numbers[letter]}
                onChange={handleChange}
                placeholder={`Enter ${letter.toUpperCase()}`}
              />
            </div>
          ))}
        </div>

        <div className="button-group">
          <button onClick={findGreatest} className="find-btn">Find Greatest</button>
          <button onClick={resetAll} className="reset-btn">Reset</button>
        </div>

        {result && (
          <div className="result-section">
            <h2>{result}</h2>
            <div className="visual-comparison">
              {Object.entries(numbers).map(([key, value]) => (
                <div key={key} className="number-visual">
                  <div className="letter">{key.toUpperCase()}</div>
                  <div className="value">{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {comparisons.length > 0 && (
          <div className="comparison-section">
            <h3>Comparison Steps:</h3>
            <ul>
              {comparisons.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;