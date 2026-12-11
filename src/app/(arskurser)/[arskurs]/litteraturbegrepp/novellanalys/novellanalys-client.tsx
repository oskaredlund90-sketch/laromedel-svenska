"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Copy, Check, BookOpen, Lightbulb, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ANALYSSTEG, NOVELL } from "@/lib/skrivverkstad/novellanalys";

const SLUTSTEG = ANALYSSTEG.length;

export function NovellanalysClient() {
  const [steg, setSteg] = useState(0);
  const [val, setVal] = useState<Record<string, number>>({});
  const [svar, setSvar] = useState<Record<string, string>>({});
  const [visaExempel, setVisaExempel] = useState<Record<string, boolean>>({});
  const [visaNovell, setVisaNovell] = useState(false);
  const [kopierad, setKopierad] = useState(false);

  const aktuellt = steg < SLUTSTEG ? ANALYSSTEG[steg] : null;
  const besvarat = aktuellt ? val[aktuellt.id] !== undefined : false;
  const markerade = new Set(aktuellt && besvarat ? aktuellt.markera : []);
  const antalRatt = ANALYSSTEG.filter((s) => val[s.id] === s.ratt).length;

  const analys = ANALYSSTEG.map((s) => svar[s.id]?.trim()).filter(Boolean).join("\n\n");

  async function kopiera() {
    try {
      await navigator.clipboard.writeText(`Analys av ”${NOVELL.titel}”\n\n${analys}`);
      setKopierad(true);
    } catch {
      setKopierad(false);
    }
  }

  const novell = (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-neutral-200 dark:bg-neutral-950 dark:ring-neutral-800">
      <h2 className="mb-3 text-xl font-bold text-neutral-900 dark:text-white">{NOVELL.titel}</h2>
      <div className="space-y-3 text-[0.95rem] leading-relaxed text-neutral-800 dark:text-neutral-200">
        {NOVELL.stycken.map((stycke, p) => (
          <p key={p}>
            {stycke.map((mening, m) => (
              <span
                key={m}
                className={cn(
                  "transition-colors",
                  markerade.has(`${p}-${m}`) && "rounded bg-yellow-200 px-0.5 dark:bg-yellow-500/40",
                )}
              >
                {mening}{" "}
              </span>
            ))}
          </p>
        ))}
      </div>
    </article>
  );

  return (
    <div>
      {/* Stegrad */}
      <ol className="mb-6 flex flex-wrap gap-1.5">
        {[...ANALYSSTEG.map((s) => s.rubrik), "Din analys"].map((r, i) => {
          const klart = i < SLUTSTEG && val[ANALYSSTEG[i].id] !== undefined;
          return (
            <li key={r}>
              <button
                onClick={() => setSteg(i)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
                  i === steg
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900"
                    : "border-neutral-200 text-neutral-600 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-400 dark:hover:bg-neutral-900",
                )}
              >
                <span>{i + 1}</span>
                <span className="hidden sm:inline">{r}</span>
                {klart && <CheckCircle2 className="h-3.5 w-3.5" />}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Novellen: alltid synlig på stor skärm, fällbar på mobil */}
        <div className="lg:sticky lg:top-4 lg:self-start">
          <Button variant="outline" size="sm" className="mb-3 lg:hidden" onClick={() => setVisaNovell((v) => !v)}>
            <BookOpen className="h-4 w-4" /> {visaNovell ? "Dölj novellen" : "Visa novellen"}
          </Button>
          <div className={cn(!visaNovell && "hidden lg:block")}>{novell}</div>
        </div>

        <div>
          {aktuellt ? (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Steg {steg + 1} av {SLUTSTEG + 1}</p>
                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">{aktuellt.rubrik}</h2>
              </div>

              <div className="flex gap-3 rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                  <strong>{aktuellt.begrepp}:</strong> {aktuellt.forklaring}
                </p>
              </div>

              <div>
                <p className="mb-2 font-medium text-neutral-900 dark:text-white">{aktuellt.fraga}</p>
                <div className="grid gap-2">
                  {aktuellt.alternativ.map((a, i) => {
                    const valt = val[aktuellt.id] === i;
                    const ratt = i === aktuellt.ratt;
                    return (
                      <button
                        key={a}
                        disabled={besvarat}
                        onClick={() => setVal((p) => ({ ...p, [aktuellt.id]: i }))}
                        className={cn(
                          "flex items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm",
                          !besvarat && "border-neutral-200 hover:bg-neutral-50 dark:border-neutral-700 dark:hover:bg-neutral-900",
                          besvarat && ratt && "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40",
                          besvarat && valt && !ratt && "border-red-400 bg-red-50 dark:bg-red-950/40",
                          besvarat && !valt && !ratt && "border-neutral-200 opacity-50 dark:border-neutral-800",
                        )}
                      >
                        {a}
                        {besvarat && ratt && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                        {besvarat && valt && !ratt && <XCircle className="h-4 w-4 shrink-0 text-red-600" />}
                      </button>
                    );
                  })}
                </div>
                {besvarat && (
                  <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-300">
                    {aktuellt.aterkoppling} <span className="text-neutral-500">De meningar som visar det är markerade i novellen.</span>
                  </p>
                )}
              </div>

              {besvarat && (
                <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
                  <label htmlFor={`svar-${aktuellt.id}`} className="font-medium text-neutral-900 dark:text-white">
                    {aktuellt.oppenFraga}
                  </label>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {aktuellt.meningsstartare.map((m) => (
                      <span key={m} className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">{m}</span>
                    ))}
                  </div>
                  <textarea
                    id={`svar-${aktuellt.id}`}
                    rows={4}
                    value={svar[aktuellt.id] ?? ""}
                    onChange={(e) => setSvar((p) => ({ ...p, [aktuellt.id]: e.target.value }))}
                    className="mt-3 w-full rounded-lg border border-neutral-300 bg-transparent p-3 text-base outline-none focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-white"
                    placeholder="Skriv ditt svar här …"
                  />
                  <Button variant="ghost" size="sm" onClick={() => setVisaExempel((p) => ({ ...p, [aktuellt.id]: !p[aktuellt.id] }))}>
                    {visaExempel[aktuellt.id] ? "Dölj exempelsvar" : "Visa exempelsvar"}
                  </Button>
                  {visaExempel[aktuellt.id] && (
                    <p className="mt-2 rounded-lg bg-neutral-50 p-3 text-sm italic text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
                      {aktuellt.exempelsvar}
                    </p>
                  )}
                </div>
              )}

              <div className="flex justify-between">
                <Button variant="outline" disabled={steg === 0} onClick={() => setSteg((s) => s - 1)}>
                  <ArrowLeft className="h-4 w-4" /> Förra
                </Button>
                <Button disabled={!besvarat} onClick={() => setSteg((s) => s + 1)}>
                  Nästa <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Steg {SLUTSTEG + 1} av {SLUTSTEG + 1}</p>
                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Din analys</h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  Du hade {antalRatt} av {SLUTSTEG} rätt på flervalsfrågorna. Här är dina svar samlade till en analys. Bearbeta texten så att styckena hänger ihop, till exempel med sambandsord som <em>dessutom</em>, <em>därför</em> och <em>till sist</em>.
                </p>
              </div>
              {analys ? (
                <>
                  <div className="whitespace-pre-line rounded-xl bg-white p-5 text-[0.95rem] leading-relaxed text-neutral-800 shadow-sm ring-1 ring-neutral-200 dark:bg-neutral-950 dark:text-neutral-200 dark:ring-neutral-800">
                    <p className="mb-2 font-semibold">Analys av ”{NOVELL.titel}”</p>
                    {analys}
                  </div>
                  <Button onClick={kopiera}>
                    {kopierad ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {kopierad ? "Kopierad" : "Kopiera analysen"}
                  </Button>
                </>
              ) : (
                <div className="flex gap-3 rounded-xl border border-dashed border-neutral-300 p-5 text-sm text-neutral-500 dark:border-neutral-700">
                  <FileText className="h-5 w-5 shrink-0" />
                  Du har inte skrivit några egna svar än. Gå tillbaka till stegen och skriv i rutorna, så samlas svaren här.
                </div>
              )}
              <Button variant="outline" onClick={() => setSteg(SLUTSTEG - 1)}>
                <ArrowLeft className="h-4 w-4" /> Tillbaka
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
