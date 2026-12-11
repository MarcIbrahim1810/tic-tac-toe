export default function GameOver({ winner, isDraw, onRestart }) {
  return (
    <div id="game-over" className={winner ? "winner-screen" : "draw-screen"}>
      {winner ? (
        <>
          <div className="celebration" aria-hidden="true">
            {Array.from({ length: 24 }, (_, index) => (
              <span key={index} style={{ "--i": index }} />
            ))}
          </div>
          <div className="trophy" aria-hidden="true">🏆</div>
          <p className="winner-label">CHAMPION</p>
          <h2>{winner.trim()}</h2>
          <p className="winner-message">YOU WON!</p>
        </>
      ) : (
        <>
          <h2>Game Over!</h2>
          <p>{isDraw ? "It's a draw!" : "Game over!"}</p>
        </>
      )}
      <p>
        <button onClick={onRestart}>Rematch!</button>
      </p>
    </div>
  );
}
