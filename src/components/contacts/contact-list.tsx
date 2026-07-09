"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactSearch } from "@/components/contacts/contact-search";
import { ContactItem } from "@/components/contacts/contact-item";
import { ContactFormModal } from "@/components/contacts/contact-form-modal";
import type { Contact } from "@/lib/types";

const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

interface ContactListProps {
  initialContacts: Contact[];
}

export function ContactList({ initialContacts }: ContactListProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [formState, setFormState] = useState<{
    open: boolean;
    contact: Contact | null;
  }>({ open: false, contact: null });

  function refresh() {
    router.refresh();
  }

  const filteredContacts = useMemo(() => {
    if (!query) return initialContacts;
    return initialContacts.filter((contact) =>
      contact.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [initialContacts, query]);

  function renderGroup(letter: string) {
    let group = filteredContacts.filter((contact) => {
      const firstLetter = contact.name[0]?.toLowerCase() ?? "";
      if (letter === "#") return !alphabet.includes(firstLetter);
      return firstLetter === letter;
    });
    group = [...group].sort((a, b) => a.name.localeCompare(b.name, "en"));
    if (group.length === 0) return null;

    return (
      <div key={letter} className="mb-6">
        <p className="mb-2 px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {letter}
        </p>
        <ul className="divide-y rounded-lg border bg-background">
          {group.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              onEdit={() => setFormState({ open: true, contact })}
              onDeleted={refresh}
            />
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <ContactSearch onSearch={setQuery} />
        <Button
          onClick={() => setFormState({ open: true, contact: null })}
          className="gap-1.5"
        >
          <Plus className="size-4" /> New contact
        </Button>
      </div>

      {filteredContacts.length === 0 && (
        <p className="py-16 text-center text-muted-foreground">
          No contacts found
        </p>
      )}

      {filteredContacts.length > 0 && (
        <div>
          {renderGroup("#")}
          {alphabet.map((letter) => renderGroup(letter))}
        </div>
      )}

      <ContactFormModal
        open={formState.open}
        contact={formState.contact}
        onOpenChange={(open) => setFormState((state) => ({ ...state, open }))}
        onSaved={refresh}
      />
    </div>
  );
}
