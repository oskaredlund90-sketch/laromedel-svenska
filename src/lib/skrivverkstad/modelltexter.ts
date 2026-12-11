/**
 * Klickbara modelltexter till skrivverkstadens textsorter.
 * Varje stycke hör till en del av textsorten. Eleven klickar på ett stycke
 * och ser vad delen gör och vilka signalord som bär den.
 * Texterna är skrivna för högstadiet och gymnasiet.
 */

export type Farg = "sky" | "violet" | "amber" | "emerald" | "rose" | "teal";

export interface Textdel {
  id: string;
  namn: string;
  farg: Farg;
  /** Vad delen gör i texten */
  uppgift: string;
  /** Kort tips till elevens egen text */
  tips: string;
}

export interface Stycke {
  del: string;
  text: string;
  /** Ord och fraser i stycket som markeras som signalord */
  signalord?: string[];
  /** Ett stycke som ska visas som rubrik */
  rubrik?: boolean;
}

export interface Modelltext {
  slug: string;
  rubrik: string;
  /** Vilken sorts text modelltexten är, t.ex. "Insändare" */
  typ: string;
  delar: Textdel[];
  stycken: Stycke[];
}

export const MODELLTEXT_NIVAER = ["hogstadiet", "gymnasiet"] as const;

export const MODELLTEXTER: Record<string, Modelltext> = {
  "berattande-text": {
    slug: "berattande-text",
    rubrik: "Sista bussen",
    typ: "Novell",
    delar: [
      { id: "inledning", namn: "Inledning", farg: "sky", uppgift: "Börjar mitt i handlingen och presenterar huvudperson, plats och tid utan att förklara allt.", tips: "Börja i en händelse, inte med ”En dag vaknade jag”." },
      { id: "uppbyggnad", namn: "Uppbyggnad", farg: "violet", uppgift: "Problemet blir tydligt och spänningen ökar steg för steg.", tips: "Låt problemet bli lite värre för varje stycke." },
      { id: "vandpunkt", namn: "Vändpunkt", farg: "amber", uppgift: "Något oväntat händer som ändrar riktningen på berättelsen.", tips: "Vändpunkten ska överraska men ändå kännas rimlig." },
      { id: "klimax", namn: "Klimax", farg: "rose", uppgift: "Berättelsens mest spännande ögonblick. Korta meningar ger högt tempo.", tips: "Skriv kort och konkret här. Låt läsaren hålla andan." },
      { id: "avslutning", namn: "Avslutning", farg: "emerald", uppgift: "Konflikten är löst och huvudpersonen har förändrats något.", tips: "Visa förändringen i en handling eller en bild i stället för att förklara den." },
    ],
    stycken: [
      { del: "inledning", text: "Bussen svängde ut från hållplatsen precis när Sami kom runt hörnet. Han sprang så att ryggsäcken slog mot ryggen, men de röda baklyktorna försvann bort mot motorvägen. Klockan var tjugo i elva. Det var den sista bussen hem.", signalord: ["precis när", "Klockan var tjugo i elva"] },
      { del: "uppbyggnad", text: "Mobilen hade tre procent batteri kvar. Han skrev till mamma att han skulle gå, men meddelandet blev hängande med ett grått utropstecken. Sedan blev skärmen svart. Vägen hem gick genom skogen vid Lerviken, och där fanns inga gatlampor.", signalord: ["Sedan"] },
      { del: "vandpunkt", text: "Halvvägs genom skogen hörde han steg bakom sig. Han stannade. Stegen stannade också. När han till slut vände sig om stod där en liten flicka i rosa regnjacka och höll en ficklampa riktad mot marken.", signalord: ["Halvvägs", "När han till slut vände sig om"] },
      { del: "klimax", text: "– Jag har gått vilse, sa hon. Rösten skakade. Sami tittade på ficklampan, på mörkret mellan träden, på flickan. Han kunde inte lämna henne. Han tog hennes hand. De gick.", signalord: ["Han kunde inte lämna henne."] },
      { del: "avslutning", text: "När de kom fram till gatlamporna vid Ica stod en kvinna och ropade ett namn om och om igen. Flickan släppte hans hand och sprang. Sami gick resten av vägen själv. Han var inte längre rädd, och han märkte att han inte ens hade tänkt på mörkret på flera minuter.", signalord: ["När de kom fram", "inte längre"] },
    ],
  },

  "argumenterande-text": {
    slug: "argumenterande-text",
    rubrik: "Låt skolans bibliotek vara öppet efter skoltid",
    typ: "Insändare",
    delar: [
      { id: "rubrik", namn: "Rubrik", farg: "teal", uppgift: "Visar direkt vad skribenten tycker.", tips: "Skriv tesen som rubrik, gärna kort och tydlig." },
      { id: "inledning", namn: "Inledning med tes", farg: "sky", uppgift: "Ringar in frågan och säger tydligt vad skribenten vill.", tips: "Tesen ska gå att hålla med om eller vara emot." },
      { id: "argument", namn: "Argument", farg: "violet", uppgift: "Ett skäl för tesen, med exempel eller fakta som stöd.", tips: "Ett argument per stycke. Börja med en tydlig kärnmening." },
      { id: "motargument", namn: "Motargument och bemötande", farg: "amber", uppgift: "Visar att skribenten känner till den andra sidan och förklarar varför den inte väger tyngst.", tips: "Börja med ”Visserligen …” och bemöt med ”men …”." },
      { id: "avslutning", namn: "Avslutning", farg: "emerald", uppgift: "Upprepar tesen kort och uppmanar någon att göra något.", tips: "Inga nya argument här. Avsluta med en uppmaning." },
    ],
    stycken: [
      { del: "rubrik", rubrik: true, text: "Låt skolans bibliotek vara öppet efter skoltid" },
      { del: "inledning", text: "Varje dag klockan 15.30 låser någon dörren till vårt skolbibliotek. Samtidigt finns det många elever som inte har en lugn plats att göra läxor på hemma. Jag anser att skolbiblioteket ska vara öppet till klockan 18 minst tre dagar i veckan.", signalord: ["Jag anser att"] },
      { del: "argument", text: "För det första behöver många elever en lugn plats att plugga på. Alla har inte ett eget rum, och i en liten lägenhet med syskon är det svårt att koncentrera sig. I biblioteket finns bord, ström till datorn och tystnad.", signalord: ["För det första"] },
      { del: "argument", text: "Dessutom skulle fler elever läsa. Biblioteket har nya böcker som knappt lånas ut eftersom det är stängt när vi har tid. Om vi kunde gå dit i lugn och ro efter skolan skulle fler hitta något de vill läsa.", signalord: ["Dessutom", "eftersom", "Om"] },
      { del: "motargument", text: "Visserligen kostar det pengar att ha personal på plats längre. Men skolan lägger redan pengar på läxhjälp som få elever går till. Om läxhjälpen flyttade in i biblioteket skulle samma pengar räcka till båda.", signalord: ["Visserligen", "Men"] },
      { del: "avslutning", text: "Ett öppet bibliotek gör det lättare för alla elever att lyckas, inte bara för dem som har det lugnt hemma. Därför uppmanar jag rektorn att låta oss prova öppet till klockan 18 redan nästa termin.", signalord: ["Därför", "uppmanar jag"] },
    ],
  },

  kronika: {
    slug: "kronika",
    rubrik: "Jag och mina 47 flikar",
    typ: "Krönika",
    delar: [
      { id: "ingang", namn: "Ingång", farg: "sky", uppgift: "En konkret, personlig händelse som fångar läsaren.", tips: "Börja i en liten vardagssituation som andra känner igen." },
      { id: "vidgning", namn: "Vidgning", farg: "violet", uppgift: "Det personliga lyfts till något som gäller fler än skribenten.", tips: "Fråga dig själv: Vad säger min händelse om oss alla?" },
      { id: "reflektion", namn: "Reflektion", farg: "amber", uppgift: "Skribenten funderar, gärna med humor och självdistans, och kommer fram till en poäng.", tips: "Våga skämta om dig själv, men ha en allvarlig tanke i botten." },
      { id: "knorr", namn: "Knorr", farg: "emerald", uppgift: "Ett slut som knyter an till början och ger en twist.", tips: "Gå tillbaka till bilden från ingången och vänd lite på den." },
    ],
    stycken: [
      { del: "ingang", text: "I går räknade jag mina öppna flikar i webbläsaren. Det var 47 stycken. Ett recept på kladdkaka, tre olika artiklar om sömn som jag aldrig läst och ett formulär till fotbollslägret som skulle ha skickats in i september.", signalord: ["I går"] },
      { del: "vidgning", text: "Jag tror inte att jag är ensam. Vi lever med allt öppet samtidigt: chattar, flöden, läxor och notiser. Det känns som att hålla koll på allt, men egentligen gör man ingenting färdigt.", signalord: ["Jag tror inte att jag är ensam", "Vi"] },
      { del: "reflektion", text: "Kanske är flikarna ett sätt att slippa välja. Så länge något är öppet har jag inte bestämt mig för att strunta i det. Det är ganska fegt, om man tänker efter. Och ganska mänskligt.", signalord: ["Kanske", "om man tänker efter"] },
      { del: "knorr", text: "Så i kväll stänger jag allihop, utom en. Formuläret till fotbollslägret. Det är visserligen tre månader för sent, men någonstans måste man börja.", signalord: ["Så i kväll"] },
    ],
  },

  "utredande-text": {
    slug: "utredande-text",
    rubrik: "Ska skoldagen börja senare?",
    typ: "Utredande text",
    delar: [
      { id: "inledning", namn: "Inledning med frågeställning", farg: "sky", uppgift: "Presenterar ämnet och den fråga som texten ska undersöka.", tips: "Skriv frågeställningen som en tydlig fråga." },
      { id: "bakgrund", namn: "Bakgrund", farg: "teal", uppgift: "Ger fakta som läsaren behöver för att förstå frågan.", tips: "Ge bara den bakgrund läsaren behöver. Använd fakta du kan belägga med källor." },
      { id: "aspekt", namn: "Aspekt", farg: "violet", uppgift: "Undersöker frågan från en sida, på ett sakligt sätt.", tips: "Behandla olika sidor lika noggrant, utan att ta ställning." },
      { id: "slutsats", namn: "Avslutning och slutsats", farg: "emerald", uppgift: "Sammanfattar och väger ihop det som kommit fram.", tips: "Slutsatsen ska bygga på det du skrivit, inte på nya fakta." },
    ],
    stycken: [
      { del: "inledning", text: "På de flesta högstadieskolor börjar första lektionen runt klockan åtta. Vissa menar att tonåringar skulle må bättre om skoldagen började senare. Är det en bra idé att flytta skolstarten? I den här texten undersöker jag för- och nackdelar med en senare skolstart.", signalord: ["Är det en bra idé", "I den här texten undersöker jag"] },
      { del: "bakgrund", text: "Under tonåren förändras dygnsrytmen. Många tonåringar blir inte trötta förrän sent på kvällen, men måste ändå gå upp tidigt för att hinna till skolan.", signalord: ["Under tonåren"] },
      { del: "aspekt", text: "Ett skäl för en senare start är att eleverna skulle hinna sova mer. Utvilade elever har lättare att koncentrera sig, och lektionerna på morgonen skulle kunna bli mer givande.", signalord: ["Ett skäl för"] },
      { del: "aspekt", text: "Å andra sidan skulle skoldagen också sluta senare. Det kan krocka med fritidsaktiviteter, till exempel träningar som börjar direkt efter skolan. Dessutom kan det bli svårare för familjer där barnen och föräldrarna brukar lämna hemmet samtidigt.", signalord: ["Å andra sidan", "till exempel", "Dessutom"] },
      { del: "slutsats", text: "Sammanfattningsvis finns det skäl att tro att en senare start skulle ge piggare elever, men den kan också göra eftermiddagarna och familjernas vardag svårare att få ihop. En lösning kan vara att prova en senare start några dagar i veckan och sedan utvärdera resultatet.", signalord: ["Sammanfattningsvis", "men", "En lösning kan vara"] },
    ],
  },

  recension: {
    slug: "recension",
    rubrik: "Spänning i snöstorm – men slutet faller platt",
    typ: "Bokrecension",
    delar: [
      { id: "rubrik", namn: "Rubrik", farg: "teal", uppgift: "Ger en försmak av omdömet.", tips: "Rubriken kan visa både styrka och svaghet." },
      { id: "presentation", namn: "Presentation", farg: "sky", uppgift: "Berättar vad som recenseras: titel, upphov och genre.", tips: "Ta med titel, författare eller regissör och genre." },
      { id: "handling", namn: "Kort handling", farg: "violet", uppgift: "Beskriver handlingen kort, utan att avslöja slutet.", tips: "Max några meningar. Avslöja aldrig slutet." },
      { id: "vardering", namn: "Värdering med motivering", farg: "amber", uppgift: "Bedömer styrkor och svagheter och förklarar varför, med exempel.", tips: "Varje omdöme behöver ett ”eftersom” eller ett exempel." },
      { id: "betyg", namn: "Helhetsomdöme", farg: "emerald", uppgift: "Sammanfattar och säger vem verket passar för.", tips: "Avsluta med vem du rekommenderar verket till." },
    ],
    stycken: [
      { del: "rubrik", rubrik: true, text: "Spänning i snöstorm – men slutet faller platt" },
      { del: "presentation", text: "”Vita spår” är en spänningsroman för unga av den påhittade författaren Lina Ek. Boken utspelar sig under en vecka i fjällen.", signalord: ["är en spänningsroman"] },
      { del: "handling", text: "Femtonåriga Alva är på skolresa när en snöstorm stänger in klassen i en stuga. När en klasskamrat försvinner mitt i natten börjar Alva leta efter spår, och hon inser snart att någon i stugan ljuger.", signalord: ["När", "snart"] },
      { del: "vardering", text: "Det bästa med boken är stämningen. Lina Ek beskriver kylan och ljuden från stormen så att man nästan fryser när man läser. Kapitlen är korta och slutar ofta mitt i en spännande scen, vilket gör att man vill läsa vidare. Däremot känns slutet förhastat. Gåtan som byggts upp under hela boken löses på två sidor, och förklaringen kommer från en person vi knappt har träffat.", signalord: ["Det bästa med boken", "vilket gör att", "Däremot"] },
      { del: "betyg", text: "Trots det svaga slutet är ”Vita spår” en spännande bok som passar dig som gillar deckare och mysrysare. Jag ger den tre av fem stjärnor.", signalord: ["Trots", "passar dig som", "Jag ger den"] },
    ],
  },

  faktatext: {
    slug: "faktatext",
    rubrik: "Varför har vi skottår?",
    typ: "Faktatext",
    delar: [
      { id: "rubrik", namn: "Rubrik", farg: "teal", uppgift: "Talar om vad texten handlar om.", tips: "En fråga som rubrik väcker nyfikenhet." },
      { id: "ingress", namn: "Ingress", farg: "sky", uppgift: "Sammanfattar det viktigaste kort, så att läsaren vet vad som kommer.", tips: "Två–tre meningar räcker." },
      { id: "brodtext", namn: "Brödtext", farg: "violet", uppgift: "Förklarar ämnet med fakta, ett delområde per stycke.", tips: "Förklara svåra ord och ge konkreta exempel." },
      { id: "avslutning", namn: "Avslutning", farg: "emerald", uppgift: "Rundar av, gärna med en intressant detalj.", tips: "Avsluta med något läsaren kommer ihåg." },
      { id: "kallor", namn: "Källor", farg: "rose", uppgift: "Visar var fakta kommer ifrån.", tips: "Ange källorna så att läsaren kan kontrollera fakta." },
    ],
    stycken: [
      { del: "rubrik", rubrik: true, text: "Varför har vi skottår?" },
      { del: "ingress", text: "Nästan vart fjärde år får februari en extra dag. Det beror på att jordens varv runt solen inte tar exakt 365 dagar. Utan skottår skulle kalendern långsamt glida isär från årstiderna.", signalord: ["Det beror på att"] },
      { del: "brodtext", text: "Ett år är den tid det tar innan årstiderna kommer tillbaka, ungefär ett varv för jorden runt solen. Det tar ungefär 365 dagar och knappt sex timmar. De extra timmarna låter som lite, men efter fyra år har de blivit nästan ett helt dygn.", signalord: ["Ett år är"] },
      { del: "brodtext", text: "För att kalendern ska följa årstiderna lägger man därför till en dag, den 29 februari, vart fjärde år. Ett sådant år kallas skottår. Eftersom det bara är knappt sex timmar blir en hel dag vart fjärde år lite för mycket. Därför hoppar man över skottåret vid de flesta sekelskiften, till exempel år 1900 och 2100, men inte år 2000.", signalord: ["För att", "därför", "kallas", "Eftersom", "Därför"] },
      { del: "avslutning", text: "Den som föds den 29 februari har bara riktig födelsedag vart fjärde år. Många av dem firar den 28 februari eller den 1 mars de andra åren.", signalord: [] },
      { del: "kallor", text: "Källa: Nationalencyklopedin, uppslagsordet ”skottår”.", signalord: ["Källa:"] },
    ],
  },
};

export function hamtaModelltext(slug: string, niva: string): Modelltext | undefined {
  if (!(MODELLTEXT_NIVAER as readonly string[]).includes(niva)) return undefined;
  return MODELLTEXTER[slug];
}
