/**
 * Byggstenar till novellgeneratorn i skrivverkstaden.
 * Eleven slumpar fram en skrivimpuls. Högre nivå ger fler och svårare krav.
 */

export type Niva = "grund" | "utmaning" | "expert";

export interface Kategori {
  id: string;
  namn: string;
  /** Från vilken nivå kategorin visas */
  fran: Niva;
  /** Kort hjälptext om hur byggstenen kan användas */
  hjalp: string;
  alternativ: string[];
}

export const NIVAER: { id: Niva; namn: string; beskrivning: string; ord: string }[] = [
  { id: "grund", namn: "Grund", beskrivning: "Miljö, huvudperson och problem", ord: "250–400 ord" },
  { id: "utmaning", namn: "Utmaning", beskrivning: "Lägg till ett föremål, en vändpunkt och en inledningsteknik", ord: "400–600 ord" },
  { id: "expert", namn: "Expert", beskrivning: "Lägg till berättarperspektiv och ett särskilt skrivkrav", ord: "500–800 ord" },
];

const ORDNING: Niva[] = ["grund", "utmaning", "expert"];

export function synligPa(k: Kategori, niva: Niva) {
  return ORDNING.indexOf(niva) >= ORDNING.indexOf(k.fran);
}

export const KATEGORIER: Kategori[] = [
  {
    id: "miljo",
    namn: "Miljö",
    fran: "grund",
    hjalp: "Beskriv platsen med minst två sinnen: vad hörs, luktar eller känns?",
    alternativ: [
      "en tom simhall en kväll i november",
      "ett nattåg mellan Stockholm och Kiruna",
      "en övergiven nöjespark utanför stan",
      "skolans källare under ett strömavbrott",
      "en fjällstuga när snöstormen slår till",
      "ett tak högt över en storstad",
      "en loppis som bara har öppet en dag om året",
      "en liten ö i skärgården där färjan slutat gå",
      "väntrummet på ett sjukhus klockan tre på natten",
      "en fotbollsplan i ösregn",
      "en hiss som har stannat mellan två våningar",
      "mormors trädgård i augusti",
    ],
  },
  {
    id: "huvudperson",
    namn: "Huvudperson",
    fran: "grund",
    hjalp: "Visa hur personen är genom vad hen gör och säger, inte bara genom adjektiv.",
    alternativ: [
      "en fjortonåring som aldrig säger nej till någon",
      "en målvakt som inte har släppt in ett mål på hela säsongen",
      "en tjej som samlar på andras borttappade saker",
      "en kille som just har flyttat och inte känner någon",
      "en äldre granne som alla tror är sur",
      "en tvilling som alltid blir förväxlad",
      "en elev som är bäst i klassen men i hemlighet rädd för att misslyckas",
      "en youtuber med 37 följare",
      "en storasyster som måste passa sin lillebror hela sommaren",
      "en vaktmästare som vet allt om skolan",
    ],
  },
  {
    id: "problem",
    namn: "Problem",
    fran: "grund",
    hjalp: "Problemet driver berättelsen framåt. Låt det bli värre innan det blir bättre.",
    alternativ: [
      "huvudpersonen har råkat skicka ett meddelande till fel person",
      "huvudpersonen hittar ett brev som inte var menat för hen",
      "huvudpersonen har lovat något som är omöjligt att hålla",
      "huvudpersonen måste välja mellan två vänner",
      "huvudpersonen har tappat bort något som tillhör någon annan",
      "huvudpersonen är den enda som vet sanningen om vad som hände",
      "huvudpersonen blir anklagad för något hen inte har gjort",
      "huvudpersonen måste ta sig hem utan mobil och pengar",
      "huvudpersonen får veta att familjen ska flytta om en vecka",
      "huvudpersonen har gått med på en utmaning hen ångrar",
    ],
  },
  {
    id: "foremal",
    namn: "Föremål",
    fran: "utmaning",
    hjalp: "Föremålet ska spela roll i handlingen. Låt det dyka upp minst två gånger.",
    alternativ: [
      "en nyckel utan lås",
      "ett gammalt polaroidfoto",
      "en röd vante",
      "en karta ritad för hand",
      "en mobil med en enda kontakt",
      "en biljett till en konsert som redan har varit",
      "ett halsband med en inristad bokstav",
      "en kompass som inte pekar mot norr",
    ],
  },
  {
    id: "vandpunkt",
    namn: "Vändpunkt",
    fran: "utmaning",
    hjalp: "Vändpunkten ändrar riktningen på berättelsen. Placera den någonstans efter mitten.",
    alternativ: [
      "någon som verkade vara en fiende visar sig vilja hjälpa",
      "huvudpersonen inser att hen själv orsakade problemet",
      "en hemlighet avslöjas av misstag",
      "det som såg ut som en olycka var planerat",
      "en person som försvann dyker plötsligt upp igen",
      "huvudpersonen får en chans att göra om ett val",
      "vädret slår om och allt måste ändras",
      "någon ljuger, och huvudpersonen kommer på det",
    ],
  },
  {
    id: "inledning",
    namn: "Inledningsteknik",
    fran: "utmaning",
    hjalp: "Den första meningen avgör om läsaren vill fortsätta.",
    alternativ: [
      "börja mitt i handlingen (in medias res)",
      "börja med en replik",
      "börja med ett ljud",
      "börja med en fråga till läsaren",
      "börja med en stämningsfull miljöbeskrivning",
      "börja med en mening som slutar med en överraskning",
    ],
  },
  {
    id: "perspektiv",
    namn: "Berättarperspektiv",
    fran: "expert",
    hjalp: "Håll dig till samma perspektiv genom hela novellen.",
    alternativ: [
      "jagberättare – huvudpersonen berättar själv",
      "tredje person – vi följer bara huvudpersonens tankar",
      "berättelsen berättas av en bifigur som ser allt hända",
      "allvetande berättare som vet vad alla tänker",
      "du-form – läsaren blir huvudpersonen",
    ],
  },
  {
    id: "krav",
    namn: "Skrivkrav",
    fran: "expert",
    hjalp: "Kravet ska märkas i texten, men det får inte ta över berättelsen.",
    alternativ: [
      "använd en tillbakablick",
      "hela novellen utspelar sig under en enda timme",
      "slutet ska vara öppet",
      "låt ett återkommande ljud bli en symbol",
      "minst en tredjedel av texten ska vara dialog",
      "använd inga känsloord – visa känslorna i stället",
      "börja och sluta på samma plats",
      "skriv i presens",
    ],
  },
];

export const CHECKLISTA: Record<Niva, string[]> = {
  grund: [
    "Inledningen väcker nyfikenhet.",
    "Det framgår var och när berättelsen utspelar sig.",
    "Problemet blir tydligt tidigt.",
    "Spänningen ökar fram till klimax.",
    "Slutet knyter ihop berättelsen.",
  ],
  utmaning: [
    "Föremålet spelar roll för handlingen.",
    "Vändpunkten ändrar riktning men känns rimlig.",
    "Jag har använt inledningstekniken.",
    "Jag har gestaltat minst en känsla i stället för att skriva ut den.",
  ],
  expert: [
    "Perspektivet är detsamma genom hela texten.",
    "Skrivkravet märks i texten.",
    "Jag har varierat meningarnas längd för att styra tempot.",
  ],
};
