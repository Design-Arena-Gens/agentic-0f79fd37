'use client';

import { useState, useEffect, useRef } from 'react';

export default function MouseCatchGame() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const moveMouse = () => {
    const maxX = 90;
    const maxY = 85;
    const newX = Math.random() * maxX + 5;
    const newY = Math.random() * maxY + 5;
    setMousePosition({ x: newX, y: newY });
  };

  const startGame = () => {
    setGameStarted(true);
    setGameOver(false);
    setScore(0);
    setTimeLeft(30);
    setSpeed(1000);
    moveMouse();

    intervalRef.current = setInterval(() => {
      moveMouse();
    }, 1000);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const endGame = () => {
    setGameOver(true);
    setGameStarted(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleMouseClick = () => {
    if (!gameStarted || gameOver) return;

    const newScore = score + 1;
    setScore(newScore);

    // Increase difficulty
    if (newScore % 5 === 0 && speed > 300) {
      const newSpeed = speed - 100;
      setSpeed(newSpeed);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(moveMouse, newSpeed);
      }
    }

    moveMouse();
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div style={{
        position: 'absolute',
        top: '20px',
        display: 'flex',
        gap: '40px',
        color: 'white',
        fontSize: '24px',
        fontWeight: 'bold',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        zIndex: 10
      }}>
        <div>Score: {score}</div>
        <div>Time: {timeLeft}s</div>
      </div>

      {!gameStarted && !gameOver && (
        <div style={{
          textAlign: 'center',
          background: 'white',
          padding: '40px',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
        }}>
          <h1 style={{ margin: '0 0 20px 0', color: '#667eea', fontSize: '48px' }}>🐭 Catch the Mouse!</h1>
          <p style={{ margin: '0 0 30px 0', color: '#666', fontSize: '18px' }}>
            Click the fast-moving mouse as many times as you can in 30 seconds!
          </p>
          <button
            onClick={startGame}
            style={{
              padding: '15px 40px',
              fontSize: '24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Start Game
          </button>
        </div>
      )}

      {gameOver && (
        <div style={{
          textAlign: 'center',
          background: 'white',
          padding: '40px',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
        }}>
          <h1 style={{ margin: '0 0 20px 0', color: '#667eea', fontSize: '48px' }}>
            {score >= 30 ? '🏆 Amazing!' : score >= 20 ? '🎉 Great Job!' : score >= 10 ? '👍 Nice!' : '💪 Try Again!'}
          </h1>
          <p style={{ margin: '0 0 10px 0', color: '#333', fontSize: '32px', fontWeight: 'bold' }}>
            Final Score: {score}
          </p>
          <p style={{ margin: '0 0 30px 0', color: '#666', fontSize: '18px' }}>
            {score >= 30 ? 'You have lightning reflexes!' :
             score >= 20 ? 'Impressive mouse-catching skills!' :
             score >= 10 ? 'Not bad at all!' :
             'The mouse was too fast this time!'}
          </p>
          <button
            onClick={startGame}
            style={{
              padding: '15px 40px',
              fontSize: '24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Play Again
          </button>
        </div>
      )}

      {gameStarted && !gameOver && (
        <div
          onClick={handleMouseClick}
          style={{
            position: 'absolute',
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            fontSize: '40px',
            cursor: 'pointer',
            transition: 'all 0.3s ease-out',
            userSelect: 'none',
            animation: 'bounce 0.5s infinite',
            zIndex: 5
          }}
        >
          🐭
        </div>
      )}

      <style jsx>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-5px) rotate(5deg); }
        }
      `}</style>
    </div>
  );
}
