"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Timer, CheckCircle2, XCircle, RotateCcw, ArrowRight, ArrowLeft, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AgeGroup } from "@/lib/supabase/types";
import { hamtaFeltyp, ovningsHref } from "@/lib/aterkoppling/feltyper";
import { arRattRattning, felIText, tolkaText, type FelsokText, type Token } from "@/lib/skrivverkstad/felsokarladan";

type Steg = "hitta" | "ratta" | "resultat";

function formatTid(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

export function FelsokarladanClient({ texter, stadie }: { texter: FelsokText[]; stadie: AgeGroup }) {
  const [index, setIndex] = useState<number | null>(null);

  if (index === null) {
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        {texter.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setIndex(i)}
            className="rounded-xl border border-neutral-200 p-4 text-left transition-all hover:border-neutral-400 hover:shadow-md dark:border-neutral-800 dark:hover:border-neutral-600"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{t.typ}</p>
            <p className="mt-1 font-semibold text-neutral-900 dark:text-white">{t.titel}</p>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{felIText(t.text).length} fel gömmer sig</p>
          </button>
        ))}
      </div>
    );
  }

  return (
    <Uppdrag
      key={texter[index].id}
      text={texter[index]}
      stadie={stadie}
      onTillbaka={() => setIndex(null)}
      onNasta={index < texter.length - 1 ? () => setIndex(index + 1) : undefined}
    />
  );
}

function Uppdrag({
  text,
  stadie,
  onTillbaka,
  onNasta,
}: {
  text: FelsokText;
  stadie: AgeGroup;
  onTillbaka: () => void;
  onNasta?: () => void;
}) {
  const segment = useMemo(() => tolkaText(text.text), [text]);
  const tokens = useMemo(() => segment.flatMap((s) => (s.slag === "token" ? [s.token] : [])), [segment]);
  const fel = useMemo(() => tokens.filter((t) => t.ratt !== undefined), [tokens]);

  const [steg, setSteg] = useState<Steg>("hitta");
  const [markerade, setMarkerade] = useState<Set<number>>(new Set());
  const [rattningar, setRattningar] = useState<Record<number, string>>({});
  const [sekunder, setSekunder] = useState(0);

  useEffect(() => {
    if (steg === "resultat") return;
    const id = setInterval(() => setSekunder((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [steg]);

  function vaxla(nr: number) {
    if (steg !== "hitta") return;
    setMarkerade((prev) => {
      const ny = new Set(prev);
      if (ny.has(nr)) ny.delete(nr);
      else ny.add(nr);
      return ny;
    });
  }

  function borjaOm() {
    setSteg("hitta");
    setMarkerade(new Set());
    setRattningar({});
    setSekunder(0);
  }

  const markeradeTokens = tokens.filter((t) => markerade.has(t.nr));
  const hittade = markeradeTokens.filter((t) => t.ratt !== undefined);
  const felklick = markeradeTokens.filter((t) => t.ratt === undefined);
  const rattRattade = hittade.filter((t) => arRattRattning(rattningar[t.nr] ?? "", t.ratt!));
  const missade = fel.filter((t) => !markerade.has(t.nr));
  const poang = Math.max(0, hittade.length + rattRattade.length - felklick.length);
  const maxPoang = fel.length * 2;

  function klassFor(t: Token) {
    const arMarkerad = markerade.has(t.nr);
    if (steg !== "resultat") {
      return arMarkerad
        ? "bg-amber-200 text-neutral-900 dark:bg-amber-500/50 dark:text-white"
        : steg === "hitta" && "hover:bg-neutral-100 dark:hover:bg-neutral-800";
    }
    if (t.ratt !== undefined) {
      return arMarkerad
        ? "bg-emerald-100 text-emerald-900 underline decoration-emerald-500 decoration-2 dark:bg-emerald-900/50 dark:text-emerald-100"
        : "bg-red-100 text-red-900 underline decoration-red-500 decoration-wavy decoration-2 dark:bg-red-900/50 dark:text-red-100";
    }
    return arMarkerad && "bg-neutral-200 line-through decoration-neutral-500 dark:bg-neutral-700";
  }

  // Feltyper som förekom i texten, för tips efteråt
  const feltyperIText = [...new Set(fel.map((f) => f.feltyp!))].map((id) => hamtaFeltyp(id)!).filter(Boolean);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" size="sm" onClick={onTillbaka}>
          <ArrowLeft className="h-4 w-4" /> Alla texter
        </Button>
        <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
          <span className="flex items-center gap-1.5"><Timer className="h-4 w-4" /> {formatTid(sekunder)}</span>
          {steg === "hitta" && (
            <span className="flex items-center gap-1.5"><Search className="h-4 w-4" /> {markerade.size} markerade · {fel.length} fel finns</span>
          )}
        </div>
      </div>

      <div className="mb-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{text.typ}</p>
        <h2 className="text-xl font-bold text-neutral-900 dark:text-white">{text.titel}</h2>
      </div>

      {steg === "hitta" && (
        <p className="mb-3 rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
          <strong>Steg 1:</strong> Tryck på varje ord som är fel. Saknas ett komma? Tryck på ordet före. Tryck igen för att ångra.
        </p>
      )}

      <article className="mb-5 rounded-xl bg-white p-5 text-lg leading-loose shadow-sm ring-1 ring-neutral-200 dark:bg-neutral-950 dark:ring-neutral-800">
        <p>
          {segment.map((s, i) => {
            if (s.slag === "stycke") return <span key={i} className="block h-4" />;
            if (s.slag === "mellanrum") return <span key={i}> </span>;
            const t = s.token;
            return (
              <button
                key={i}
                type="button"
                onClick={() => vaxla(t.nr)}
                disabled={steg !== "hitta"}
                title={steg === "resultat" && t.ratt !== undefined ? `Rätt: ${t.ratt}` : undefined}
                className={cn("rounded px-0.5 text-neutral-900 transition-colors disabled:cursor-default dark:text-neutral-100", klassFor(t))}
              >
                {t.ord}
              </button>
            );
          })}
        </p>
      </article>

      {steg === "hitta" && (
        <Button size="lg" disabled={markerade.size === 0} onClick={() => setSteg("ratta")}>
          Klar – nu rättar jag <ArrowRight className="h-4 w-4" />
        </Button>
      )}

      {steg === "ratta" && (
        <div className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
          <p className="mb-4 text-sm text-neutral-700 dark:text-neutral-300">
            <strong>Steg 2:</strong> Skriv hur orden ska vara. Saknas ett komma skriver du ordet med kommat efter, till exempel <em>trött,</em>
          </p>
          <div className="space-y-3">
            {markeradeTokens.map((t) => (
              <label key={t.nr} className="grid items-center gap-2 sm:grid-cols-[10rem_1fr]">
                <span className="font-medium text-neutral-900 line-through decoration-amber-500 dark:text-white">{t.ord}</span>
                <input
                  type="text"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  value={rattningar[t.nr] ?? ""}
                  onChange={(e) => setRattningar((p) => ({ ...p, [t.nr]: e.target.value }))}
                  placeholder="Skriv rätt form"
                  className="h-10 rounded-lg border border-neutral-300 bg-transparent px-3 text-base outline-none focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-white"
                />
              </label>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setSteg("hitta")}>
              <ArrowLeft className="h-4 w-4" /> Leta mer
            </Button>
            <Button onClick={() => setSteg("resultat")}>Kontrollera</Button>
          </div>
        </div>
      )}

      {steg === "resultat" && (
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-4">
            <Ruta etikett="Poäng" varde={`${poang} / ${maxPoang}`} />
            <Ruta etikett="Hittade fel" varde={`${hittade.length} / ${fel.length}`} />
            <Ruta etikett="Rätt rättade" varde={`${rattRattade.length}`} />
            <Ruta etikett="Tid" varde={formatTid(sekunder)} />
          </div>
          <p className="text-xs text-neutral-500">
            Ett poäng för varje hittat fel och ett för varje rätt rättning. Ett poäng dras för varje ord som var rätt från början.
          </p>

          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800">
            {fel.map((t) => {
              const ft = hamtaFeltyp(t.feltyp)!;
              const hittat = markerade.has(t.nr);
              const rattat = hittat && arRattRattning(rattningar[t.nr] ?? "", t.ratt!);
              return (
                <div key={t.nr} className="flex items-start gap-3 border-b border-neutral-200 p-3 last:border-0 dark:border-neutral-800">
                  {rattat ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : hittat ? (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                  )}
                  <div className="text-sm">
                    <p className="text-neutral-900 dark:text-white">
                      <span className="line-through decoration-red-400">{t.ord}</span> → <strong>{t.ratt}</strong>
                      <span className="ml-2 rounded bg-neutral-100 px-1.5 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">{ft.etikett}</span>
                    </p>
                    {hittat && !rattat && (
                      <p className="mt-0.5 text-neutral-500">Du hittade felet men skrev ”{rattningar[t.nr] || "–"}”.</p>
                    )}
                    {!hittat && <p className="mt-0.5 text-neutral-500">Det här felet missade du.</p>}
                  </div>
                </div>
              );
            })}
            {felklick.map((t) => (
              <div key={t.nr} className="flex items-start gap-3 border-b border-neutral-200 p-3 last:border-0 dark:border-neutral-800">
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-neutral-400" />
                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                  <strong>{t.ord}</strong> var rätt från början.
                </p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-neutral-900 dark:text-white">Feltyperna i texten</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {feltyperIText.map((ft) => {
                const missadTyp = missade.some((m) => m.feltyp === ft.id);
                return (
                  <div
                    key={ft.id}
                    className={cn(
                      "rounded-lg border p-3 text-sm",
                      missadTyp ? "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/40" : "border-neutral-200 dark:border-neutral-800",
                    )}
                  >
                    <p className="font-medium text-neutral-900 dark:text-white">{ft.etikett}</p>
                    <p className="mt-1 text-neutral-600 dark:text-neutral-400">{ft.elevtips}</p>
                    {ft.ovningar[0] && (
                      <Link href={ovningsHref(ft.ovningar[0], stadie)} className="mt-1 inline-block font-medium underline underline-offset-2">
                        Träna mer: {ft.ovningar[0].titel}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={borjaOm}>
              <RotateCcw className="h-4 w-4" /> Försök igen
            </Button>
            {onNasta && (
              <Button onClick={onNasta}>
                Nästa text <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Ruta({ etikett, varde }: { etikett: string; varde: string }) {
  return (
    <div className="rounded-xl border border-neutral-200 p-3 text-center dark:border-neutral-800">
      <p className="text-xs uppercase tracking-wide text-neutral-500">{etikett}</p>
      <p className="mt-1 text-2xl font-bold text-neutral-900 dark:text-white">{varde}</p>
    </div>
  );
}
