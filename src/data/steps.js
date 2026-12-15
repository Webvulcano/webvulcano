// A folyamat 4 lépése — a főoldali Folyamat szekció és a /folyamat/[slug] aloldalak közös forrása.
// Csak valós állítások (brand-context + eddigi copy): nincs kitalált határidő, körszám, ügyfélportál.
// titleLines / outputsTitle: kézi sortörés a görgetésre feltöltődő címekhez (ScrollFill).

const NB = " ";

export const steps = [
  {
    slug: "kuldj-infot",
    title: "Küldj pár infót",
    short:
      "Pár kérdés a vállalkozásodról a lenti űrlapon: mivel foglalkozol, kik az ügyfeleid, mit szeretnél elérni. Két perc az egész.",
    teaser: "Két perc az űrlapon, és tudom, kinek, miért és mit építünk.",
    description:
      "Az első lépés: pár kérdés a vállalkozásodról. Két perc kitölteni, és 24 órán belül személyesen visszajelzek.",
    lead: `Minden jó weboldal néhány jó kérdéssel kezdődik. Két perc az űrlapon, és már tudom, kinek, miért és mit építünk – 24${NB}órán belül személyesen visszajelzek.`,
    outputsTitle: ["Tiszta", "kiindulás."],
    outputs: [
      "Rögzített cél: mit kell elérnie az oldalnak – hívás, foglalás vagy üzenet",
      "Kép a vállalkozásodról és arról, kik az ügyfeleid",
      "A mostani oldalad átnézése, ha van",
      `Személyes visszajelzés 24${NB}órán belül`,
    ],
    details: [
      {
        titleLines: ["Rövid űrlap,", "nem kérdőív"],
        paragraphs: [
          "Csak azt kérdezem, ami tényleg kell: mivel foglalkozol, kik az ügyfeleid, és mit szeretnél, hogy a weboldal elérjen. Nem kell hozzá időpont, sem hosszú egyeztetés.",
          "Ha van már anyagod – logó, képek, régi szövegek –, azt is jelezheted, de nem feltétel. Ami hiányzik, azt együtt pótoljuk.",
        ],
      },
      {
        titleLines: ["Megnézem,", "hol tartasz most"],
        paragraphs: [
          "Ha van weboldalad, átnézem, mi működik és mi nem: milyen gyorsan tölt be, hogyan mutat mobilon, és hol akad el a látogató, mielőtt felvenné veled a kapcsolatot.",
          "Ha még nincs oldalad, azt nézem meg, hogyan mutatkoznak be a versenytársaid – és hol lehet őket jobban csinálni.",
        ],
      },
      {
        titleLines: ["Egy cél,", "amit mérni lehet"],
        paragraphs: [
          "Eldöntjük, mit tekintünk sikernek: hívást, foglalást vagy üzenetet. Ez lesz az a szám, amire az egész oldal épül.",
          "Később az analytics pontosan ezt méri – így nem érzésre, hanem számokból látod, hogy megérte-e.",
        ],
      },
    ],
  },
  {
    slug: "arajanlat",
    title: "Árajánlat",
    short:
      "Írásos árajánlatot küldök: mit tartalmaz az oldal, és mikor készül el.",
    teaser: "Írásban látod, mit tartalmaz az oldal, és mikor készül el.",
    description:
      "Írásos árajánlat: pontos tartalom, ütemezés, karbantartás.",
    lead: "Írásos árajánlatot kapsz. Pontosan látod, mit tartalmaz – és azt is, mit nem.",
    outputsTitle: ["Minden", "írásban."],
    outputs: [
      "Pontos lista arról, mit tartalmaz az oldal",
      "Ütemezés: mikor mi készül el",
      "Mit tartalmaz a karbantartás",
    ],
    details: [
      {
        titleLines: ["Pontosan tudod,", "mit kapsz"],
        paragraphs: [
          "Az ajánlatban benne van, milyen részekből áll az oldal, milyen funkciókat kap, és ki írja a szövegeket. Ami nincs benne, azt is leírom.",
        ],
      },
      {
        titleLines: ["Ütemezés, amivel", "tervezni tudsz"],
        paragraphs: [
          "Az elkészülés ideje a mérettől függ, és attól, milyen gyorsan érkeznek tőled az infók és a képek.",
          "A pontos ütemezést az ajánlatban rögzítem, hogy előre tudj tervezni – például egy kampánnyal vagy egy szezonkezdettel.",
        ],
      },
      {
        titleLines: ["Utána sem", "maradsz egyedül"],
        paragraphs: [
          "A karbantartásban benne van a hosting, a frissítések, a kisebb módosítások, a Google Cégprofilod gondozása és egy havi jelentés.",
          "Ha később nagyobb bővítés kell – új aloldal, új funkció –, arra külön ajánlatot adok.",
        ],
      },
    ],
  },
  {
    slug: "kivitelezes",
    title: "Fejlesztés",
    short:
      "Szöveg, design, fejlesztés – mindent én intézek. Menet közben látod a haladást, és bármikor szólhatsz, ha valamit másképp szeretnél.",
    teaser: "Szöveg, design, fejlesztés – egy kézben, nálam.",
    description:
      "Szövegírás, egyedi design és gyors, mobilbarát fejlesztés egy kézben. Te a végeredményt látod, meg a beérkező hívásokat.",
    lead: "Szöveg, design, fejlesztés – mindent én intézek. Te a végeredményt látod, meg a beérkező hívásokat.",
    outputsTitle: ["Minden", "egy kézben."],
    outputs: [
      "Megírt, érdeklődőkre optimalizált szövegek",
      "Egyedi design, a vállalkozásodra szabva",
      "Gyors, mobilbarát oldal modern alapokon (Next.js)",
      "Alap SEO: meta-adatok, tiszta szerkezet, gyors betöltés",
    ],
    details: [
      {
        titleLines: ["A te ügyfeled", "nyelvén"],
        paragraphs: [
          "A szövegeket én írom, az együtt egyeztetett irány alapján. Nem szakszavakkal, hanem úgy, ahogy az ügyfeled keres és gondolkodik.",
          "Minden cím és gomb egy kérdésre felel: miért nálad, és miért most vegye fel veled a kapcsolatot.",
        ],
      },
      {
        titleLines: ["Design, ami", "bizalmat kelt"],
        paragraphs: [
          "Az első benyomás pár másodperc alatt eldől. A design azt a minőséget mutatja, amit a munkádban is nyújtasz.",
          "Nem sablonból dolgozom: a színek, a betűk és a képek a te vállalkozásodhoz igazodnak – mobilon és számítógépen is.",
        ],
      },
      {
        titleLines: ["Kód, ami", "nem lassít"],
        paragraphs: [
          "Két évig banki rendszereken dolgoztam fejlesztőként – ott a hibának nincs helye. Ugyanezzel a precizitással építem a te oldaladat.",
          "Modern alapokon (Next.js) készül, ezért gyorsan betölt. A türelmetlen látogató nem kattint el, és a Google is jobban szereti.",
        ],
      },
    ],
  },
  {
    slug: "elesites-karbantartas",
    title: "Élesítés és karbantartás",
    short: `Élesítjük az oldalt, bekötöm az analyticset, és onnantól figyelem. Átnézzük a Google Cégprofilodat, és megnézzük, hogyan szerezhetnél több értékelést.`,
    teaser: "Élő oldal, csatolt analytics – és nem maradsz magadra.",
    description:
      "Élesítés, csatolt analytics és folyamatos karbantartás. Számokban látod, mit hoz a weboldalad.",
    lead: "Élesítjük az oldalt, bekötöm az analyticset, és onnantól figyelem. Számokban látod, mit hoz a weboldalad.",
    outputsTitle: ["Számokban látod,", "mit hoz."],
    outputs: [
      "Élő oldal a saját domaineden",
      "Csatolt analytics: látogatók, források, érdeklődők",
      "Google Cégprofil átnézése és rendbetétele",
      "Terv, hogyan szerezz több Google-értékelést",
      "Hosting, frissítések, kisebb módosítások",
    ],
    details: [
      {
        titleLines: ["Élesítés", "gond nélkül"],
        paragraphs: [
          "Az oldal kiszolgálását én intézem, tárhellyel nem kell foglalkoznod. Ha még nincs domain neved, segítek beszerezni.",
          "Élesítés előtt végigpróbálom az oldalt telefonon és számítógépen is, hogy az első látogatód már a kész, működő verziót lássa.",
        ],
      },
      {
        titleLines: ["Számok,", "nem érzések"],
        paragraphs: [
          "Az analytics megmutatja, hány látogatód volt, honnan érkeztek, és hányan vették fel veled a kapcsolatot.",
          "Így feketén-fehéren látod, mit hoz az oldal – és azt is, hol érdemes még javítani rajta.",
        ],
      },
      {
        titleLines: ["Google Cégprofil", "és értékelések"],
        paragraphs: [
          "Átnézzük a Google Cégprofilodat: stimmelnek-e az adatok, a nyitvatartás, a kategóriák és a képek, és ugyanazt mondja-e, mint a weboldalad.",
          "Megnézzük, hogyan szerezhetnél több értékelést a vállalkozásodnak – mert aki a Google-ben rád talál, először a csillagokat nézi.",
        ],
      },
      {
        titleLines: ["Folyamatos", "karbantartás"],
        paragraphs: [
          `A karbantartásban benne vannak a frissítések és a kisebb módosítások (például a nyitvatartás, az árak vagy a képek cseréje), a Google Cégprofilod gondozása, és minden hónapban kapsz egy rövid jelentést: hány látogatód volt, és hányan kerestek meg.`,
          "Nem hagylak magadra az átadás után: ha valami változik a vállalkozásodban, az oldalad is követi.",
        ],
      },
    ],
  },
];

export function slugify(str) {
  return str
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const stepPath = (slug) => `/folyamat/${slug}`;

export function getStep(slug) {
  const index = steps.findIndex((s) => s.slug === slug);
  if (index === -1) return null;
  return { step: steps[index], index, next: steps[index + 1] ?? null };
}
