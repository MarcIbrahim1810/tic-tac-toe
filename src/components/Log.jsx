export default function Log({ turns }) {
  return (
    <ol id="log">
      {turns.length === 0 && <li className="empty-log">No moves yet</li>}
      {turns.map((turn, index) => (
        <li key={`${turn.square.row}-${turn.square.col}`}>
          <span className="log-move-number">{turns.length - index}</span>
          <strong>{turn.player}</strong>
          <span>played</span>
          <span className="log-position">
            R{turn.square.row + 1} · C{turn.square.col + 1}
          </span>
        </li>
      ))}
    </ol>
  );
}
