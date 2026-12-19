/* Fallakte G-10 – Inhalte. Der Fall ist frei erfunden (eigener Text). */
const FALL = {
  titel: "Der verschwundene Herbarbogen",
  akte: "AKTE G-10",
  stundenfrage: "Wie können genetische Spuren einen Täter überführen?",
  intro: "Bei der Abendveranstaltung zur Eröffnung der Wanderausstellung „Code des Lebens“ in unserer Schule wurde aus der Biologie-Sammlung ein wertvoller Herbarbogen gestohlen: getrocknete Erbsenpflanzen, angeblich aus dem Klostergarten von Gregor Mendel. Um 19:41 Uhr ging die Glasvitrine zu Bruch. Am Tatort wurden mehrere Spuren gesichert. Drei Personen hatten Zugang zur Sammlung – und alle drei hatten einen Grund. Außerdem waren über zwanzig Gäste im Haus. Ihr seid das Ermittlungsteam der Spurensicherung."
};

const TEAMS = [
  {n:1,sym:"🔬",name:"Mikroskop"},{n:2,sym:"🧪",name:"Reagenzglas"},{n:3,sym:"🧬",name:"Doppelhelix"},
  {n:4,sym:"🔎",name:"Lupe"},{n:5,sym:"🧫",name:"Petrischale"},{n:6,sym:"🫛",name:"Erbse"},
  {n:7,sym:"🩸",name:"Blutstropfen"},{n:8,sym:"🧤",name:"Handschuh"}
];

/* Fundorte außerhalb des Raums */
const ORTE = {
  sani:{id:"sani",name:"Saniraum",wo:"Tür des Saniraums",ic:"🩹",code:"PLASMA"},
  klasse:{id:"klasse",name:"Klassenraum",wo:"Tür des Klassenraums eurer Lehrkraft",ic:"🚪",code:"ZENTROMER"},
  obs:{id:"obs",name:"Oberstufenbüro",wo:"Tür des Oberstufenbüros",ic:"🗂️",code:"KONDUKTORIN"}
};
const PULT_CODE = "SPEICHEL";

const VERDAECHTIGE = [
  {id:"A",name:"Dr. Jana Brandt",alter:41,rolle:"Kuratorin der Wanderausstellung",farbe:"#a0526d",
   fakten:["hat die Vitrine um 18 Uhr als Letzte geöffnet","lange dunkle Haare","<b>Motiv?</b> Ihr Museum steckt in Geldnot – der Bogen ist mit 80 000 € versichert","Blutgruppe laut Blutspendeausweis: AB","gab freiwillig eine DNA-Probe ab"]},
  {id:"B",name:"Tobias Wendt",alter:34,rolle:"Techniker, hat die Vitrinen aufgebaut",farbe:"#4f7a5a",
   fakten:["besitzt einen Schlüssel zur Sammlung","um 19:30 Uhr im Flur gesehen","<b>Motiv?</b> wurde von der Ausstellungsfirma gekündigt: „Die werden sich noch wundern.“","Blutgruppe unbekannt; Eltern: Mutter A, Vater B","gab freiwillig eine DNA-Probe ab"]},
  {id:"C",name:"Mika Hoffmann",alter:27,rolle:"Fotograf für den Ausstellungskatalog",farbe:"#3d5f8f",
   fakten:["fotografierte den ganzen Abend – Lücke von 19:36 bis 19:48 Uhr","<b>Motiv?</b> hohe Schulden; schickte Fotos des Bogens vorab an Sammler","Blutgruppe unbekannt; Eltern: Mutter A, Vater 0","gab freiwillig eine DNA-Probe ab"]}
];
const LEON = {id:"D",name:"Leon Petersen",alter:52,rolle:"Sammler historischer Naturkunde-Objekte, Gast",farbe:"#7a5a3a",
  fakten:["wollte den Herbarbogen kaufen – abgelehnt","Blutgruppe unbekannt; laut seiner Schwester: Mutter A, Vater B","verweigert eine DNA-Probe"]};

/* Gästeliste (Auszug) und Fotoprotokoll aus Mika Hoffmanns Kamera – Kapitel 3 */
const GAESTE = [
  {name:"Barış Kaya",alter:49,info:"Elternvertreter, hielt um 19:40 Uhr ein Grußwort in der Aula"},
  {name:"Sabine Lorenz",alter:52,info:"Stadträtin"},
  {name:"Leon Petersen",alter:52,info:"Sammler historischer Naturkunde-Objekte"},
  {name:"Jonas Mertens",alter:48,info:"Journalist der Lokalzeitung"},
  {name:"Klaus Dietrich",alter:67,info:"Vorsitzender des Fördervereins"}
];
const FOTOS = [
  {t:"19:22",txt:"Buffet: L. Petersen und J. Mertens im Gespräch, beide mit Sektglas. Petersens Hände ohne Verband."},
  {t:"19:31",txt:"Aula: Dr. J. Brandt am Rednerpult, im Publikum K. Dietrich und S. Lorenz."},
  {t:"19:35",txt:"Flur vor der Sammlung: T. Wendt mit Werkzeugkoffer auf dem Weg zum Ausgang."},
  {t:"(19:36–19:48)",txt:"– keine Fotos (Akkuwechsel, sagt Mika Hoffmann) –"},
  {t:"19:40",txt:"Aula: B. Kaya beim Grußwort am Mikrofon (Foto eines Gastes, Zeitstempel geprüft)."},
  {t:"19:55",txt:"Buffet: J. Mertens (Notizblock, Hände unverletzt) interviewt K. Dietrich. Im Hintergrund L. Petersen – rechter Zeigefinger mit Pflaster, trägt eine graue Kapuzenjacke über dem Arm."}
];

/* Sprachnachrichten (eigene Texte) */
const AUDIO = {
  briefing:{who:"Kommissarin R. Albers",meta:"Sprachnachricht · Kriminalkommissariat",voice:"f",pitch:0.95,rate:1.0,
    text:"Hallo Team, hier spricht Kommissarin Albers. Gestern Abend, um 19 Uhr 41, ist in eurer Schule die Vitrine in der Biologie-Sammlung zu Bruch gegangen. Der Herbarbogen mit Mendels Erbsenpflanzen ist weg. Am Tatort haben wir mehrere Spuren gesichert: Blut an einer Scherbe, zwei Haare und einen Fingerabdruck. Drei Personen hatten Zugang zur Sammlung, und jede von ihnen hatte einen Grund. Hört euch die Verhöre genau an. Ich brauche eine Beweiskette, die vor Gericht hält. Eine einzelne Spur reicht nicht."},
  lindner:{who:"Frau Lindner",meta:"Zeugin · Reinigungsdienst · 19:43 Uhr",voice:"f",pitch:1.15,rate:1.05,
    text:"Also, ich war im ersten Stock am Putzen. Kurz nach halb acht hat es laut geklirrt, so richtig Glas. Dann ist jemand an mir vorbeigerannt, graue Kapuzenjacke, Kapuze auf. Das Gesicht hab ich nicht gesehen. Ob Mann oder Frau? Ehrlich, ich weiß es nicht. Das ging so schnell."},
  sani:{who:"Schulsanitätsdienst",meta:"Zeuge · Sanitäter vom Dienst (Q2) · 19:52 Uhr",voice:"m",pitch:1.1,rate:1.08,
    text:"Kurz vor acht kam ein Mann zum Saniraum. So um die fünfzig, graue Haare. Er hatte eine Schnittwunde am Zeigefinger, sah aus wie von Glas. Er meinte, ihm sei am Buffet ein Sektglas zerbrochen. Ich hab ihm zwei Pflaster hingehalten, ein rotes und ein grünes. Er sagt: Das grüne bitte. Und dann nimmt er das rote. Der hat das echt nicht gemerkt."},
  brandt:{who:"Dr. Jana Brandt",meta:"Verhör · Verdächtige A",voice:"f",pitch:1.0,rate:1.0,
    text:"Ja, ich habe die Vitrine um sechs noch einmal geöffnet, um den Bogen gerade zu legen. Natürlich finden Sie dort meine Spuren. Ab halb acht war ich in der Aula und habe die Eröffnungsrede gehalten. Die Versicherung? Jede Ausstellung ist versichert. Dass mein Museum Geld braucht, ist kein Geheimnis. Aber deshalb stehle ich doch nicht mein eigenes Ausstellungsstück."},
  wendt:{who:"Tobias Wendt",meta:"Verhör · Verdächtiger B",voice:"m",pitch:0.95,rate:1.05,
    text:"Ich hab die Vitrinen um sechs fertig gehabt. Um halb acht war ich noch mal im Flur, ich hatte meinen Werkzeugkoffer vergessen. Ja, ich hab einen Schlüssel. Und ja, die haben mich rausgeworfen, und ich war sauer. Aber ich bin doch nicht blöd. Ach, und bevor Sie fragen: Mein Vater ist rot-grün-blind. Ich nicht, ich sehe alle Farben ganz normal."},
  hoffmann:{who:"Mika Hoffmann",meta:"Verhör · Verdächtiger C",voice:"m",pitch:1.05,rate:1.1,
    text:"Zwischen halb acht und kurz vor acht? Da hab ich den Akku gewechselt und geraucht, draußen. Allein, ja. Die Fotos an die Sammler waren Werbung für den Katalog, das ist mein Job. Und die Schulden gehen Sie nichts an. Rot und Grün kann ich übrigens nicht gut unterscheiden, wie meine Mutter. Deshalb fotografiere ich am liebsten schwarz-weiß."},
  labor1:{who:"DNA-Labor",meta:"Sprachnachricht · Labor der Spurensicherung",voice:"f",pitch:1.0,rate:1.0,
    text:"Hallo Team, hier das DNA-Labor. Aus der Blutspur an der Scherbe konnten wir einen Einzelstrang eines kurzen DNA-Abschnitts lesen. Ergänzt bitte den Gegenstrang. A passt zu T, G passt zu C. Danach vergleicht ihr ihn mit den Proben der drei Verdächtigen. Aber Vorsicht: Ein kurzer Abschnitt allein ist noch kein Beweis."},
  labor2:{who:"DNA-Labor",meta:"Sprachnachricht · So funktioniert der genetische Fingerabdruck",voice:"f",pitch:1.0,rate:0.95,
    text:"Jetzt wird es spannend: der genetische Fingerabdruck. Wir haben bei allen Proben dieselben drei DNA-Abschnitte vervielfältigt. Diese Abschnitte sind bei jedem Menschen unterschiedlich lang. Die Proben kommen in die Taschen des Gels. Dann schalten wir den Strom ein. DNA ist negativ geladen und wandert deshalb zum Pluspol. Kurze Stücke kommen durch das Gel schneller voran als lange. Am Ende vergleicht ihr die Banden. Nur wenn alle Banden auf derselben Höhe liegen, stammen zwei Proben von derselben Person. Übrigens: Wir haben auch eine Ausschlussprobe dazugenommen."},
  hund:{who:"Hundestaffel",meta:"Funkspruch · 20:05 Uhr",voice:"m",pitch:0.95,rate:1.0,
    text:"Zentrale, hier Hundestaffel. Der Hund hat die Spur vom Tatort über den Flur aufgenommen. Er hat an drei Stellen angeschlagen: am Saniraum, an einem Klassenraum und am Oberstufenbüro. Wir haben die Stellen markiert. Die Spurensicherung soll sich das ansehen. Ende."},
  zwischen:{who:"Kommissarin R. Albers",meta:"Sprachnachricht · Zwischenstand",voice:"f",pitch:0.95,rate:1.0,
    text:"Zwischenstand, Team. Ihr habt ein Täterprofil erstellt. Aber passt es wirklich zu einem unserer drei Verdächtigen? Ich habe euch die Gästeliste und die Fotos aus Mika Hoffmanns Kamera in die Akte gelegt. Außerdem haben wir auf dem Handy von Frau Brandt eine interessante Nachricht gefunden. Seht euch das genau an."},
  mailbox:{who:"Mailbox Dr. J. Brandt",meta:"Gesicherte Sprachnachricht · vor 6 Tagen · Absender: L. Petersen",voice:"m",pitch:0.75,rate:0.95,
    text:"Frau Brandt, Petersen hier. Mein Angebot steht. Zwanzigtausend Euro für den Herbarbogen. Bar. Überlegen Sie es sich gut. Es wäre doch schade, wenn so ein Stück in einem Archiv verstaubt, statt bei jemandem, der es zu schätzen weiß."},
  petersen:{who:"Leon Petersen",meta:"Befragung · Gast",voice:"m",pitch:0.7,rate:0.92,
    text:"Ohne meinen Anwalt sage ich gar nichts. Ich war den ganzen Abend am Buffet. Der Verband am Finger? Ein Sektglas. Und eine Speichelprobe bekommen Sie von mir ganz bestimmt nicht."},
  parkhaus:{who:"Parkhaus Schulzentrum",meta:"Nachermittlung · Telefonnotiz",voice:"m",pitch:1.0,rate:1.0,
    text:"Schneider, Parkhaus am Schulzentrum. Sie hatten nach dem Transporter von Herrn Wendt gefragt. Ich hab im System nachgeschaut: Der Wagen ist um 19 Uhr 37 rausgefahren. Mit Kennzeichen und Foto von der Schranke. Das kann ich Ihnen gern ausdrucken."},
  richterOk:{who:"Amtsgericht",meta:"Anruf · Richterin im Bereitschaftsdienst",voice:"f",pitch:0.9,rate:0.95,
    text:"Amtsgericht, Bereitschaftsdienst. Ich habe Ihren Antrag gelesen. Die Begründung überzeugt mich, die Befunde sprechen gegen Herrn Petersen. Ich ordne die Untersuchung des Kaffeebechers an. Gehen Sie sorgfältig mit dem Asservat um."},
  richterNein:{who:"Amtsgericht",meta:"Anruf · Richterin im Bereitschaftsdienst",voice:"f",pitch:0.9,rate:0.95,
    text:"Amtsgericht, Bereitschaftsdienst. Ihren Antrag muss ich leider ablehnen. Die Begründung reicht mir nicht, oder mindestens ein Befund spricht gegen diese Person. Prüfen Sie Ihre Beweise noch einmal und stellen Sie den Antrag dann neu."},
  treffer:{who:"DNA-Labor",meta:"Sprachnachricht · Ergebnis Asservat 7",voice:"f",pitch:1.0,rate:1.0,
    text:"Labor hier, wir haben das Ergebnis vom Kaffeebecher. Alle sechs Banden stimmen mit der Blutspur vom Tatort überein. Auch der kurze Abschnitt aus Labor 1 ist identisch. Das ist ein Treffer."},
  anwalt:{who:"Dr. Falk, Rechtsanwalt",meta:"Anruf · Verteidiger von Leon Petersen",voice:"m",pitch:0.85,rate:1.0,
    text:"Hier spricht Doktor Falk, ich vertrete Herrn Petersen. Ihr sogenannter DNA-Treffer beweist überhaupt nichts. Mein Mandant hat einen eineiigen Zwillingsbruder, Lars Petersen. Und der war an diesem Abend ebenfalls in der Stadt. Viel Vergnügen dabei, die beiden mit Ihrer Gentechnik zu unterscheiden."},
  daktylo:{who:"Daktyloskopie",meta:"Sprachnachricht · Abteilung Fingerabdrücke",voice:"f",pitch:1.05,rate:1.0,
    text:"Hier die Daktyloskopie. Wir haben den Fingerabdruck von der Vitrine und die Abdrücke beider Brüder vorbereitet. Achtet auf die markierten Merkmale: Gabelungen, Linienenden und Inseln. Wenn alle Merkmale an derselben Stelle liegen, stammt der Abdruck vom selben Finger."},
  finale:{who:"Kommissarin R. Albers",meta:"Sprachnachricht · Fall abgeschlossen",voice:"f",pitch:0.95,rate:1.0,
    text:"Starke Arbeit, Team! Als wir Leon Petersen den Fingerabdruck gezeigt haben, hat er gestanden. Der Herbarbogen lag gut verpackt in seinem Kofferraum, er ist unbeschädigt. Ohne eure Beweiskette hätten wir ihn nicht überführt, und sein Bruder wäre vielleicht zu Unrecht verdächtigt worden. Bereitet euch jetzt darauf vor, eure Ermittlung den anderen vorzustellen."},
  warn5:{who:"Einsatzzentrale",meta:"Durchsage an alle Teams",voice:"f",pitch:1.0,rate:1.0,
    text:"Durchsage an alle Ermittlungsteams: Noch fünf Minuten. Sichert eure Beweise und tragt sie im Beweisboard zusammen."},
  ende:{who:"Einsatzzentrale",meta:"Durchsage an alle Teams",voice:"f",pitch:1.0,rate:1.0,
    text:"Durchsage an alle Ermittlungsteams: Die Ermittlungszeit ist beendet. Bitte legt die Tablets weg und kommt zur Lagebesprechung zusammen."}
};

/* DNA – Labor 1 */
const DNA = {
  matrize:"TACCGTAAGCTTGGACATCG",
  tatort:"ATGGCATTCGAACCTGTAGC",
  refs:[
    {id:"A",seq:"ATGGCATTCGTACCTGTAGC"},
    {id:"B",seq:"ATGGCATTCGAACCTGTAGC"},
    {id:"C",seq:"ATGGCGTTCGAACCAGTAGC"}
  ],
  leon:"ATGGCATTCGAACCTGTAGC"
};

/* Gel – Labor 2: Fragmentlängen (bp) an drei Genorten */
const GEL = {
  marker:[100,150,200,250,300,350,400,450,500],
  blut:[120,180,260,310,390,450],
  haar:[130,200,250,340,380,480],
  A:[140,180,260,330,390,470],
  B:[120,180,240,310,410,450],
  C:[120,200,280,310,370,450],
  LK:[130,200,250,340,380,480],
  D:[120,180,260,310,390,450]
};

const GLOSSAR = [
  ["DNA","Desoxyribonukleinsäure; Träger der Erbinformation, Doppelhelix aus zwei Strängen."],
  ["Nukleotid","Baustein der DNA aus Phosphat, Zucker (Desoxyribose) und einer Base (A, T, G oder C)."],
  ["Komplementäre Basenpaarung","Adenin paart mit Thymin, Guanin mit Cytosin (über Wasserstoffbrücken)."],
  ["Gen","DNA-Abschnitt, der die Information für ein Protein enthält."],
  ["Protein","Genprodukt; bestimmt als Enzym, Baustoff, Rezeptor u. a. die Merkmale eines Lebewesens."],
  ["Chromosom","Aufgewickelte DNA mit Proteinen; Ein-Chromatid- oder (nach Verdopplung) Zwei-Chromatid-Chromosom."],
  ["Zentromer","Einschnürung, an der die beiden Schwesterchromatiden zusammenhängen."],
  ["Karyogramm","Geordnete Darstellung aller Chromosomen einer Zelle, meist aus der Metaphase."],
  ["Autosomen / Gonosomen","22 Paare Körperchromosomen / Geschlechtschromosomen X und Y."],
  ["Homologe Chromosomen","Gleich gebaute Chromosomen (eins von der Mutter, eins vom Vater) mit denselben Genorten."],
  ["Diploid / haploid","Doppelter (2n = 46) bzw. einfacher (n = 23) Chromosomensatz."],
  ["Mitose","Kernteilung mit identischen Tochterkernen (Wachstum, Erneuerung, z. B. Haarwurzel)."],
  ["Meiose","Reduktionsteilung: aus diploiden Zellen entstehen haploide Keimzellen; Neukombination der Allele."],
  ["Allel","Ausprägungsform eines Gens (z. B. A, B, 0 bei den Blutgruppen)."],
  ["Genotyp / Phänotyp","Allelkombination / sichtbares Merkmal."],
  ["Homozygot / heterozygot","Zwei gleiche / zwei verschiedene Allele eines Gens."],
  ["Dominant / rezessiv","Ein dominantes Allel setzt sich im Phänotyp durch, ein rezessives nur, wenn es doppelt (bzw. beim Mann auf dem einzigen X) vorliegt."],
  ["Kodominant","Beide Allele werden ausgeprägt, z. B. Blutgruppe AB."],
  ["X-chromosomal-rezessiver Erbgang","Allel liegt auf dem X-Chromosom; Männer sind häufiger betroffen (nur ein X)."],
  ["Konduktorin","Überträgerin: heterozygote Frau, phänotypisch unauffällig, kann das Allel weitergeben."],
  ["Genommutation","Veränderung der Chromosomenzahl, z. B. Trisomie 21 (47 Chromosomen)."],
  ["Gelelektrophorese","Trennung von DNA-Fragmenten nach Länge im elektrischen Feld; DNA ist negativ geladen und wandert zum Pluspol."],
  ["Genetischer Fingerabdruck","Bandenmuster aus mehreren variablen DNA-Abschnitten; bei jedem Menschen (außer eineiigen Zwillingen) verschieden."],
  ["Ausschlussprobe","Vergleichsprobe von Personen, die berechtigt am Tatort waren (z. B. Personal), um ihre Spuren aussortieren zu können."],
  ["Eineiige Zwillinge","Entstehen aus einer einzigen befruchteten Eizelle, die sich durch Mitose teilt und in zwei Embryonen aufspaltet – daher identische DNA."],
  ["Papillarleisten (Fingerabdruck)","Hautleisten der Fingerkuppen. Ihr Grundmuster ist teilweise erblich, die feinen Merkmale entstehen zufällig im Mutterleib – auch eineiige Zwillinge unterscheiden sich."]
];

const BEWEISE = [
  {id:"spuren",name:"Kapitel 1: Spuren gesichert",code:"T-415"},
  {id:"verhoer",name:"Kapitel 1: Verhöre ausgewertet",code:"V-293"},
  {id:"seq",name:"Labor 1: DNA-Sequenzvergleich",code:"L1-824"},
  {id:"gel",name:"Labor 2: Genetischer Fingerabdruck",code:"L2-560"},
  {id:"sani",name:"Fundort Saniraum: Blutgruppe",code:"S-271"},
  {id:"klasse",name:"Fundort Klassenraum: Karyogramme",code:"K-946"},
  {id:"obs",name:"Fundort Oberstufenbüro: Stammbäume",code:"O-138"},
  {id:"zwischen",name:"Zwischenbericht: Täterprofil",code:"Z-650"},
  {id:"gaeste",name:"Kapitel 3: Die Gäste",code:"G-487"},
  {id:"pult",name:"Asservat 7: Kaffeebecher",code:"P-702"},
  {id:"zwilling",name:"Kapitel 4: Der Zwilling",code:"F-119"}
];
