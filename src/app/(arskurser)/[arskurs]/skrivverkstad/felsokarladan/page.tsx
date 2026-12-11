import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AGE_GROUPS } from "@/lib/skolverket/constants";
import type { AgeGroup } from "@/lib/supabase/types";
import { FELSOK_NIVAER, hamtaFelsokTexter } from "@/lib/skrivverkstad/felsokarladan";
import { FelsokarladanClient } from "./felsokarladan-client";

interface Props {
  params: Promise<{ arskurs: string }>;
}

export async function generateStaticParams() {
  return AGE_GROUPS.filter((g) => FELSOK_NIVAER.has(g.slug)).map((g) => ({ arskurs: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { arskurs } = await params;
  const group = AGE_GROUPS.find((g) => g.slug === arskurs);
  if (!group || !FELSOK_NIVAER.has(arskurs)) return {};
  return {
    title: `Felsökarlådan – ${group.label}`,
    description: "Hitta och rätta inplanterade fel: särskrivning, de och dem, kommatering och mer.",
  };
}

export default async function FelsokarladanPage({ params }: Props) {
  const { arskurs } = await params;
  if (!FELSOK_NIVAER.has(arskurs)) notFound();
  const group = AGE_GROUPS.find((g) => g.slug === arskurs)!;
  const texter = hamtaFelsokTexter(arskurs as AgeGroup);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <nav className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">
        <Link href={`/${arskurs}`} className="hover:underline">{group.label}</Link>
        <span className="mx-2">/</span>
        <Link href={`/${arskurs}/skrivverkstad`} className="hover:underline">Skrivverkstad</Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900 dark:text-white">Felsökarlådan</span>
      </nav>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">Felsökarlådan</h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          I varje text gömmer sig ett antal fel. Hitta dem, rätta dem och se hur snabbt du klarar det.
        </p>
      </div>
      <FelsokarladanClient texter={texter} stadie={arskurs as AgeGroup} />
    </div>
  );
}
