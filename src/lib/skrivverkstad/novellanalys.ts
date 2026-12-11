/**
 * Novellanalys steg för steg. Novellen är skriven för läromedlet.
 * Meningar anges som "stycke-mening", räknat från 0.
 */

export const NOVELL = {
  titel: "Den andra koppen",
  stycken: [
    [
      "Varje kväll klockan sju tändes lampan i fönstret mitt emot.",
      "Jonatan såg den från sitt skrivbord, där läxböckerna låg uppslagna utan att han läste i dem.",
      "I köket på andra sidan gården dukade en gammal man fram två koppar.",
      "Han satte sig vid den ena och lät den andra stå tom.",
    ],
    [
      "– Han är knäpp, sa Jonatans storebror Viktor när han såg det. – Han väntar på någon som aldrig kommer.",
      "Jonatan svarade inte.",
      "Men han började titta efter lampan varje kväll, ungefär som man tittar på klockan när man väntar på något.",
    ],
    [
      "Det var november, och gården låg mörk och blöt.",
      "Löven hade fastnat i gallret över brunnen, och vid porten stod en bortglömd cykel och rostade.",
    ],
    [
      "En tisdag tändes inte lampan.",
      "Klockan blev sju, sedan kvart över, sedan halv åtta.",
      "Fönstret mitt emot förblev svart.",
      "Jonatan reste sig så hastigt att stolen välte.",
    ],
    [
      "Porten till huset mitt emot var olåst.",
      "Han sprang uppför trapporna och ringde på dörren med namnet Berglund.",
      "Inifrån hördes en svag röst, och när han kände på handtaget var dörren öppen.",
    ],
    [
      "Mannen satt på golvet i hallen med ena handen om knät.",
      "– Jag halkade på mattan, sa han och försökte le. – Det är inte så farligt.",
      "Jonatan hjälpte honom upp på en stol och ringde efter Viktor, som kom springande och ringde till vårdcentralen.",
    ],
    [
      "Senare samma kväll, när en sjuksköterska hade tittat på knät och Viktor hade gått hem, satt Jonatan kvar i köket.",
      "Herr Berglund tände lampan och tog fram de två kopparna.",
      "– Min fru och jag drack alltid te klockan sju, sa han. – Jag har inte kunnat sluta duka för två.",
      "Han hällde upp te i den andra koppen och sköt den över bordet mot Jonatan.",
      "Den här gången var den inte tom.",
    ],
  ],
};

export interface Analyssteg {
  id: string;
  rubrik: string;
  begrepp: string;
  forklaring: string;
  fraga: string;
  alternativ: string[];
  ratt: number;
  /** Förklaring som visas efter svaret */
  aterkoppling: string;
  /** Meningar som markeras i novellen efter svaret, t.ex. "3-0" */
  markera: string[];
  oppenFraga: string;
  meningsstartare: string[];
  exempelsvar: string;
}

export const ANALYSSTEG: Analyssteg[] = [
  {
    id: "handling",
    rubrik: "Handling och vändpunkt",
    begrepp: "Vändpunkt",
    forklaring:
      "En novell är kort och handlar ofta om en enda händelse. Vändpunkten är stället där något förändras och berättelsen tar en ny riktning.",
    fraga: "Var finns novellens vändpunkt?",
    alternativ: [
      "När Viktor säger att mannen är knäpp",
      "När lampan inte tänds en tisdag",
      "När Jonatan ringer efter Viktor",
      "När herr Berglund häller upp te",
    ],
    ratt: 1,
    aterkoppling:
      "Rätt svar är att lampan inte tänds. Fram till dess har Jonatan bara tittat på håll. När lampan förblir släckt bryts mönstret, och Jonatan måste handla.",
    markera: ["3-0", "3-1", "3-2", "3-3"],
    oppenFraga: "Sammanfatta handlingen i tre meningar: början, vändpunkt och slut.",
    meningsstartare: ["I början får vi möta …", "Vändpunkten kommer när …", "I slutet …"],
    exempelsvar:
      "I början får vi möta Jonatan som varje kväll ser en gammal man duka fram två koppar. Vändpunkten kommer när lampan inte tänds och Jonatan springer över gården. I slutet häller herr Berglund upp te åt Jonatan i den kopp som alltid varit tom.",
  },
  {
    id: "miljo",
    rubrik: "Miljö och stämning",
    begrepp: "Miljöbeskrivning",
    forklaring:
      "Miljön är var och när berättelsen utspelar sig. En bra miljöbeskrivning skapar också en stämning som passar handlingen.",
    fraga: "Vilken stämning skapar beskrivningen av gården?",
    alternativ: ["Glad och sommarlik", "Dyster och övergiven", "Skräckfylld och farlig", "Neutral, den påverkar inte stämningen"],
    ratt: 1,
    aterkoppling:
      "Mörker, blöta löv och en bortglömd cykel som rostar ger en dyster känsla. Det övergivna i miljön speglar att herr Berglund är ensam.",
    markera: ["2-0", "2-1"],
    oppenFraga: "Hur hänger miljön ihop med det novellen handlar om?",
    meningsstartare: ["Novellen utspelar sig …", "Miljön känns …", "Det förstärker …"],
    exempelsvar:
      "Novellen utspelar sig en mörk novemberkväll på en innergård. Miljön känns kall och bortglömd, som den rostiga cykeln vid porten. Det förstärker känslan av att herr Berglund också har blivit bortglömd.",
  },
  {
    id: "personer",
    rubrik: "Personer och gestaltning",
    begrepp: "Gestaltning",
    forklaring:
      "Att gestalta betyder att visa hur en person är genom vad hen gör och säger, i stället för att skriva ut det direkt.",
    fraga: "Hur förstår vi att Jonatan bryr sig om mannen?",
    alternativ: [
      "Berättaren skriver att Jonatan är omtänksam",
      "Viktor säger att Jonatan bryr sig",
      "Han tittar efter lampan varje kväll och springer dit när den inte tänds",
      "Herr Berglund tackar honom",
    ],
    ratt: 2,
    aterkoppling:
      "Ingenstans står det att Jonatan bryr sig. Vi förstår det genom hans handlingar: han väntar på lampan, och stolen välter när han reser sig.",
    markera: ["1-2", "3-3", "4-1"],
    oppenFraga: "Välj Jonatan eller herr Berglund. Vad gör personen, och vad säger det om hen?",
    meningsstartare: ["Jonatan/herr Berglund …", "Det visar att …", "Ett exempel är när …"],
    exempelsvar:
      "Jonatan svarar inte när Viktor kallar mannen knäpp, men han börjar titta efter lampan varje kväll. Det visar att han är nyfiken och mer omtänksam än han säger. Ett exempel är när han reser sig så hastigt att stolen välter.",
  },
  {
    id: "perspektiv",
    rubrik: "Berättarperspektiv",
    begrepp: "Berättare",
    forklaring:
      "Berättaren är den röst som berättar historien. Det kan vara en jagberättare, eller en berättare i tredje person som följer en person eller vet vad alla tänker.",
    fraga: "Vem berättar novellen?",
    alternativ: [
      "Jonatan, som jagberättare",
      "En berättare i tredje person som följer Jonatan",
      "En allvetande berättare som vet vad alla tänker",
      "Herr Berglund",
    ],
    ratt: 1,
    aterkoppling:
      "Novellen skrivs med ”han” och vi följer Jonatan hela tiden. Vi får aldrig veta vad herr Berglund tänker förrän han säger det själv, och därför blir hemligheten om koppen spännande.",
    markera: ["0-1", "3-3", "6-0"],
    oppenFraga: "Hur hade novellen blivit om herr Berglund hade berättat den?",
    meningsstartare: ["Om herr Berglund hade berättat …", "Då hade vi vetat …", "Det hade gjort att …"],
    exempelsvar:
      "Om herr Berglund hade berättat hade vi vetat redan från början varför han dukar för två. Då hade det inte funnits något mysterium. Det hade gjort att slutet inte blev lika starkt.",
  },
  {
    id: "symbol",
    rubrik: "Symboler",
    begrepp: "Symbol",
    forklaring: "En symbol är en sak i texten som står för något mer än sig själv, till exempel en känsla eller en idé.",
    fraga: "Vad kan den andra koppen vara en symbol för?",
    alternativ: [
      "Att herr Berglund har mycket pengar",
      "Att herr Berglund är glömsk",
      "Saknaden efter hans fru och hans ensamhet",
      "Att herr Berglund tycker om te",
    ],
    ratt: 2,
    aterkoppling:
      "Den tomma koppen visar saknaden efter frun. När Jonatan får te i den i slutet visar koppen i stället att ensamheten bryts.",
    markera: ["0-2", "0-3", "6-2", "6-3", "6-4"],
    oppenFraga: "Lampan kan också vara en symbol. Vad kan den stå för?",
    meningsstartare: ["Lampan kan symbolisera …", "När lampan inte tänds …", "I slutet tänds den igen, vilket …"],
    exempelsvar:
      "Lampan kan symbolisera att herr Berglund finns och klarar sig. När lampan inte tänds förstår Jonatan att något har hänt. I slutet tänds den igen, vilket visar att det finns hopp och att han inte längre är ensam.",
  },
  {
    id: "tema",
    rubrik: "Tema och budskap",
    begrepp: "Tema",
    forklaring:
      "Temat är det novellen handlar om på djupet, bortom själva handlingen. Budskapet är det läsaren kan ta med sig.",
    fraga: "Vilket tema passar bäst?",
    alternativ: [
      "Ensamhet och att se andra människor",
      "Bråk mellan syskon",
      "Att man ska lyda vuxna",
      "Ett brott som ska lösas",
    ],
    ratt: 0,
    aterkoppling:
      "Novellen handlar om en ensam man och om en tonåring som väljer att se honom. Budskapet kan vara att små handlingar kan bryta någons ensamhet.",
    markera: ["1-0", "6-2", "6-4"],
    oppenFraga: "Vad tror du att novellen vill säga? Motivera med något ur texten.",
    meningsstartare: ["Ett tema i novellen är …", "Det märks när …", "Jag tror att novellen vill säga att …"],
    exempelsvar:
      "Ett tema i novellen är ensamhet. Det märks när herr Berglund berättar att han inte har kunnat sluta duka för två. Jag tror att novellen vill säga att man inte ska döma andra, som Viktor gör, utan försöka förstå dem.",
  },
];
