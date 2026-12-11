"use client";

import { useState, useMemo } from "react";
import { ArrowRight, ArrowLeft, Eye, EyeOff, Sparkles, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AgeGroup } from "@/lib/supabase/types";

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

interface GapData {
  /** What kind of word/phrase to add */
  label: string;
  /** A suggested/example answer to compare with */
  suggestion: string;
}

interface GestaltningExercise {
  id: string;
  /** Title/theme for this text */
  title: string;
  /** The text template with {0}, {1}, etc. as placeholders */
  template: string;
  /** Info about each gap */
  gaps: GapData[];
  /** The full "author version" with descriptions filled in */
  fullText: string;
}

/* -------------------------------------------------------------------------- */
/*  Exercise data                                                              */
/* -------------------------------------------------------------------------- */

const EXERCISES: Record<AgeGroup, GestaltningExercise[]> = {
  lagstadiet: [
    {
      id: "lag-g1",
      title: "På väg till skolan",
      template: "Det var en {0} morgon. Solen lyste på den {1} himlen. Ella gick på den {2} vägen. Hon kände sig {3}.",
      gaps: [
        { label: "Hur var morgonen?", suggestion: "kall och dimming" },
        { label: "Beskriv himlen", suggestion: "klarblå" },
        { label: "Hur var vägen?", suggestion: "leriga, gruset knastrade" },
        { label: "Hur kände sig Ella?", suggestion: "glad och pigg" },
      ],
      fullText: "Det var en kall och dimmig morgon. Solen lyste på den klarblå himlen. Ella gick på den leriga vägen där gruset knastrade. Hon kände sig glad och pigg.",
    },
    {
      id: "lag-g2",
      title: "Katten på taket",
      template: "En {0} katt satt på det {1} taket. Den tittade ner med sina {2} ögon. Nedanför stod en {3} hund och skällde.",
      gaps: [
        { label: "Beskriv katten", suggestion: "randig, lurvig" },
        { label: "Beskriv taket", suggestion: "röda, snedvridna" },
        { label: "Beskriv ögonen", suggestion: "gula, glittrande" },
        { label: "Beskriv hunden", suggestion: "liten, vit" },
      ],
      fullText: "En randig, lurvig katt satt på det röda, snedvridna taket. Den tittade ner med sina gula, glittrande ögon. Nedanför stod en liten, vit hund och skällde.",
    },
    {
      id: "lag-g3",
      title: "I parken",
      template: "Barnen lekte i den {0} parken. Blommorna var {1}. Fåglarna sjöng {2} visor. Det luktade {3}.",
      gaps: [
        { label: "Beskriv parken", suggestion: "stora, gröna" },
        { label: "Hur såg blommorna ut?", suggestion: "röda och gula" },
        { label: "Hur låt visorna?", suggestion: "glada, melodiska" },
        { label: "Vad luktade det?", suggestion: "sommar och nyslaget gräs" },
      ],
      fullText: "Barnen lekte i den stora, gröna parken. Blommorna var röda och gula. Fåglarna sjöng glada, melodiska visor. Det luktade sommar och nyslaget gräs.",
    },
  ],

  mellanstadiet: [
    {
      id: "mel-g1",
      title: "Stormen",
      template: "Vinden blåste {0} genom träden. Regnet piskade {1} mot fönstren. Himlen var {2}. Inne i stugan brann elden {3} i den {4} braskaminen.",
      gaps: [
        { label: "Hur blåste vinden?", suggestion: "vilt och ylände" },
        { label: "Hur piskade regnet?", suggestion: "hårt, som små stenar" },
        { label: "Beskriv himlen", suggestion: "svartgrå och hotfull" },
        { label: "Hur brann elden?", suggestion: "varmt och sprakande" },
        { label: "Beskriv braskaminen", suggestion: "gamla, röstiga" },
      ],
      fullText: "Vinden blåste vilt och ylände genom träden. Regnet piskade hårt, som små stenar, mot fönstren. Himlen var svartgrå och hotfull. Inne i stugan brann elden varmt och sprakande i den gamla, röstiga braskaminen.",
    },
    {
      id: "mel-g2",
      title: "På marknaden",
      template: "Marknaden var {0}. Överallt hördes {1} röster. Stånden var fyllda med {2} varor. Doften av {3} blandades med lukten av {4}.",
      gaps: [
        { label: "Beskriv marknaden", suggestion: "fullpackad och färgsprakande" },
        { label: "Beskriv rösterna", suggestion: "höga, iväriga" },
        { label: "Beskriv varorna", suggestion: "glittrande smycken och mjuka tyger" },
        { label: "Vad luktade det gott?", suggestion: "nybakat bröd" },
        { label: "Vad var den andra lukten?", suggestion: "kryddor från fjärran länder" },
      ],
      fullText: "Marknaden var fullpackad och färgsprakande. Överallt hördes höga, ivriga röster. Stånden var fyllda med glittrande smycken och mjuka tyger. Doften av nybakat bröd blandades med lukten av kryddor från fjärran länder.",
    },
    {
      id: "mel-g3",
      title: "Morgonen vid sjön",
      template: "Dimman låg {0} över sjön. Vattnet var {1}. En {2} änka gled {3} över ytan. Solen steg {4} bakom skogen.",
      gaps: [
        { label: "Hur låg dimman?", suggestion: "tät som ett vitt täcke" },
        { label: "Beskriv vattnet", suggestion: "spegelblank och mörkt" },
        { label: "Beskriv änkan", suggestion: "ensam, gråbrun" },
        { label: "Hur gled den?", suggestion: "tyst och majestätiskt" },
        { label: "Hur steg solen?", suggestion: "långsamt, som en glödande skiva" },
      ],
      fullText: "Dimman låg tät som ett vitt täcke över sjön. Vattnet var spegelblank och mörkt. En ensam, gråbrun änka gled tyst och majestätiskt över ytan. Solen steg långsamt, som en glödande skiva, bakom skogen.",
    },
  ],

  hogstadiet: [
    {
      id: "hog-g1",
      title: "Den övergivna fabriken",
      template: "Fabriken stod {0} vid vägens ände. Fönstren var {1}. Inne i den {2} hallen ekade varje steg {3}. Golvet var täckt av {4} och från taket hängde {5}.",
      gaps: [
        { label: "Beskriv fabrikens utseende", suggestion: "ödslig och förfallen" },
        { label: "Beskriv fönstren", suggestion: "krossade, med skarpa glasrester som glittrade" },
        { label: "Beskriv hallen", suggestion: "väldiga, kalla" },
        { label: "Hur ekade stegen?", suggestion: "ihåligt, som ett dov t hjärtslag" },
        { label: "Vad låg på golvet?", suggestion: "damm, rostiga metallbitar och torra löv" },
        { label: "Vad hängde från taket?", suggestion: "täta spindelväv som vajande gardiner" },
      ],
      fullText: "Fabriken stod ödslig och förfallen vid vägens ände. Fönstren var krossade, med skarpa glasrester som glittrade. Inne i den väldiga, kalla hallen ekade varje steg ihåligt, som ett dovt hjärtslag. Golvet var täckt av damm, rostiga metallbitar och torra löv, och från taket hängde täta spindelväv som vajande gardiner.",
    },
    {
      id: "hog-g2",
      title: "Mötet",
      template: "Han stod {0} i dörröppningen. Hans ansikte var {1}. När han talade var rösten {2}. Orden föll {3} i det {4} rummet.",
      gaps: [
        { label: "Hur stod personen?", suggestion: "orörlig, med händerna knutna" },
        { label: "Beskriv ansiktet", suggestion: "blekt, med sammanpressade läppar" },
        { label: "Beskriv rösten", suggestion: "låg och darrig, knappt hörbar" },
        { label: "Hur föll orden?", suggestion: "tungt, som stenar i vatten" },
        { label: "Beskriv rummet", suggestion: "tyst, spänningsfyllda" },
      ],
      fullText: "Han stod orörlig, med händerna knutna, i dörröppningen. Hans ansikte var blekt, med sammanpressade läppar. När han talade var rösten låg och darrig, knappt hörbar. Orden föll tungt, som stenar i vatten, i det tysta, spänningsfyllda rummet.",
    },
    {
      id: "hog-g3",
      title: "Stadspromenaden",
      template: "Gatorna var {0}. Neonljusen reflekterades {1} i de {2} asfalten. Från restaurangerna strömmade {3} dofter. Människorna rörde sig {4}, var och en innesluten i sin {5} värld.",
      gaps: [
        { label: "Beskriv gatorna", suggestion: "pulserande av liv, trots den sena timmen" },
        { label: "Hur reflekterades ljusen?", suggestion: "i brokiga mönster" },
        { label: "Beskriv asfalten", suggestion: "regnvåta, blankpolerade" },
        { label: "Beskriv dofterna", suggestion: "värma dofter av vitlök och rosmarin" },
        { label: "Hur rörde sig människorna?", suggestion: "snabbt och målinriktat" },
        { label: "Beskriv världen", suggestion: "egen, slutna" },
      ],
      fullText: "Gatorna var pulserande av liv, trots den sena timmen. Neonljusen reflekterades i brokiga mönster i den regnvåta, blankpolerade asfalten. Från restaurangerna strömmade varma dofter av vitlök och rosmarin. Människorna rörde sig snabbt och målinriktat, var och en innesluten i sin egen, slutna värld.",
    },
  ],

  gymnasiet: [
    {
      id: "gym-g1",
      title: "Föreläsningssalen",
      template: "Föreläsningssalen fylldes {0} av studenter. Professorns röst var {1} när hon beskrev {2} konsekvenser. Ljuset från projektorn kastade {3} skuggor. Utanför fönstret låg campus {4}, som om det {5}.",
      gaps: [
        { label: "Hur fylldes salen?", suggestion: "långsamt, som en stigande flod" },
        { label: "Beskriv rösten", suggestion: "allvarlig, med en underton av uppgivenhet" },
        { label: "Beskriv konsekvenserna", suggestion: "de ödesdigra, närmast oåterkalleliga" },
        { label: "Beskriv skuggorna", suggestion: "flackande, oregelbundna" },
        { label: "Beskriv campus", suggestion: "höstligt öde" },
        { label: "Avsluta liknelsen", suggestion: "hade glömt att det var vardag" },
      ],
      fullText: "Föreläsningssalen fylldes långsamt, som en stigande flod, av studenter. Professorns röst var allvarlig, med en underton av uppgivenhet, när hon beskrev de ödesdigra, närmast oåterkalleliga konsekvenserna. Ljuset från projektorn kastade flackande, oregelbundna skuggor. Utanför fönstret låg campus höstligt öde, som om det hade glömt att det var vardag.",
    },
    {
      id: "gym-g2",
      title: "Återkomsten",
      template: "Huset låg där, {0}, precis som hon mindes det. Trädgården hade blivit {1}. Dörren öppnades med ett {2} ljud. Innanför väntade {3} — en påminnelse om att tiden är {4}.",
      gaps: [
        { label: "Beskriv huset", suggestion: "orört av åren, med flagnad färg och sneda fönsterluckor" },
        { label: "Beskriv trädgården", suggestion: "förvildad, en djungel av ogräs och vilda rosor" },
        { label: "Beskriv ljudet", suggestion: "långsamt, gnisslande" },
        { label: "Vad väntade innanför?", suggestion: "en färgförändrad tapet och lukten av instängdhet" },
        { label: "Hur är tiden?", suggestion: "obönhörlig och aldrig står still" },
      ],
      fullText: "Huset låg där, orört av åren, med flagnad färg och sneda fönsterluckor, precis som hon mindes det. Trädgården hade blivit förvildad, en djungel av ogräs och vilda rosor. Dörren öppnades med ett långsamt, gnisslande ljud. Innanför väntade en färgförändrad tapet och lukten av instängdhet — en påminnelse om att tiden är obönhörlig och aldrig står still.",
    },
    {
      id: "gym-g3",
      title: "Essäinledningen",
      template: "Det moderna samhällets relation till naturen är {0}. Vi lever i en tid där {1}, samtidigt som {2}. Denna paradox framstår som {3} när man betraktar {4}.",
      gaps: [
        { label: "Beskriv relationen med en metafor", suggestion: "en försummad trädgård — vi vet att den kräver skötsel men vänder bort blicken" },
        { label: "Beskriv vår tid", suggestion: "teknologin ger oss oändliga möjligheter" },
        { label: "Beskriv kontrasten", suggestion: "jordens resurser krämper under vår konsumtion" },
        { label: "Beskriv paradoxen", suggestion: "särskilt slående och omöjlig att ignorera" },
        { label: "Vad betraktas?", suggestion: "statistiken över global uppvärmning och samtidig ekonomisk tillväxt" },
      ],
      fullText: "Det moderna samhällets relation till naturen är en försummad trädgård — vi vet att den kräver skötsel men vänder bort blicken. Vi lever i en tid där teknologin ger oss oändliga möjligheter, samtidigt som jordens resurser krämper under vår konsumtion. Denna paradox framstår som särskilt slående och omöjlig att ignorera när man betraktar statistiken över global uppvärmning och samtidig ekonomisk tillväxt.",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

export function GestaltningClient({ ageGroup }: { ageGroup: AgeGroup }) {
  const exercises = EXERCISES[ageGroup];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputs, setInputs] = useState<Record<string, string[]>>({});
  const [showSuggestion, setShowSuggestion] = useState<Record<string, boolean>>({});

  const exercise = exercises[currentIndex];
  const currentInputs = inputs[exercise.id] ?? exercise.gaps.map(() => "");
  const isSuggestionVisible = showSuggestion[exercise.id] ?? false;

  const filledCount = currentInputs.filter((v) => v.trim().length > 0).length;
  const allFilled = filledCount === exercise.gaps.length;

  const setInput = (gapIdx: number, value: string) => {
    setInputs((prev) => {
      const current = prev[exercise.id] ?? exercise.gaps.map(() => "");
      const updated = [...current];
      updated[gapIdx] = value;
      return { ...prev, [exercise.id]: updated };
    });
  };

  const toggleSuggestion = () => {
    setShowSuggestion((prev) => ({
      ...prev,
      [exercise.id]: !prev[exercise.id],
    }));
  };

  const handleReset = () => {
    setInputs((prev) => {
      const copy = { ...prev };
      delete copy[exercise.id];
      return copy;
    });
    setShowSuggestion((prev) => {
      const copy = { ...prev };
      delete copy[exercise.id];
      return copy;
    });
  };

  // Build the rendered text with inputs
  const renderedText = useMemo(() => {
    const parts: React.ReactNode[] = [];
    const regex = /\{(\d+)\}/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(exercise.template)) !== null) {
      // Text before placeholder
      if (match.index > lastIndex) {
        parts.push(
          <span key={`t-${lastIndex}`}>
            {exercise.template.slice(lastIndex, match.index)}
          </span>
        );
      }

      const gapIdx = parseInt(match[1], 10);
      const value = currentInputs[gapIdx] ?? "";
      const gap = exercise.gaps[gapIdx];

      parts.push(
        <span key={`g-${gapIdx}`} className="inline-block">
          {value.trim() ? (
            <span className="rounded bg-amber-100 px-1.5 py-0.5 font-medium text-amber-900 dark:bg-amber-900/30 dark:text-amber-200">
              {value}
            </span>
          ) : (
            <span className="inline-block rounded border-2 border-dashed border-neutral-400 bg-neutral-50 px-2 py-0.5 text-sm text-neutral-500 dark:border-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
              [{gap.label}]
            </span>
          )}
        </span>
      );

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < exercise.template.length) {
      parts.push(
        <span key="end">{exercise.template.slice(lastIndex)}</span>
      );
    }

    return parts;
  }, [exercise, currentInputs]);

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="flex items-center justify-between text-sm text-neutral-500 dark:text-neutral-400">
        <span>
          Text {currentIndex + 1} av {exercises.length}
        </span>
        <span>{filledCount} av {exercise.gaps.length} ifyllda</span>
      </div>

      {/* Exercise card */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-white">
          {exercise.title}
        </h2>

        {/* Preview text */}
        <div className="mb-6 rounded-lg bg-neutral-50 p-4 text-base leading-relaxed text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200">
          {renderedText}
        </div>

        {/* Input fields */}
        <div className="mb-6 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
            Fyll i beskrivningar
          </p>
          {exercise.gaps.map((gap, idx) => (
            <div key={idx}>
              <label className="mb-1 block text-sm text-neutral-600 dark:text-neutral-400">
                {idx + 1}. {gap.label}
              </label>
              <input
                type="text"
                value={currentInputs[idx] ?? ""}
                onChange={(e) => setInput(idx, e.target.value)}
                placeholder={`T.ex. ${gap.suggestion}`}
                className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm transition-colors focus:border-neutral-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:focus:border-neutral-500"
              />
              {isSuggestionVisible && (
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  <Sparkles className="mr-1 inline h-3 w-3" />
                  Förslag: <em>{gap.suggestion}</em>
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={toggleSuggestion}
            className="gap-1"
          >
            {isSuggestionVisible ? (
              <>
                <EyeOff className="h-4 w-4" />
                Dölj förslag
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" />
                Visa förslag
              </>
            )}
          </Button>

          <Button variant="outline" onClick={handleReset} className="gap-1">
            <RotateCcw className="h-4 w-4" />
            Rensa
          </Button>

          {currentIndex > 0 && (
            <Button
              variant="outline"
              onClick={() => setCurrentIndex((i) => i - 1)}
              className="gap-1"
            >
              <ArrowLeft className="h-4 w-4" />
              Föregående
            </Button>
          )}

          {currentIndex < exercises.length - 1 && (
            <Button
              onClick={() => setCurrentIndex((i) => i + 1)}
              className="gap-1"
            >
              Nästa text
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Show full "author version" when requested */}
      {isSuggestionVisible && allFilled && (
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
            Exempeltext (en möjlig version)
          </p>
          <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 italic">
            {exercise.fullText}
          </p>
          <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
            Kom ihåg: det finns inget &quot;rätt svar&quot; här. Dina beskrivningar är minst lika bra om de är kreativa och passande!
          </p>
        </div>
      )}
    </div>
  );
}
