import { getContacts } from "@/db/queries/contacts";
import { ContactList } from "@/components/contacts/contact-list";

export default async function Home() {
  const contacts = await getContacts();

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-4xl px-6 py-8">
        <ContactList initialContacts={contacts} />
      </div>
    </main>
  );
}
