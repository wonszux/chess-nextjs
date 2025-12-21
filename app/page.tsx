import ChessBoard from "@/app/components/chessBoard/ChessBoard";

export default function Home() {
  return (
    <div className="flex justify-center h-auto">
      <div className="aspect-square w-full max-w-[70vmin] min-w-[425px]">
        <ChessBoard />
      </div>
    </div>
  );
}
