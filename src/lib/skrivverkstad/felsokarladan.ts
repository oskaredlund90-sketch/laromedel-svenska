/**
 * Felsökarlådan: korta texter med inplanterade fel.
 *
 * Fel skrivs som {fel|rätt|feltyp}, där feltyp är ett id från
 * src/lib/aterkoppling/feltyper.ts. Ett saknat komma skrivs som ordet före
 * kommat: {trött|trött,|skiljetecken.komma}. Allt utanför klamrarna ska vara
 * korrekt svenska. Tomrad (\n\n) ger nytt stycke.
 */

import type { AgeGroup } from "@/lib/supabase/types";
import { hamtaFeltyp } from "@/lib/aterkoppling/feltyper";

export interface FelsokText {
  id: string;
  titel: string;
  typ: string;
  text: string;
}

export interface Token {
  /** Löpnummer, unikt inom texten */
  nr: number;
  ord: string;
  /** Satt om ordet är ett inplanterat fel */
  ratt?: string;
  feltyp?: string;
}

export type Segment = { slag: "token"; token: Token } | { slag: "mellanrum"; text: string } | { slag: "stycke" };

const MELLAN: FelsokText[] = [
  {
    id: "mel-klassresan",
    titel: "Klassresan",
    typ: "Berättande text",
    text: "Förra veckan åkte vår klass till {skansen|Skansen|stavning.stor-bokstav}. Vi tittade på björnar, älgar och sälar. Sedan kom två skötare fram till oss. {Dem|De|grammatik.de-dem} berättade att sälarna äter flera kilo fisk varje dag. Efter det åt vi {glas|glass|stavning.dubbelteckning} vid en kiosk. Min kompis Amir tappade sin {glass pinne|glasspinne|stavning.sarskrivning} på marken, och alla skrattade.\n\nPå vägen hem var jag {trött|trött,|skiljetecken.komma} men det var en av de roligaste dagarna i hela {Maj|maj|stavning.stor-bokstav}.",
  },
  {
    id: "mel-fotboll",
    titel: "Matchen i regnet",
    typ: "Berättande text",
    text: "I lördags spelade vårt lag en viktig {fotbolls match|fotbollsmatch|stavning.sarskrivning}. Det regnade hela tiden, och planen var {blött|blöt|grammatik.kongruens}. Efter tio minuter {gjorda|gjorde|grammatik.verbform} Elsa det första målet. Sedan fick motståndarna en straff, men vår målvakt {hopade|hoppade|stavning.dubbelteckning} åt rätt håll och räddade.\n\nMotståndarna var bra, men vi slog {de|dem|grammatik.de-dem} till slut med 2–1. Vår tränare {lisa|Lisa|stavning.stor-bokstav} bjöd hela laget på pizza efteråt.",
  },
  {
    id: "mel-mormor",
    titel: "Brevet till mormor",
    typ: "Brev",
    text: "Hej mormor! Tack så mycket för paketet. Den randiga {tjolen|kjolen|stavning.ljud} passar perfekt, och jag hade den på mig på {lucia firandet|luciafirandet|stavning.sarskrivning} i skolan.\n\nVi har förresten fått en {kat|katt|stavning.dubbelteckning}. Hon heter Smulan och är väldigt {busiga|busig|grammatik.kongruens}. Mamma och pappa hälsar. {Dem|De|grammatik.de-dem} längtar efter att få träffa dig i {Jul|jul|stavning.stor-bokstav}.",
  },
];

const HOG: FelsokText[] = [
  {
    id: "hog-lunchrast",
    titel: "Längre lunchrast",
    typ: "Insändare",
    text: "På vår skola är {lunch rasten|lunchrasten|stavning.sarskrivning} bara tjugo minuter lång. Det blir {stresigt|stressigt|stavning.dubbelteckning} i matsalen, och många hinner inte äta upp. Jag har {sjelv|själv|stavning.ljud} sett elever som slänger halva maten eftersom de inte hinner äta klart. Många blir {trött|trötta|grammatik.kongruens} och hungriga på eftermiddagen, särskilt på {Måndagar|måndagar|stavning.stor-bokstav} när vi har sex lektioner.\n\nJag har pratat med flera lärare, och även {dem|de|grammatik.de-dem} tycker att rasten är för kort. Rektorn säger att schemat redan är {fullt|fullt,|skiljetecken.komma} men jag tror att det går att lösa. Därför anser jag att skolan borde {förlänger|förlänga|grammatik.verbform} lunchrasten till trettio minuter.",
  },
  {
    id: "hog-morkret",
    titel: "Mörkret",
    typ: "Novellstart",
    text: "Strömmen gick klockan halv tio, och hela huset blev mörkt. Nora letade efter en ficklampa i {köks lådan|kökslådan|stavning.sarskrivning}. Då hörde hon ett dunsande ljud. Det kom från {kjällaren|källaren|stavning.ljud}. Hon ringde till sina {föräldrar|föräldrar,|skiljetecken.komma} men {dem|de|grammatik.de-dem} svarade inte. Den gamla trappan var {mörkt|mörk|grammatik.kongruens} och knarrade under fötterna. Nora {tar|tog|grammatik.tempus} ett djupt andetag och ställde foten på det första {stegget|steget|stavning.dubbelteckning}.\n\n– Är det någon där? {Viskade|viskade|stavning.stor-bokstav} hon.",
  },
  {
    id: "hog-somn",
    titel: "Varför behöver vi sova?",
    typ: "Faktatext",
    text: "Tonåringar behöver ungefär åtta till tio timmars sömn per natt. Ändå säger många tonåringar i {sverige|Sverige|stavning.stor-bokstav} att {dem|de|grammatik.de-dem} sover mindre än så. När nätterna blir {kort|korta|grammatik.kongruens} drabbas man av {sömn brist|sömnbrist|stavning.sarskrivning}. Den som sover för lite kan få svårt att {koncentrerar|koncentrera|grammatik.verbform} sig i skolan.\n\nEtt vanligt råd är att stänga av skärmen en timme innan man ska sova. Det kan vara svårt att lägga ifrån sig {mobilen|mobilen,|skiljetecken.komma} men den som gör det {komer|kommer|stavning.dubbelteckning} ofta att somna lättare.",
  },
];

export const FELSOK_NIVAER = new Set<string>(["mellanstadiet", "hogstadiet", "gymnasiet"]);

export function hamtaFelsokTexter(stadie: AgeGroup): FelsokText[] {
  if (stadie === "mellanstadiet") return MELLAN;
  if (stadie === "hogstadiet" || stadie === "gymnasiet") return HOG;
  return [];
}

export const ALLA_FELSOK_TEXTER = [...MELLAN, ...HOG];

const FEL_RE = /\{([^|}]*)\|([^|}]*)\|([^}]*)\}/g;

/** Delar upp en felsökartext i klickbara ord, mellanrum och styckebrytningar. */
export function tolkaText(text: string): Segment[] {
  const segment: Segment[] = [];
  let nr = 0;

  function lagTillVanlig(bit: string) {
    const stycken = bit.split(/\n\n/);
    stycken.forEach((st, i) => {
      if (i > 0) segment.push({ slag: "stycke" });
      for (const del of st.split(/(\s+)/)) {
        if (del === "") continue;
        if (/^\s+$/.test(del)) segment.push({ slag: "mellanrum", text: " " });
        else segment.push({ slag: "token", token: { nr: nr++, ord: del } });
      }
    });
  }

  let sist = 0;
  for (const m of text.matchAll(FEL_RE)) {
    lagTillVanlig(text.slice(sist, m.index));
    segment.push({ slag: "token", token: { nr: nr++, ord: m[1], ratt: m[2], feltyp: m[3] } });
    sist = (m.index ?? 0) + m[0].length;
  }
  lagTillVanlig(text.slice(sist));
  return segment;
}

export function felIText(text: string): Token[] {
  return tolkaText(text)
    .filter((s): s is { slag: "token"; token: Token } => s.slag === "token")
    .map((s) => s.token)
    .filter((t) => t.ratt !== undefined);
}

/** Jämför elevens rättning med facit utan hänsyn till extra mellanslag. */
export function arRattRattning(svar: string, ratt: string) {
  const norm = (s: string) => s.trim().replace(/\s+/g, " ");
  return norm(svar) === norm(ratt);
}

/** Kontroll som testerna använder: alla feltyper finns och fel ≠ rätt. */
export function valideraText(t: FelsokText): string[] {
  const problem: string[] = [];
  for (const f of felIText(t.text)) {
    if (!hamtaFeltyp(f.feltyp)) problem.push(`${t.id}: okänd feltyp ${f.feltyp}`);
    if (f.ord === f.ratt) problem.push(`${t.id}: fel och rätt är samma (${f.ord})`);
  }
  if (t.text.includes("{") && felIText(t.text).length === 0) problem.push(`${t.id}: kunde inte tolka felen`);
  return problem;
}
