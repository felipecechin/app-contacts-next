import { Users } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-4xl items-center gap-2 px-6 py-4">
        <Users className="size-5" />
        <span className="text-lg font-semibold tracking-tight">Contacts</span>
      </div>
    </header>
  );
}
