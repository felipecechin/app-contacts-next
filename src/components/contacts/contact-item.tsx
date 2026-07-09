"use client";

import { useState, useTransition } from "react";
import { Pencil, Trash2, UserCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteContactAction } from "@/actions/contacts";
import type { Contact } from "@/lib/types";

interface ContactItemProps {
  contact: Contact;
  onEdit: () => void;
  onDeleted: () => void;
}

export function ContactItem({ contact, onEdit, onDeleted }: ContactItemProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      try {
        await deleteContactAction(contact.id);
        toast.success("Contact deleted successfully!");
        setOpen(false);
        onDeleted();
      } catch {
        toast.error("An error occurred while deleting the contact. Please try again.");
      }
    });
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <UserCircle className="size-6 shrink-0 text-muted-foreground" />
      <p className="flex-1 truncate text-sm font-medium">{contact.name}</p>
      <Button variant="ghost" size="icon-sm" onClick={onEdit} aria-label="Edit contact">
        <Pencil className="size-4" />
      </Button>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger
          render={<Button variant="ghost" size="icon-sm" aria-label="Delete contact" />}
        >
          <Trash2 className="size-4" />
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete contact?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {contact.name}? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={isPending}>
              {isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  );
}
