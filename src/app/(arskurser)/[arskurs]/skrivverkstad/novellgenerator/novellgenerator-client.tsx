"use client";

import { useState } from "react";
import Link from "next/link";
import { Dices, Lock, Unlock, RefreshCw, Copy, Check, Printer, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CHECKLISTA, KATEGORIER, NIVAER, synligPa, type Niva } from "@/lib/skrivverkstad/novellgenerator";

type Val = Record<string, number>;

function slumpaIndex(langd: number, utom?: number) {
  if (langd <= 1) return 0;
  let i = Math.floor(Math.random() * langd);
  while (i === utom) i = Math.floor(Math.random() * langd);
  return i;
}

export function NovellgeneratorClient({ arskurs }: { arskurs: string }) {
  const [niva, setNiva] = useState<Niva>("grund");
  const [val, setVal] = useState<Val | null>(null);
  const [last, setLast] = useState<Record<string, boolean>>({});
  const [kopierad, setKopierad] = useState(false);
  const [bockar, setBockar] = useState<Record<string, boolean>>({});

  const synliga = KATEGORIER.filter((k) => synligPa(k, niva));
  const nivaInfo = NIVAER.find((n) => n.id === niva)!;
  const checklista = NIVAER.slice(0, NIVAER.findIndex((n) => n.id === niva) + 1).flatMap((n) => CHECKLISTA[n.id]);

  function slumpaAlla() {
    setVal((prev) => {
      const nytt: Val = {};
      for (const k of KATEGORIER) {
        nytt[k.id] = prev && last[k.id] ? prev[k.id] : slumpaIndex(k.alternativ.length, prev?.[k.id]);
      }
      return nytt;
    });
    setKopierad(false);
    setBockar({});
  }

  function slumpaEn(id: string) {
    const k = KATEGORIER.find((x) => x.id === id)!;
    setVal((prev) => (prev ? { ...prev, [id]: slumpaIndex(k.alternativ.length, prev[id]) } : prev));
    setKopierad(false);
  }

  function somText() {
    if (!val) return "";
    const rader = synliga.map((k) => `${k.namn}: ${k.alternativ[val[k.id]]}`);
    return `Skrivimpuls (${nivaInfo.namn}, ${nivaInfo.ord})\n${rader.join("\n")}`;
  }

  async function kopiera() {
    try {
      await navigator.clipboard.writeText(somText());
      setKopierad(true);
    } catch {
      setKopierad(false);
    }
  }

  return (
    <div>
      {/* Nivåval */}
      <div className="mb-6 grid gap-2 sm:grid-cols-3">
        {NIVAER.map((n) => (
          <button
            key={n.id}
            onClick={() => setNiva(n.id)}
            className={cn(
              "rounded-lg border p-3 text-left transition-colors",
              niva === n.id
                ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900"
                : "border-neutral-200 hover:bg-neutral-50 dark:border-neutral-700 dark:hover:bg-neutral-900",
            )}
          >
            <p className="font-semibold">{n.namn}</p>
            <p className={cn("text-xs", niva === n.id ? "opacity-80" : "text-neutral-500")}>{n.beskrivning}</p>
          </button>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap gap-2 print:hidden">
        <Button size="lg" onClick={slumpaAlla}>
          <Dices className="h-5 w-5" /> {val ? "Slumpa igen" : "Slumpa fram en novell"}
        </Button>
        {val && (
          <>
            <Button variant="outline" size="lg" onClick={kopiera}>
              {kopierad ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {kopierad ? "Kopierad" : "Kopiera"}
            </Button>
            <Button variant="outline" size="lg" onClick={() => window.print()}>
              <Printer className="h-4 w-4" /> Skriv ut
            </Button>
          </>
        )}
      </div>

      {!val ? (
        <div className="rounded-xl border border-dashed border-neutral-300 p-8 text-center text-neutral-500 dark:border-neutral-700">
          <Dices className="mx-auto mb-2 h-10 w-10 opacity-60" />
          Välj nivå och tryck på <strong>Slumpa fram en novell</strong>. Lås de delar du gillar och slumpa om resten.
        </div>
      ) : (
        <>
          <p className="mb-3 text-sm text-neutral-600 dark:text-neutral-400">
            Längd: <strong>{nivaInfo.ord}</strong>. Klicka på hänglåset för att behålla en del när du slumpar igen.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {synliga.map((k) => (
              <div
                key={k.id}
                className={cn(
                  "rounded-xl border p-4 transition-colors",
                  last[k.id] ? "border-amber-400 bg-amber-50 dark:bg-amber-950/30" : "border-neutral-200 dark:border-neutral-800",
                )}
              >
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{k.namn}</p>
                  <div className="flex gap-1 print:hidden">
                    <button
                      aria-label={last[k.id] ? `Lås upp ${k.namn}` : `Lås ${k.namn}`}
                      onClick={() => setLast((p) => ({ ...p, [k.id]: !p[k.id] }))}
                      className="rounded p-1 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    >
                      {last[k.id] ? <Lock className="h-4 w-4 text-amber-600" /> : <Unlock className="h-4 w-4" />}
                    </button>
                    <button
                      aria-label={`Slumpa ny ${k.namn.toLowerCase()}`}
                      disabled={last[k.id]}
                      onClick={() => slumpaEn(k.id)}
                      className="rounded p-1 text-neutral-500 hover:bg-neutral-100 disabled:opacity-30 dark:hover:bg-neutral-800"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-lg font-medium text-neutral-900 first-letter:uppercase dark:text-white">{k.alternativ[val[k.id]]}</p>
                <p className="mt-2 text-xs text-neutral-500">{k.hjalp}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-neutral-900 dark:text-white">
              <ListChecks className="h-5 w-5" /> Checklista när du är klar
            </h2>
            <ul className="space-y-2">
              {checklista.map((rad) => (
                <li key={rad}>
                  <label className="flex cursor-pointer items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                    <input
                      type="checkbox"
                      checked={!!bockar[rad]}
                      onChange={() => setBockar((p) => ({ ...p, [rad]: !p[rad] }))}
                      className="mt-0.5 h-4 w-4 accent-neutral-900"
                    />
                    {rad}
                  </label>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400 print:hidden">
              Behöver du hjälp med strukturen? Läs om{" "}
              <Link href={`/${arskurs}/skrivverkstad/berattande-text`} className="font-medium underline underline-offset-2">
                berättande text
              </Link>{" "}
              eller träna{" "}
              <Link href={`/${arskurs}/skrivverkstad/gestaltning`} className="font-medium underline underline-offset-2">
                gestaltning
              </Link>
              .
            </p>
          </div>
        </>
      )}
    </div>
  );
}
