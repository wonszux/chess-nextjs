import { Input } from "@/components/ui/input";

export function SearchBar() {
  return (
    <Input
      type="email"
      placeholder="Email"
      className="max-w-100 min-h-15 m-3 rounded-3xl border-1"
    />
  );
}
