import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AGE_GROUPS } from "@/lib/skolverket/constants";
import { NovellgeneratorClient } from "./novellgenerator-client";

const NIVAER = new Set<string>(["mellanstadiet", "hogstadiet", "gymnasiet"]);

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
    title: `Novellgenerator – ${group.label}`,
    description: "Slumpa fram miljö, huvudperson, problem och vändpunkt och skriv en egen novell.",
  };
}

export default async function NovellgeneratorPage({ params }: Props) {
  const { arskurs } = await params;
  if (!NIVAER.has(arskurs)) notFound();
  const group = AGE_GROUPS.find((g) => g.slug === arskurs)!;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <nav className="mb-6 text-sm text-neutral-500 dark:text-neutral-400 print:hidden">
        <Link href={`/${arskurs}`} className="hover:underline">{group.label}</Link>
        <span className="mx-2">/</span>
        <Link href={`/${arskurs}/skrivverkstad`} className="hover:underline">Skrivverkstad</Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900 dark:text-white">Novellgenerator</span>
      </nav>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">Novellgenerator</h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Slumpa fram byggstenarna till en novell. Ju högre nivå, desto fler krav att skriva efter.
        </p>
      </div>
      <NovellgeneratorClient arskurs={arskurs} />
    </div>
  );
}
