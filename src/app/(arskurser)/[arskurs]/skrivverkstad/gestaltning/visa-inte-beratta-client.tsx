"use client";

import { useState } from "react";
import { Eye, MessageSquare, CheckCircle2, XCircle, ArrowRight, ArrowLeft, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { OMSKRIVNINGAR, SJALVKOLL, SORTERING } from "@/lib/skrivverkstad/visa-inte-beratta";

export function VisaInteBerattaClient() {
  return (
    <section className="mt-14 border-t border-neutral-200 pt-10 dark:border-neutral-800">
      <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Visa, berätta inte</h2>
      <p className="mt-2 mb-8 text-neutral-600 dark:text-neutral-400">
        En text blir levande när läsaren själv förstår vad personerna känner. I stället för att skriva <em>hon var arg</em> visar du det
        med kroppen, en handling, en replik eller sinnena.
      </p>
      <Sortera />
      <SkrivOm />
    </section>
  );
}

function Sortera() {
  const [svar, setSvar] = useState<Record<number, boolean>>({});
  const antal = Object.keys(svar).length;
  const ratt = SORTERING.filter((m, i) => svar[i] === m.visar).length;

  return (
    <div className="mb-10">
      <h3 className="mb-1 text-lg font-semibold text-neutral-900 dark:text-white">1. Visar eller berättar?</h3>
      <p className="mb-4 text-sm text-neutral-600 dark:text-neutral-400">Bestäm för varje mening om den visar känslan eller berättar den rakt ut.</p>
      <div className="space-y-2">
        {SORTERING.map((m, i) => {
          const besvarad = svar[i] !== undefined;
          const korrekt = svar[i] === m.visar;
          return (
            <div
              key={m.text}
              className={cn(
                "rounded-lg border p-3",
                !besvarad && "border-neutral-200 dark:border-neutral-800",
                besvarad && korrekt && "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30",
                besvarad && !korrekt && "border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950/30",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-neutral-900 dark:text-white">{m.text}</p>
                {!besvarad ? (
                  <div className="flex gap-1.5">
                    <Button size="sm" variant="outline" onClick={() => setSvar((p) => ({ ...p, [i]: true }))}>
                      <Eye className="h-3.5 w-3.5" /> Visar
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setSvar((p) => ({ ...p, [i]: false }))}>
                      <MessageSquare className="h-3.5 w-3.5" /> Berättar
                    </Button>
                  </div>
                ) : (
                  <span className="flex items-center gap-1 text-sm font-medium">
                    {korrekt ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <XCircle className="h-4 w-4 text-red-600" />}
                    {m.visar ? "Visar" : "Berättar"}
                  </span>
                )}
              </div>
              {besvarad && <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{m.forklaring}</p>}
            </div>
          );
        })}
      </div>
      {antal === SORTERING.length && (
        <div className="mt-3 flex items-center gap-3">
          <p className="font-medium text-neutral-900 dark:text-white">{ratt} av {SORTERING.length} rätt</p>
          <Button variant="ghost" size="sm" onClick={() => setSvar({})}>
            <RotateCcw className="h-4 w-4" /> Gör om
          </Button>
        </div>
      )}
    </div>
  );
}

function SkrivOm() {
  const [index, setIndex] = useState(0);
  const [texter, setTexter] = useState<Record<string, string>>({});
  const [visaExempel, setVisaExempel] = useState<Record<string, boolean>>({});
  const [bockar, setBockar] = useState<Record<string, boolean>>({});

  const uppgift = OMSKRIVNINGAR[index];
  const text = texter[uppgift.id] ?? "";
  const harSkrivit = text.trim().split(/\s+/).filter(Boolean).length >= 5;

  return (
    <div>
      <h3 className="mb-1 text-lg font-semibold text-neutral-900 dark:text-white">2. Skriv om så att det visar</h3>
      <p className="mb-4 text-sm text-neutral-600 dark:text-neutral-400">
        Skriv om meningen utan känsloordet. Använd ledtrådarna. När du har skrivit minst fem ord kan du jämföra med exemplen.
      </p>

      <div className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
        <div className="mb-3 flex items-center justify-between text-sm text-neutral-500">
          <span>Mening {index + 1} av {OMSKRIVNINGAR.length}</span>
        </div>
        <p className="mb-3 text-2xl font-semibold text-neutral-900 line-through decoration-neutral-400 decoration-2 dark:text-white">
          {uppgift.berattar}
        </p>
        <ul className="mb-3 flex flex-wrap gap-1.5">
          {uppgift.ledtradar.map((l) => (
            <li key={l} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">{l}</li>
          ))}
        </ul>
        <textarea
          rows={4}
          value={text}
          onChange={(e) => setTexter((p) => ({ ...p, [uppgift.id]: e.target.value }))}
          placeholder="Visa i stället …"
          className="w-full rounded-lg border border-neutral-300 bg-transparent p-3 text-base outline-none focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-white"
        />

        <div className="mt-3 grid gap-1.5">
          {SJALVKOLL.map((rad) => {
            const nyckel = `${uppgift.id}:${rad}`;
            return (
              <label key={rad} className="flex cursor-pointer items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                <input
                  type="checkbox"
                  checked={!!bockar[nyckel]}
                  onChange={() => setBockar((p) => ({ ...p, [nyckel]: !p[nyckel] }))}
                  className="mt-0.5 h-4 w-4 accent-neutral-900"
                />
                {rad}
              </label>
            );
          })}
        </div>

        <Button
          className="mt-4"
          variant="outline"
          disabled={!harSkrivit}
          onClick={() => setVisaExempel((p) => ({ ...p, [uppgift.id]: !p[uppgift.id] }))}
        >
          {visaExempel[uppgift.id] ? "Dölj exempel" : "Jämför med exempel"}
        </Button>

        {visaExempel[uppgift.id] && (
          <div className="mt-4 space-y-2">
            {uppgift.exempel.map((e, i) => (
              <div key={e.niva} className="rounded-lg bg-neutral-50 p-3 dark:bg-neutral-900">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {"●".repeat(i + 1)} {e.niva}
                </p>
                <p className="mt-1 text-neutral-800 dark:text-neutral-200">{e.text}</p>
              </div>
            ))}
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Vilket exempel liknar din text mest? Vad kan du lägga till för att komma ett steg längre?</p>
          </div>
        )}
      </div>

      <div className="mt-4 flex justify-between">
        <Button variant="outline" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
          <ArrowLeft className="h-4 w-4" /> Förra
        </Button>
        <Button disabled={index === OMSKRIVNINGAR.length - 1} onClick={() => setIndex((i) => i + 1)}>
          Nästa mening <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
