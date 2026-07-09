## Contacts

A contacts CRUD application built with:

- Next.js (App Router) + React + TypeScript
- Tailwind CSS + shadcn/ui
- Drizzle ORM + PostgreSQL (Neon Database)
- React Hook Form + Zod
- ViaCEP (address autofill by ZIP code) and the IBGE API (Brazilian states/cities)

Each contact has a name, one or more addresses, and one or more phone numbers.

### Running the project

1. Create a `.env` file based on `.env.example` and set `DATABASE_URL` to your Neon database connection string.
2. Install dependencies:
   ```
   npm install
   ```
3. Sync the schema with the database:
   ```
   npm run db:push
   ```
4. Run the development server:
   ```
   npm run dev
   ```

Other useful commands:
- `npm run db:studio`: opens Drizzle Studio to view/edit the data.
- `npm run lint`: runs ESLint.
