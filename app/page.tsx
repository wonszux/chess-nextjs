import { Button } from "@/app/components/ui/button";
import ChessBoard from "@/app/components/chessBoard/ChessBoard";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <ChessBoard />
    </div>
  );
}
