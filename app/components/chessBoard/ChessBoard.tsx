export default function ChessBoard() {
  const getColor = (i: number, j: number) => {
    let color = (i + j) % 2 == 0 ? " bg-zinc-400" : " bg-zinc-700";
    return color;
  };

  // [8, 7, 6...]
  const rows = Array(8)
    .fill(null)
    .map((x, i) => 8 - i);

  // [a, b, c...]
  const cols = Array(8)
    .fill(null)
    .map((x, i) => String.fromCharCode(97 + i));

  const Board = () => {
    return (
      <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
        {rows.map((row, i) =>
          cols.map((col, j) => {
            const xmark = i === 7 ? col : "";
            const ymark = j === 0 ? row : "";

            return (
              <div
                key={`${row}-${col}`}
                className={`${getColor(i, j)}`}
              >
                {xmark}
                {ymark}
              </div>
            );
          })
        )}
      </div>
    );
  };

  return (
    <div className="h-full">
      <Board />
    </div>
  );
}
