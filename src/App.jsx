import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import { useState } from "react";
import Log from "./components/Log";
import GameOver from "./components/GameOver";
import { WINNING_COMBINATIONS } from "./winning-combinations";

const PLAYERS = {
  X: " Player 1 ",
  O: "Player 2",
};
const INITTIAL_GAME_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function driveActivePlayer(gameTurns) {
  let currentPlayer = "X";
  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    currentPlayer = "O";
  }
  return currentPlayer;
}

function deriveGameBoard(gameTurns) {
  const gameBoard = [...INITTIAL_GAME_BOARD.map((array) => [...array])];
  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }
  return gameBoard;
}

function deriveWinner(gameBoard) {
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol =
      gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol =
      gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol =
      gameBoard[combination[2].row][combination[2].column];

    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      return firstSquareSymbol;
    }
  }
  return null;
}

function App() {
  const [players, setPlayers] = useState(PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const activePlayer = driveActivePlayer(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns);
  const winnerSymbol = deriveWinner(gameBoard);
  const winner = winnerSymbol ? players[winnerSymbol] : null;
  const hasDraw = gameTurns.length === 9 && !winnerSymbol;

  function handleSelctSquare(rowIndex, colIndex) {
    if (winnerSymbol || hasDraw || gameBoard[rowIndex][colIndex]) {
      return;
    }

    const currentPlayer = activePlayer;
    const updatedTurns = [
      { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
      ...gameTurns,
    ];

    const updatedBoard = deriveGameBoard(updatedTurns);
    const roundWinner = deriveWinner(updatedBoard);

    setGameTurns(updatedTurns);

    if (roundWinner) {
      setScores((prevScores) => ({
        ...prevScores,
        [roundWinner]: prevScores[roundWinner] + 1,
      }));
    }
  }

  function handleRestart() {
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol, newName) {
    setPlayers((prevPlayers) => {
      return {
        ...prevPlayers,
        [symbol]: newName,
      };
    });
  }

  function handleResetScores() {
    setScores({ X: 0, O: 0 });
  }

  return (
    <main className="game-layout">
      <div id="game-container">
        <section className="scoreboard" aria-label="Match score">
          <div className="score-card score-x">
            <span className="score-symbol">X</span>
            <span className="score-player">{players.X.trim()}</span>
            <strong className="score-value">{scores.X}</strong>
            <span className="score-caption">WINS</span>
          </div>
          <div className="score-card score-o">
            <span className="score-symbol">O</span>
            <span className="score-player">{players.O.trim()}</span>
            <strong className="score-value">{scores.O}</strong>
            <span className="score-caption">WINS</span>
          </div>
        </section>
        <button className="reset-scores" onClick={handleResetScores}>
          Reset scores
        </button>
        <ol id="players" className="highlight-player">
          <Player
            initialName={PLAYERS.X}
            symbol="X"
            isActive={activePlayer === "X"}
            onChangeName={handlePlayerNameChange}
          />
          <Player
            initialName={PLAYERS.O}
            symbol="O"
            isActive={activePlayer === "O"}
            onChangeName={handlePlayerNameChange}
          />
        </ol>
        {(winnerSymbol || hasDraw) && (
          <GameOver winner={winner} isDraw={hasDraw} onRestart={handleRestart} />
        )}
        <GameBoard onSelectSquare={handleSelctSquare} board={gameBoard} />
      </div>
      <Log turns={gameTurns} />
    </main>
  );
}

export default App;
