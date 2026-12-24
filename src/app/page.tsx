import { site } from "@/content/site";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-muted px-6 text-center">
      <h1 className="text-4xl font-bold text-primary sm:text-5xl">
        {site.name}
      </h1>
      <p className="text-lg text-muted-foreground">
        Physiotherapy in {site.location}
      </p>
      <p className="text-sm text-muted-foreground">Demo site: pages coming soon</p>
    </main>
  );
}
