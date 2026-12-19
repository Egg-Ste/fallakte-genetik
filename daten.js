/* Fallakte G-10 – Inhalte. Der Fall ist frei erfunden (eigener Text). */
const FALL = {
  titel: "Der verschwundene Herbarbogen",
  akte: "AKTE G-10",
  stundenfrage: "Wie können genetische Spuren einen Täter überführen?",
  intro: "Bei der Abendveranstaltung zur Eröffnung der Wanderausstellung „Code des Lebens“ in unserer Schule wurde aus der Biologie-Sammlung ein wertvoller Herbarbogen gestohlen: getrocknete Erbsenpflanzen, angeblich aus dem Klostergarten von Gregor Mendel. Um 19:41 Uhr ging die Glasvitrine zu Bruch. Der Täter hat sich an einer Scherbe geschnitten und Spuren hinterlassen. Vier Personen hatten Zugang zur Sammlung. Ihr seid das Ermittlungsteam der Spurensicherung."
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
   fakten:["hat den Herbarbogen in die Vitrine gelegt","Blutgruppe laut Blutspendeausweis: AB","gab freiwillig eine DNA-Probe ab"]},
  {id:"B",name:"Tobias Wendt",alter:34,rolle:"Techniker, hat die Vitrinen aufgebaut",farbe:"#4f7a5a",
   fakten:["besitzt einen Schlüssel zur Sammlung","Blutgruppe laut Betriebsarzt: 0","gab freiwillig eine DNA-Probe ab"]},
  {id:"C",name:"Leon Petersen",alter:52,rolle:"Sammler historischer Naturkunde-Objekte",farbe:"#7a5a3a",
   fakten:["wollte den Herbarbogen kaufen – abgelehnt","Blutgruppe unbekannt; laut seiner Schwester: Mutter A, Vater B","verweigert eine DNA-Probe"]},
  {id:"D",name:"Mika Hoffmann",alter:27,rolle:"Fotograf für den Ausstellungskatalog",farbe:"#3d5f8f",
   fakten:["fotografierte den ganzen Abend in der Sammlung","Blutgruppe unbekannt; Eltern: Mutter A, Vater 0","gab freiwillig eine DNA-Probe ab"]}
];

/* Sprachnachrichten (eigene Texte) */
const AUDIO = {
  briefing:{who:"Kommissarin R. Albers",meta:"Sprachnachricht · Kriminalkommissariat",voice:"f",pitch:0.95,rate:1.0,
    text:"Hallo Team, hier spricht Kommissarin Albers. Gestern Abend, um 19 Uhr 41, ist in eurer Schule die Vitrine in der Biologie-Sammlung zu Bruch gegangen. Der Herbarbogen mit Mendels Erbsenpflanzen ist weg. Am Tatort haben wir eine Blutspur an einer Glasscherbe und ein Haar mit Haarwurzel gesichert. Auf dem Fluchtweg hat die Spurensicherung drei Fundorte markiert: am Saniraum, an einem Klassenraum und am Oberstufenbüro. Wir haben vier Verdächtige. Ich brauche von euch eine lückenlose Beweiskette, die vor Gericht hält. Eine einzelne Spur reicht nicht. Viel Erfolg."},
  lindner:{who:"Frau Lindner",meta:"Zeugin · Reinigungsdienst · 19:43 Uhr",voice:"f",pitch:1.15,rate:1.05,
    text:"Also, ich war im ersten Stock am Putzen. Kurz nach halb acht hat es laut geklirrt, so richtig Glas. Dann ist jemand an mir vorbeigerannt, graue Kapuzenjacke, Kapuze auf. Das Gesicht hab ich nicht gesehen. Groß war die Person. Eher ein Mann, glaube ich. Aber ganz sicher bin ich mir nicht, das ging so schnell."},
  sani:{who:"Schulsanitätsdienst",meta:"Zeuge · Sanitäter vom Dienst (Q2) · 19:52 Uhr",voice:"m",pitch:1.1,rate:1.08,
    text:"Kurz vor acht kam ein Mann zum Saniraum. Er hatte eine Schnittwunde am Zeigefinger, sah aus wie von Glas. Er meinte, er hätte sich am Buffet an einem Sektglas geschnitten. Ich hab ihm zwei Pflaster hingehalten, ein rotes und ein grünes. Er sagt: Das grüne bitte. Und dann nimmt er das rote. Ich dachte erst, er macht einen Witz. Aber der hat das echt nicht gemerkt."},
  mailbox:{who:"Mailbox Dr. J. Brandt",meta:"Gesicherte Sprachnachricht · vor 6 Tagen · Absender: L. Petersen",voice:"m",pitch:0.75,rate:0.95,
    text:"Frau Brandt, Petersen hier. Mein Angebot steht. Zwanzigtausend Euro für den Herbarbogen. Bar. Überlegen Sie es sich gut. Es wäre doch schade, wenn so ein Stück in einem Archiv verstaubt, statt bei jemandem, der es zu schätzen weiß."},
  wendt:{who:"Tobias Wendt",meta:"Vernehmung · Verdächtiger B",voice:"m",pitch:0.95,rate:1.05,
    text:"Ich hab die Vitrinen um sechs fertig gehabt und bin gegen halb acht gegangen. Ja, ich hab einen Schlüssel, das ist mein Job. Und bevor Sie fragen: Mein Vater ist rot-grün-blind, das wissen alle in der Firma. Ich nicht. Ich sehe alle Farben ganz normal."},
  hoffmann:{who:"Mika Hoffmann",meta:"Vernehmung · Verdächtiger D",voice:"m",pitch:1.05,rate:1.1,
    text:"Ich hab den ganzen Abend fotografiert, die Zeitstempel auf meinen Fotos zeigen das. Rot und Grün? Ja, das kann ich nicht gut unterscheiden, wie meine Mutter. Deshalb fotografiere ich am liebsten schwarz-weiß. Aber das macht mich doch nicht zum Dieb."},
  brandt:{who:"Dr. Jana Brandt",meta:"Vernehmung · Verdächtige A",voice:"f",pitch:1.0,rate:1.0,
    text:"Ich war bis acht Uhr in der Aula und habe die Eröffnungsrede gehalten. Ich bin Restauratorin, ich unterscheide jeden Farbton, das ist mein Beruf. Herr Petersen hat mich seit Wochen bedrängt, ihm den Bogen zu verkaufen."},
  petersen:{who:"Leon Petersen",meta:"Vernehmung · Verdächtiger C",voice:"m",pitch:0.7,rate:0.92,
    text:"Ohne meinen Anwalt sage ich gar nichts. Ich war den ganzen Abend am Buffet. Der Verband am Finger? Ein Sektglas. Und eine Speichelprobe bekommen Sie von mir ganz bestimmt nicht."},
  parkhaus:{who:"Parkhaus Schulzentrum",meta:"Zeuge · Telefonnotiz · Parkhaus-Aufsicht",voice:"m",pitch:1.0,rate:1.0,
    text:"Schneider, Parkhaus am Schulzentrum. Sie hatten nach dem Transporter von Herrn Wendt gefragt. Ich hab im System nachgeschaut: Der Wagen ist um 19 Uhr 33 rausgefahren. Mit Kennzeichen und Foto von der Schranke. Das kann ich Ihnen gern ausdrucken."},
  labor1:{who:"DNA-Labor",meta:"Sprachnachricht · Labor der Spurensicherung",voice:"f",pitch:1.0,rate:1.0,
    text:"Hallo Team, hier das DNA-Labor. Aus der Blutspur an der Scherbe konnten wir einen Einzelstrang eines kurzen DNA-Abschnitts lesen. Ergänzt bitte den Gegenstrang. A passt zu T, G passt zu C. Danach vergleicht ihr ihn mit den Proben der drei Verdächtigen, die freiwillig mitgemacht haben. Aber Vorsicht: Ein kurzer Abschnitt allein ist noch kein Beweis."},
  labor2:{who:"DNA-Labor",meta:"Sprachnachricht · So funktioniert der genetische Fingerabdruck",voice:"f",pitch:1.0,rate:0.95,
    text:"Jetzt wird es spannend: der genetische Fingerabdruck. Wir haben bei allen Proben dieselben drei DNA-Abschnitte vervielfältigt. Diese Abschnitte sind bei jedem Menschen unterschiedlich lang. Die Proben kommen in die Taschen des Gels. Dann schalten wir den Strom ein. DNA ist negativ geladen und wandert deshalb zum Pluspol. Kurze Stücke kommen durch das Gel schneller voran als lange. Am Ende vergleicht ihr die Banden. Nur wenn alle Banden auf derselben Höhe liegen wie bei der Tatortspur, passt die Probe."},
  hund:{who:"Hundestaffel",meta:"Funkspruch · 20:05 Uhr",voice:"m",pitch:0.95,rate:1.0,
    text:"Zentrale, hier Hundestaffel. Der Hund hat die Spur vom Tatort über den Flur aufgenommen. Er hat an drei Stellen angeschlagen: am Saniraum, an einem Klassenraum und am Oberstufenbüro. Wir haben die Stellen markiert. Die Spurensicherung soll sich das ansehen. Ende."},
  richterOk:{who:"Amtsgericht",meta:"Anruf · Richterin im Bereitschaftsdienst",voice:"f",pitch:0.9,rate:0.95,
    text:"Amtsgericht, Bereitschaftsdienst. Ich habe Ihren Antrag gelesen. Die Begründung überzeugt mich, die Befunde sprechen gegen Herrn Petersen. Ich ordne die Untersuchung des Kaffeebechers an. Gehen Sie sorgfältig mit dem Asservat um."},
  richterNein:{who:"Amtsgericht",meta:"Anruf · Richterin im Bereitschaftsdienst",voice:"f",pitch:0.9,rate:0.95,
    text:"Amtsgericht, Bereitschaftsdienst. Ihren Antrag muss ich leider ablehnen. Die Begründung reicht mir nicht, oder mindestens ein Befund spricht gegen diese Person. Prüfen Sie Ihre Beweise noch einmal und stellen Sie den Antrag dann neu."},
  treffer:{who:"DNA-Labor",meta:"Sprachnachricht · Ergebnis Asservat 7",voice:"f",pitch:1.0,rate:1.0,
    text:"Labor hier, wir haben das Ergebnis vom Kaffeebecher. Alle sechs Banden stimmen mit der Blutspur vom Tatort überein. Auch der kurze Abschnitt aus Labor 1 ist identisch. Das ist ein Treffer."},
  finale:{who:"Kommissarin R. Albers",meta:"Sprachnachricht · Fall abgeschlossen",voice:"f",pitch:0.95,rate:1.0,
    text:"Starke Arbeit, Team! Als wir Herrn Petersen den genetischen Fingerabdruck gezeigt haben, hat er gestanden. Der Herbarbogen lag gut verpackt in seinem Kofferraum, er ist unbeschädigt. Ohne eure Beweiskette hätten wir ihn nicht überführt. Bereitet euch jetzt darauf vor, eure Ermittlung den anderen vorzustellen."},
  warn5:{who:"Einsatzzentrale",meta:"Durchsage an alle Teams",voice:"f",pitch:1.0,rate:1.0,
    text:"Durchsage an alle Ermittlungsteams: Noch fünf Minuten. Sichert eure Beweise und tragt sie im Beweisboard zusammen."},
  ende:{who:"Einsatzzentrale",meta:"Durchsage an alle Teams",voice:"f",pitch:1.0,rate:1.0,
    text:"Durchsage an alle Ermittlungsteams: Die Ermittlungszeit ist beendet. Bitte legt die Tablets weg und kommt zur Lagebesprechung zusammen."}
};

/* DNA – Labor 1 */
const DNA = {
  matrize:"TACCGTAAGCTTGGACATCG", // 3' -> 5'
  tatort:"ATGGCATTCGAACCTGTAGC",  // 5' -> 3' (komplementär)
  refs:[
    {id:"A",seq:"ATGGCATTCGTACCTGTAGC"},
    {id:"B",seq:"ATGGCATTCGAACCTGTAGC"},
    {id:"D",seq:"ATGGCGTTCGAACCAGTAGC"}
  ],
  leon:"ATGGCATTCGAACCTGTAGC"
};

/* Gel – Labor 2: Fragmentlängen (bp) an drei Genorten */
const GEL = {
  marker:[100,150,200,250,300,350,400,450,500],
  tatort:[120,180,260,310,390,450],
  A:[140,180,260,330,390,470],
  B:[120,180,240,310,410,450],
  D:[120,200,280,310,370,450],
  C:[120,180,260,310,390,450]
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
  ["Genetischer Fingerabdruck","Bandenmuster aus mehreren variablen DNA-Abschnitten; bei jedem Menschen (außer eineiigen Zwillingen) verschieden."]
];

const BEWEISE = [
  {id:"zeugen",name:"Zeugenaussagen ausgewertet",code:"Z-317"},
  {id:"seq",name:"Labor 1: DNA-Sequenzvergleich",code:"L1-824"},
  {id:"gel",name:"Labor 2: Genetischer Fingerabdruck",code:"L2-560"},
  {id:"sani",name:"Fundort Saniraum: Blutgruppe",code:"S-271"},
  {id:"klasse",name:"Fundort Klassenraum: Karyogramm",code:"K-946"},
  {id:"obs",name:"Fundort Oberstufenbüro: Stammbäume",code:"O-138"},
  {id:"pult",name:"Asservat vom Pult: Kaffeebecher",code:"P-702"}
];
