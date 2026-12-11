import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AGE_GROUPS } from "@/lib/skolverket/constants";
import { NovellanalysClient } from "./novellanalys-client";

const NIVAER = new Set<string>(["hogstadiet", "gymnasiet"]);

interface Props {
  params: Promise<{ arskurs: string }>;
}

export async function generateStaticParams() {
  return AGE_GROUPS.filter((g) => NIVAER.has(g.slug)).map((g) => ({ arskurs: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { arskurs } = await params;
  const group = AGE_GROUPS.find((g) => g.slug === arskurs);
  if (!group || !NIVAER.has(arskurs)) return {};
  return {
    title: `Novellanalys steg för steg – ${group.label}`,
    description: "Analysera en novell steg för steg: vändpunkt, miljö, gestaltning, berättare, symboler och tema.",
  };
}

export default async function NovellanalysPage({ params }: Props) {
  const { arskurs } = await params;
  if (!NIVAER.has(arskurs)) notFound();
  const group = AGE_GROUPS.find((g) => g.slug === arskurs)!;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <nav className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">
        <Link href={`/${arskurs}`} className="hover:underline">{group.label}</Link>
        <span className="mx-2">/</span>
        <Link href={`/${arskurs}/litteraturbegrepp`} className="hover:underline">Litteraturbegrepp</Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900 dark:text-white">Novellanalys</span>
      </nav>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">Novellanalys steg för steg</h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Läs novellen och gå igenom den ett steg i taget. Efter varje fråga markeras de meningar i texten som visar svaret. Dina egna svar samlas till en analys på slutet.
        </p>
        <p className="mt-2 text-sm text-neutral-500">
          När du är klar kan du skriva en egen novell med{" "}
          <Link href={`/${arskurs}/skrivverkstad/novellgenerator`} className="font-medium underline underline-offset-2">novellgeneratorn</Link>.
        </p>
      </div>
      <NovellanalysClient />
    </div>
  );
}
