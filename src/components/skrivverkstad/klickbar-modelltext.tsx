"use client";

import { useMemo, useState } from "react";
import { MousePointerClick, Eye, EyeOff, CheckCircle2, XCircle, RotateCcw, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Farg, Modelltext, Stycke } from "@/lib/skrivverkstad/modelltexter";

const FARG: Record<Farg, { bg: string; ring: string; chip: string; dot: string }> = {
  sky: { bg: "bg-sky-50 dark:bg-sky-950/40", ring: "ring-sky-400", chip: "bg-sky-100 text-sky-900 dark:bg-sky-900 dark:text-sky-100", dot: "bg-sky-500" },
  violet: { bg: "bg-violet-50 dark:bg-violet-950/40", ring: "ring-violet-400", chip: "bg-violet-100 text-violet-900 dark:bg-violet-900 dark:text-violet-100", dot: "bg-violet-500" },
  amber: { bg: "bg-amber-50 dark:bg-amber-950/40", ring: "ring-amber-400", chip: "bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100", dot: "bg-amber-500" },
  emerald: { bg: "bg-emerald-50 dark:bg-emerald-950/40", ring: "ring-emerald-400", chip: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100", dot: "bg-emerald-500" },
  rose: { bg: "bg-rose-50 dark:bg-rose-950/40", ring: "ring-rose-400", chip: "bg-rose-100 text-rose-900 dark:bg-rose-900 dark:text-rose-100", dot: "bg-rose-500" },
  teal: { bg: "bg-teal-50 dark:bg-teal-950/40", ring: "ring-teal-400", chip: "bg-teal-100 text-teal-900 dark:bg-teal-900 dark:text-teal-100", dot: "bg-teal-500" },
};

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Delar upp texten så att signalorden kan markeras. */
function MedSignalord({ text, signalord, visa }: { text: string; signalord?: string[]; visa: boolean }) {
  if (!visa || !signalord || signalord.length === 0) return <>{text}</>;
  const sorterade = [...signalord].sort((a, b) => b.length - a.length);
  const re = new RegExp(`(${sorterade.map(escapeRegExp).join("|")})`, "g");
  const delar = text.split(re);
  return (
    <>
      {delar.map((d, i) =>
        sorterade.includes(d) ? (
          <mark key={i} className="rounded bg-yellow-200 px-0.5 font-semibold text-neutral-900 dark:bg-yellow-500/40 dark:text-white">
            {d}
          </mark>
        ) : (
          <span key={i}>{d}</span>
        ),
      )}
    </>
  );
}

type Lage = "utforska" | "testa";

export function KlickbarModelltext({ modelltext }: { modelltext: Modelltext }) {
  const [lage, setLage] = useState<Lage>("utforska");
  const [valt, setValt] = useState<number | null>(null);
  const [visaFarger, setVisaFarger] = useState(false);
  const [svar, setSvar] = useState<Record<number, string>>({});

  const delMap = useMemo(() => Object.fromEntries(modelltext.delar.map((d) => [d.id, d])), [modelltext]);
  const antalRatt = Object.entries(svar).filter(([i, d]) => modelltext.stycken[Number(i)].del === d).length;
  const klar = Object.keys(svar).length === modelltext.stycken.length;

  function byt(l: Lage) {
    setLage(l);
    setValt(null);
    setSvar({});
  }

  const valtStycke: Stycke | null = valt !== null ? modelltext.stycken[valt] : null;
  const valdDel = valtStycke ? delMap[valtStycke.del] : null;

  return (
    <section className="mb-10 rounded-xl border border-neutral-200 p-5 dark:border-neutral-800 sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-neutral-900 dark:text-white">
            <MousePointerClick className="h-6 w-6" /> Klicka dig igenom en modelltext
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            {lage === "utforska"
              ? "Klicka på ett stycke för att se vilken del av texten det är och vad den gör."
              : "Klicka på ett stycke och välj vilken del av texten det är."}
          </p>
        </div>
        <div className="flex rounded-lg border border-neutral-200 p-0.5 text-sm dark:border-neutral-700">
          {(["utforska", "testa"] as Lage[]).map((l) => (
            <button
              key={l}
              onClick={() => byt(l)}
              className={cn(
                "rounded-md px-3 py-1.5 font-medium",
                lage === l ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" : "text-neutral-600 dark:text-neutral-400",
              )}
            >
              {l === "utforska" ? "Utforska" : "Testa dig själv"}
            </button>
          ))}
        </div>
      </div>

      {/* Färgnyckel */}
      {lage === "utforska" && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {modelltext.delar.map((d) => (
            <span key={d.id} className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", FARG[d.farg].chip)}>
              <span className={cn("h-2 w-2 rounded-full", FARG[d.farg].dot)} /> {d.namn}
            </span>
          ))}
          <Button variant="ghost" size="sm" onClick={() => setVisaFarger((v) => !v)} className="ml-auto">
            {visaFarger ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {visaFarger ? "Dölj färger" : "Färglägg alla delar"}
          </Button>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        {/* Texten */}
        <article className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-neutral-200 dark:bg-neutral-950 dark:ring-neutral-800 sm:p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">{modelltext.typ}</p>
          {!modelltext.stycken[0]?.rubrik && (
            <h3 className="mb-3 text-xl font-bold text-neutral-900 dark:text-white">{modelltext.rubrik}</h3>
          )}
          <div className="space-y-1">
            {modelltext.stycken.map((s, i) => {
              const del = delMap[s.del];
              const f = FARG[del.farg];
              const besvarat = svar[i];
              const farglagd = (lage === "utforska" && (visaFarger || valt === i)) || (lage === "testa" && besvarat !== undefined);
              const ratt = besvarat === s.del;
              return (
                <button
                  key={i}
                  onClick={() => setValt(i)}
                  className={cn(
                    "block w-full rounded-md px-2 py-1.5 text-left transition-colors",
                    s.rubrik ? "text-xl font-bold text-neutral-900 dark:text-white" : "text-[0.95rem] leading-relaxed text-neutral-800 dark:text-neutral-200",
                    farglagd && lage === "utforska" && f.bg,
                    lage === "testa" && besvarat !== undefined && (ratt ? "bg-emerald-50 dark:bg-emerald-950/40" : "bg-red-50 dark:bg-red-950/40"),
                    valt === i && cn("ring-2", lage === "utforska" ? f.ring : "ring-neutral-400"),
                    !farglagd && "hover:bg-neutral-50 dark:hover:bg-neutral-900",
                  )}
                >
                  <MedSignalord text={s.text} signalord={s.signalord} visa={lage === "utforska" && valt === i} />
                </button>
              );
            })}
          </div>
        </article>

        {/* Sidopanel */}
        <aside className="lg:sticky lg:top-4 lg:self-start">
          {lage === "utforska" ? (
            valdDel && valtStycke ? (
              <div className={cn("rounded-lg p-4", FARG[valdDel.farg].bg)}>
                <span className={cn("inline-block rounded-full px-2.5 py-1 text-xs font-semibold", FARG[valdDel.farg].chip)}>{valdDel.namn}</span>
                <p className="mt-3 text-sm text-neutral-800 dark:text-neutral-200">{valdDel.uppgift}</p>
                {valtStycke.signalord && valtStycke.signalord.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Signalord i stycket</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {valtStycke.signalord.map((o) => (
                        <span key={o} className="rounded bg-yellow-200 px-1.5 py-0.5 text-xs font-medium text-neutral-900 dark:bg-yellow-500/40 dark:text-white">{o}</span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-3 flex gap-2 rounded-md bg-white/70 p-2.5 text-sm text-neutral-700 dark:bg-neutral-900/60 dark:text-neutral-300">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <span>{valdDel.tips}</span>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-neutral-300 p-4 text-sm text-neutral-500 dark:border-neutral-700">
                Välj ett stycke i texten så visas förklaringen här.
              </div>
            )
          ) : (
            <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
              <p className="text-sm font-medium text-neutral-900 dark:text-white">
                {Object.keys(svar).length} av {modelltext.stycken.length} stycken besvarade
              </p>
              {valt !== null && valtStycke ? (
                <div className="mt-3">
                  <p className="mb-2 text-sm text-neutral-600 dark:text-neutral-400">Vilken del är det markerade stycket?</p>
                  <div className="grid gap-1.5">
                    {modelltext.delar.map((d) => {
                      const besvarat = svar[valt];
                      const arValt = besvarat === d.id;
                      const arRatt = valtStycke.del === d.id;
                      return (
                        <button
                          key={d.id}
                          disabled={besvarat !== undefined}
                          onClick={() => setSvar((p) => ({ ...p, [valt]: d.id }))}
                          className={cn(
                            "flex items-center justify-between rounded-md border px-3 py-2 text-left text-sm",
                            besvarat === undefined && "border-neutral-200 hover:bg-neutral-50 dark:border-neutral-700 dark:hover:bg-neutral-900",
                            besvarat !== undefined && arRatt && "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40",
                            besvarat !== undefined && arValt && !arRatt && "border-red-400 bg-red-50 dark:bg-red-950/40",
                            besvarat !== undefined && !arValt && !arRatt && "border-neutral-200 opacity-50 dark:border-neutral-800",
                          )}
                        >
                          {d.namn}
                          {besvarat !== undefined && arRatt && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                          {besvarat !== undefined && arValt && !arRatt && <XCircle className="h-4 w-4 text-red-600" />}
                        </button>
                      );
                    })}
                  </div>
                  {svar[valt] !== undefined && (
                    <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">{delMap[valtStycke.del].uppgift}</p>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-sm text-neutral-500">Klicka på ett stycke i texten.</p>
              )}
              {klar && (
                <div className="mt-4 rounded-md bg-neutral-100 p-3 text-sm dark:bg-neutral-900">
                  <p className="font-semibold text-neutral-900 dark:text-white">
                    {antalRatt} av {modelltext.stycken.length} rätt
                  </p>
                  <Button variant="outline" size="sm" className="mt-2" onClick={() => byt("testa")}>
                    <RotateCcw className="h-4 w-4" /> Gör om
                  </Button>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
