/**
 * "Visa, berätta inte" – gestaltningsträning i två delar:
 * 1. Sortera: visar eller berättar meningen?
 * 2. Skriv om: gör en berättande mening gestaltande och jämför med exempel.
 */

export interface Sorteringsmening {
  text: string;
  visar: boolean;
  forklaring: string;
}

export const SORTERING: Sorteringsmening[] = [
  { text: "Hon var arg.", visar: false, forklaring: "Känslan skrivs ut direkt med ordet ”arg”." },
  { text: "Hon smällde igen skåpdörren så att hela korridoren tystnade.", visar: true, forklaring: "Vi förstår att hon är arg genom vad hon gör." },
  { text: "Det var kallt ute.", visar: false, forklaring: "Kylan konstateras bara." },
  { text: "Andedräkten blev till små moln, och fingrarna gick inte att böja.", visar: true, forklaring: "Kylan märks genom kroppen och det man ser." },
  { text: "Elias var nervös inför provet.", visar: false, forklaring: "Ordet ”nervös” berättar känslan." },
  { text: "Elias trummade med pennan mot bänken och tittade på klockan för tionde gången innan provet började.", visar: true, forklaring: "Nervositeten visas i handlingar som läsaren känner igen." },
  { text: "Mormor var glad att se oss.", visar: false, forklaring: "”Glad” berättar känslan direkt." },
  { text: "Mormor stod redan i dörren och vinkade med båda armarna innan bilen hade stannat.", visar: true, forklaring: "Glädjen syns i vad hon gör." },
];

export interface Omskrivning {
  id: string;
  berattar: string;
  /** Ledtrådar som hjälper eleven att visa i stället */
  ledtradar: string[];
  exempel: { niva: string; text: string }[];
}

export const OMSKRIVNINGAR: Omskrivning[] = [
  {
    id: "arg",
    berattar: "Hon var arg.",
    ledtradar: ["Vad gör händerna?", "Hur låter rösten?", "Vad gör hon med saker runt omkring sig?"],
    exempel: [
      { niva: "Ett första steg", text: "Hon knöt nävarna och tittade bort." },
      { niva: "Utvecklat", text: "Hon knöt nävarna så hårt att knogarna vitnade. – Fint, sa hon utan att titta upp." },
      { niva: "Med flera sinnen", text: "Hon knöt nävarna så hårt att knogarna vitnade. Pennan i hennes hand knäcktes med ett torrt knak. – Fint, sa hon, och rösten var alldeles för lugn." },
    ],
  },
  {
    id: "radd",
    berattar: "Han var rädd.",
    ledtradar: ["Vad händer i kroppen?", "Vad hör han?", "Vad gör han – eller vågar han inte göra?"],
    exempel: [
      { niva: "Ett första steg", text: "Han stod alldeles stilla och lyssnade." },
      { niva: "Utvecklat", text: "Han höll andan och lyssnade. Hjärtat dunkade så hårt att det kändes i halsen." },
      { niva: "Med flera sinnen", text: "Han höll andan. Någonstans i mörkret knarrade en golvplanka, och hjärtat dunkade så hårt att det kändes i halsen. Handen på dörrhandtaget var svettig." },
    ],
  },
  {
    id: "trott",
    berattar: "Jag var jättetrött.",
    ledtradar: ["Hur känns ögonen och kroppen?", "Vad orkar du inte göra?", "Vad händer runt omkring dig som du missar?"],
    exempel: [
      { niva: "Ett första steg", text: "Jag gäspade hela lektionen." },
      { niva: "Utvecklat", text: "Jag gäspade så stort att det knakade i käken. Bokstäverna i boken flöt ihop till grå streck." },
      { niva: "Med flera sinnen", text: "Bokstäverna i boken flöt ihop till grå streck, och lärarens röst lät som en radio i ett annat rum. Jag vaknade av att pannan slog i bänken." },
    ],
  },
  {
    id: "lycklig",
    berattar: "Vi var lyckliga.",
    ledtradar: ["Vad gör personerna?", "Vad hör man?", "Vilken liten detalj visar stämningen?"],
    exempel: [
      { niva: "Ett första steg", text: "Vi skrattade hela vägen hem." },
      { niva: "Utvecklat", text: "Vi skrattade så mycket att vi fick stanna och luta oss mot ett staket." },
      { niva: "Med flera sinnen", text: "Vi skrattade så mycket att vi fick stanna och luta oss mot ett staket. Glassen rann ner över fingrarna, men ingen av oss brydde sig." },
    ],
  },
  {
    id: "ensam",
    berattar: "Hon kände sig ensam i den nya skolan.",
    ledtradar: ["Var sitter hon?", "Vad gör de andra?", "Vad låtsas hon göra?"],
    exempel: [
      { niva: "Ett första steg", text: "Hon åt lunch vid ett tomt bord." },
      { niva: "Utvecklat", text: "Hon åt lunch vid ett tomt bord och låtsades läsa något viktigt på mobilen." },
      { niva: "Med flera sinnen", text: "Runt omkring henne skrapade stolar och skratt studsade mellan borden. Hon åt vid ett tomt bord och scrollade i samma flöde för tredje gången, som om det var något viktigt." },
    ],
  },
];

export const SJALVKOLL = [
  "Jag har tagit bort känsloordet (arg, rädd, glad …).",
  "Läsaren förstår ändå känslan.",
  "Jag visar med kroppen, en handling eller en replik.",
  "Jag använder minst ett sinne: syn, hörsel, lukt, smak eller känsel.",
];
