import React, { useEffect, useState } from 'react';

const App = () => {
    const [score , setScore] = useState(0)
    const [timeLeft , setTimeLeft] = useState(60)
    const [frogPosition , setFrogPosition] = useState({top: 50 , left:50})
    const [gameOver , setGameOver] = useState(false)

    

      useEffect(() => {
    if (!gameOver) {
      const moveFrog = setInterval(() => {
        const randomTop = Math.random() * 80;
        const randomLeft = Math.random() * 80;
        setFrogPosition({ top: randomTop, left: randomLeft });
      }, 2000);
      return () => clearInterval(moveFrog);
    }
  }, [gameOver]);


  useEffect(() => {
      if (timeLeft > 0 && !gameOver) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      } else if (timeLeft === 0) {
        setGameOver(true);
      }
    }, [timeLeft, gameOver]);

    const handleFrog =() =>{
      if(!gameOver) setScore(score +1)
    }

     const restartGame = () => {
    setScore(0);
    setTimeLeft(60);
    setGameOver(false);
    setFrogPosition({ top: 50, left: 50 });
  };

 

  return (
    
    
    <div className="game">
      <h1>Qurbaqa o‘yini 🐸</h1>
      <div className="info">
        <p className='score'>Ball: {score}</p>
        <p className='time'>Vaqt: {timeLeft}s</p>
      </div>

      {!gameOver && (
        <div
          className="frog"
          style={{
            top: `${frogPosition.top}%`,
            left: `${frogPosition.left}%`,
          }}
          onClick={handleFrog}
          >
          🐸
        </div>
      )}

      {gameOver && (
        <div className="modal">
          <div className="modal-content">
            <h2>O‘yin tugadi!</h2>
            <p>Sizning ballingiz: {score}</p>
            <button onClick={restartGame}>Qayta o‘ynash</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
