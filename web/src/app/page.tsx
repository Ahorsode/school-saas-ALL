import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">School SaaS</h1>
        <p className="text-muted-foreground">
          School management for Ghanaian basic and JHS schools. This is a
          placeholder page; sign-in and school screens arrive in later phases.
        </p>
      </div>
      <div>
        <Button disabled>Sign in (coming soon)</Button>
      </div>
    </main>
  );
}
