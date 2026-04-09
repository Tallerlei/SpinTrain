export interface Stage {
  name: string;
  description: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: "Konzentration" | "Rückruf" | "Impulskontrolle" | "Entspannung" | "Gymtricks" | "Leinenführigkeit";
  icon: string;
  stages: Stage[];
}

export const exercises: Exercise[] = [
  // ─── Konzentration & Blickkontakt ───────────────────────────────────────────
  {
    id: "schau-mich-an",
    name: "Schau mich an",
    category: "Konzentration",
    icon: "👁️",
    stages: [
      {
        name: "Aufbau (zu Hause)",
        description: "Steh ruhig mit deinem Hund im Zimmer. Warte, bis er dich von sich aus anschaut. Sobald Blickkontakt entsteht → Markerwort (\"Ja!\" oder Klick) + Leckerli. Keine Wortsignale nötig – du wartest nur geduldig."
      },
      {
        name: "Draußen, ruhige Umgebung",
        description: "Wirf ein Leckerli auf den Boden. Dein Hund frisst es – und schaut dann zu dir hoch. Genau diesen Moment markieren und belohnen. Dieses Muster (fressen → orientieren) wirkt beruhigend und lässt den Hund \"runterfahren\"."
      },
      {
        name: "Mit Auslöser in großer Distanz",
        description: "Gleiches Spiel wie in Stufe 2, aber nun ist ein Auslöser (Hund, Mensch, Fahrrad) in weiter Ferne sichtbar. Distanz so wählen, dass dein Hund ihn wahrnimmt, aber noch keine Reaktion zeigt. Über viele Einheiten hinweg die Distanz langsam und behutsam verringern."
      }
    ]
  },

  // ─── Rückruf ────────────────────────────────────────────────────────────────
  {
    id: "rueckruf-komm",
    name: `Rückruf „Komm!"`,
    category: "Rückruf",
    icon: "📣",
    stages: [
      {
        name: "Konditionierung (zu Hause)",
        description: "Wenn dein Hund direkt vor dir steht, sage das Rückrufsignal (z. B. \"Komm!\") und füttere ihn sofort – ohne dass er sich bewegen muss. So wird das Wort rein positiv aufgeladen, bevor es mit Bewegung verknüpft wird."
      },
      {
        name: "Fluchtreflex nutzen",
        description: "Lass deinen Hund ein Stück vorlaufen. Dreh dich plötzlich um und lauf in die andere Richtung, während du das Signal rufst. Lauf weiter, bis dein Hund bei dir ist – dann sofort mit Leckerli oder Spiel belohnen. Dein Weglaufen macht den Rückruf aufregend."
      },
      {
        name: "Teamübung mit Helfer",
        description: "Eine zweite Person hält deinen Hund fest. Du entfernst dich einige Meter, rufst das Signal – und läufst rückwärts weg, wenn der Hund auf dich zukommt. Das steigert die Motivation des Hundes enorm und belohnt schnelles Kommen."
      },
      {
        name: "Mit leichter Ablenkung",
        description: "Erst wenn die vorherigen Stufen zu 90 % funktionieren, trainierst du in Umgebungen mit leichten Reizen (ruhige Straße, Park zu einer stillen Zeit). Wichtig: Den Rückruf niemals für etwas Unangenehmes benutzen – sonst verliert er seinen Wert."
      }
    ]
  },

  // ─── Impulskontrolle ────────────────────────────────────────────────────────
  {
    id: "tuerkontrolle",
    name: "Türkontrolle",
    category: "Impulskontrolle",
    icon: "🚪",
    stages: [
      {
        name: "Aufbau",
        description: "Greife den Türgriff. Springt oder drängelt dein Hund → Hand sofort weg, dreh dich weg und ignoriere ihn kurz. Kein Kommentar nötig – dein Körper spricht."
      },
      {
        name: "Durchführung",
        description: "Die Tür öffnet sich nur, wenn alle vier Pfoten auf dem Boden sind und dein Hund ruhig ist. Sobald er wieder drängelt, Tür sofort schließen. Geduld zahlt sich aus!"
      },
      {
        name: "Steigerung",
        description: "Tür erst einen Spalt öffnen – bei Aufregung sofort wieder schließen. Dann immer weiter öffnen, bis dein Hund ruhig wartet, bis du explizit mit \"Okay!\" freigibst."
      }
    ]
  },
  {
    id: "warten-futternapf",
    name: "Warten vor dem Futternapf",
    category: "Impulskontrolle",
    icon: "🍽️",
    stages: [
      {
        name: "Aufbau",
        description: "Halte den Napf in deinen Händen und nähere ihn deinem Hund an. Sobald er zuschnappen will, Napf sofort wegnehmen. Warte, bis er sich beruhigt, dann wieder annähern."
      },
      {
        name: "Durchführung",
        description: "Sage \"Warte\" und halte den gefüllten Napf hin. Erst bei ruhigem, abgewartetem Verhalten kommt das Freigabekommando \"Okay!\". Dein Hund lernt: Geduld öffnet die Futterquelle."
      },
      {
        name: "Steigerung",
        description: "Stelle den Napf auf den Boden. Dein Hund wartet ohne Berühren – und du verlängerst die Wartezeit von Einheit zu Einheit. Freigabe immer mit \"Okay!\", damit das Signal klar bleibt."
      }
    ]
  },
  {
    id: "klingel-training",
    name: "Klingel-Training",
    category: "Impulskontrolle",
    icon: "🔔",
    stages: [
      {
        name: "Aufbau",
        description: "Verabrede dich mit einem Helfer per Nachricht: Er klingelt auf dein Zeichen. Schick deinen Hund kurz vor dem Klingeln zu seinem Platz – so lernt er, das Klingeln mit \"Platz\" zu verknüpfen."
      },
      {
        name: "Durchführung",
        description: "Es klingelt – dein Hund sitzt ruhig auf seinem Platz. Belohne sofort das ruhige Verhalten mit Leckerli. Erst wenn er wirklich ruhig ist, gehst du zur Tür."
      },
      {
        name: "Steigerung",
        description: "Dein Hund wartet auf dem Platz, ohne zu bellen – auch wenn du die Tür öffnest und die fremde Person eintritt. Das Freigabekommando erlaubt ihm erst dann, zur Tür zu gehen."
      }
    ]
  },
  {
    id: "hand-leckerli-spiel",
    name: "Hand-Leckerli-Spiel",
    category: "Impulskontrolle",
    icon: "✋",
    stages: [
      {
        name: "Aufbau",
        description: "Lege ein Leckerli auf deine flach nach oben gehaltene Handinnenfläche. Führe die Hand langsam zur Schnauze deines Hundes. Er soll warten, bis du mit \"Okay!\" freigibst – nicht schnappen."
      },
      {
        name: "Steigerung",
        description: "Lege das Leckerli auf dem Boden ab und stelle deinen Finger daneben. Dein Hund hält Blickkontakt mit dir und wartet das Freigabesignal ab, bevor er es nehmen darf."
      }
    ]
  },
  {
    id: "faustuebung",
    name: "Faustübung",
    category: "Impulskontrolle",
    icon: "✊",
    stages: [
      {
        name: "Aufbau",
        description: "Hund ins Sitz schicken. Einen Keks auf die Handfläche legen, kurz zeigen, dann die Hand zur Faust schließen."
      },
      {
        name: "Durchführung",
        description: `Der Hund versucht, an den Keks zu kommen – die Faust bleibt geschlossen, solange er zu fordernd ist. Erst wenn er sich bewusst zurücknimmt (Kopf abwenden, Abstand halten, ruhiger werden) → Faust öffnen → Freigabe mit „Nimm".`
      },
      {
        name: "Worauf achten",
        description: "Der Hund soll sich aktiv zurücknehmen, nicht zufällig ablenken. Bei zu viel Drängen: Hund sanft am Brustkorb nach hinten führen."
      },
      {
        name: "Steigerung",
        description: "Übung erst zuhause festigen, dann draußen auf dem Spaziergang einbauen. Fortgeschritten: Hund erhält den Keks erst, wenn er sich zurückgenommen und Blickkontakt hergestellt hat."
      }
    ]
  },
  {
    id: "pendeluebung",
    name: "Pendelübung",
    category: "Impulskontrolle",
    icon: "🫳",
    stages: [
      {
        name: "Aufbau",
        description: "Hund ins Sitz schicken. Einen Keks im Pinzettengriff (Daumen + Zeigefinger) halten und zeigen."
      },
      {
        name: "Durchführung",
        description: "Den Keks in einer langsamen Pendelbewegung zur Schnauze führen. Kommt die Schnauze entgegen → Hand gleichmäßig zurückpendeln. Wiederholen, bis der Hund eines dieser Signale zeigt: Schnauze kommt nicht entgegen, Blick wird abgewendet oder Kopf wird zurückgenommen."
      },
      {
        name: "Freigabe & Worauf achten",
        description: `Sobald der Hund sich bewusst zurücknimmt → Keks mit „Nimm" anbieten. Ruhig und gleichmäßig bleiben – die Übung lebt von Wiederholung. Individualdistanz halten, nicht bedrängen lassen.`
      }
    ]
  },
  {
    id: "keks-rollt-weg",
    name: "Keks rollt weg",
    category: "Impulskontrolle",
    icon: "🍪",
    stages: [
      {
        name: "Aufbau & Durchführung",
        description: "Hund ins Sitz oder Platz schicken. Sobald er dich anschaut → ersten Keks vom Hund weg werfen. Mit dem Abbruchsignal verhindern, dass er hinterherläuft. Warten, bis der Hund wieder Kontakt aufnimmt → nächsten Keks werfen. Insgesamt 3–5 Kekse so verteilen. Freigabe: Hund darf die Kekse dann einzeln einsammeln."
      },
      {
        name: "Vereinfachte Variante",
        description: "Mit nur 2 Keksen in großem Abstand starten. Leine zur Sicherheit anlassen. Gemeinsam zum Keks gehen – will er ohne Freigabe schnappen → Abbruchsignal + Fuß auf den Keks stellen. Erst nach Blickkontakt kommt die Freigabe."
      },
      {
        name: "Steigerung",
        description: "Abstand zwischen den Keksen schrittweise verkürzen, Übung an verschiedenen Orten und Zeiten üben."
      }
    ]
  },
  {
    id: "keks-rollt-an",
    name: "Keks rollt an",
    category: "Impulskontrolle",
    icon: "🎯",
    stages: [
      {
        name: "Aufbau & Durchführung",
        description: "Hund ins Sitz oder Platz schicken (verbal oder körpersprachlich). Sobald er dich anschaut → Keks in Richtung des Hundes werfen. Abbruchsignal einsetzen, wenn der Hund vorschnellen will. Warten bis er wieder Kontakt aufnimmt → nächsten Keks werfen. Nach 3–5 Keksen: Hund zu dir rufen – er muss dabei an den Keksen vorbeigehen. Erst danach darf er sie aufsammeln."
      },
      {
        name: "Vereinfachte Variante",
        description: "Mit 2 Keksen starten. Fuß auf den Keks bei unerlaubtem Greifen. Erst nach Blickkontakt kommt die Freigabe."
      },
      {
        name: "Steigerung",
        description: "Abstand zwischen den Keksen verkürzen, Anzahl der Kekse erhöhen, Übung an wechselnden Orten festigen."
      }
    ]
  },

  // ─── Entspannung & Stressabbau ──────────────────────────────────────────────
  {
    id: "platz-bleib",
    name: "Platz & Bleib",
    category: "Entspannung",
    icon: "🧘",
    stages: [
      {
        name: "Aufbau",
        description: "Bring deinen Hund ins Platz und belohne ihn sofort. Noch kein Warten nötig – das Ablegen selbst wird großzügig belohnt."
      },
      {
        name: "Distanz & Ablenkung",
        description: "Dein Hund liegt – du machst einen Schritt zur Seite, dann zurück → belohnen. Steigere Distanz und Ablenkungen (dich umdrehen, springen, Ball fallen lassen) ganz langsam."
      },
      {
        name: "Steigerung",
        description: "Dein Hund liegt auf seinem Platz, während draußen Geräusche oder Bewegungen passieren (Straßenlärm, vorbeigehende Menschen). Er bleibt entspannt liegen, bis du ihn freigibst."
      }
    ]
  },
  {
    id: "schnueffelteppich",
    name: "Schnüffelteppich / Suchspiel",
    category: "Entspannung",
    icon: "🐽",
    stages: [
      {
        name: "Aufbau",
        description: "Verstecke Trockenfutter oder Leckerlis im Gras, zwischen Zeitungsknäueln in einer Schachtel oder unter einer zusammengefalteten Decke. Kein teures Equipment nötig!"
      },
      {
        name: "Durchführung",
        description: "Gib das Suchsignal (\"Such!\") und lass deinen Hund selbstständig suchen. Schnüffeln aktiviert das parasympathische Nervensystem – dein Hund entspannt sich dabei aktiv."
      },
      {
        name: "Steigerung",
        description: "Mache die Verstecke schwieriger (tiefer, weiter versteckt) und beziehe mehrere Räume oder größere Außenbereiche ein. Je mehr Nase, desto mehr Entspannung."
      }
    ]
  },

  // ─── Gymtricks & Körperwahrnehmung ──────────────────────────────────────────
  {
    id: "vorderpfoten-auf-gegenstand",
    name: "Vorderpfoten auf Gegenstand",
    category: "Gymtricks",
    icon: "🪨",
    stages: [
      {
        name: "Aufbau",
        description: "Lege ein Buch, eine Stufe oder einen stabilen Stein auf den Boden. Zeige mit der Hand darauf und lege ein Leckerli oben drauf, damit dein Hund beide Vorderpfoten draufsetzt."
      },
      {
        name: "Durchführung",
        description: "Dein Hund setzt beide Vorderpfoten auf die Erhöhung und hält die Position für einige Sekunden. Belohne das ruhige Halten – nicht das Aufspringen."
      },
      {
        name: "Steigerung (Pivot)",
        description: "Vorderpfoten bleiben auf dem Gegenstand – du bewegst dich seitlich um den Hund herum. Er dreht sich mit seinen Hinterbeinen mit, die Vorderpfoten bleiben fest. Das ist der sogenannte Pivot."
      }
    ]
  },
  {
    id: "rueckwaertsgehen",
    name: "Rückwärtsgehen",
    category: "Gymtricks",
    icon: "↩️",
    stages: [
      {
        name: "Aufbau",
        description: "Gehe langsam auf deinen Hund zu, sodass er instinktiv rückwärts ausweicht. Markiere und belohne jeden einzelnen Rückwärtsschritt sofort."
      },
      {
        name: "Durchführung",
        description: "Führe das Signal \"Zurück\" ein. Dein Hund soll auf dein Wort oder eine dezente Handgeste hin rückwärtsgehen – ohne dass du dich vorwärts bewegst."
      },
      {
        name: "Steigerung",
        description: "Dein Hund geht gerade rückwärts und hält dabei die Linie. Baue Hindernisse ein (zwei Bücher als Gasse), um das geradlinige Rückwärtsgehen zu üben."
      }
    ]
  },
  {
    id: "slalom-beine",
    name: "Slalom zwischen den Beinen",
    category: "Gymtricks",
    icon: "🦵",
    stages: [
      {
        name: "Aufbau",
        description: "Spreize deine Beine leicht. Führe deinen Hund mit einem Leckerli durch deine Beine hindurch – einmal von links nach rechts, dann zurück."
      },
      {
        name: "Durchführung",
        description: "Dein Hund läuft beim Gehen im Slalom zwischen deinen Beinen durch – bei jedem Schritt wechselt er die Seite. Belohne das flüssige Mitlaufen."
      },
      {
        name: "Steigerung",
        description: "Erhöhe das Tempo und führe ein Signal ein (z. B. \"Slalom!\"). Dein Hund folgt dir sicher und zügig durch deine Beine, ohne zu zögern."
      }
    ]
  },
  {
    id: "stuhlschieben",
    name: "Stuhlschieben",
    category: "Gymtricks",
    icon: "🪑",
    stages: [
      {
        name: "Aufbau",
        description: "Dein Hund legt beide Vorderpfoten auf einen Stuhl. Du schiebst den Stuhl langsam vorwärts – dein Hund lernt, seine Hinterbeine aktiv und bewusst nachzusetzen."
      },
      {
        name: "Durchführung",
        description: "Dein Hund trägt sein Gewicht auf dem Stuhl und läuft mit den Hinterbeinen nach, während du ihn langsam weiter schiebst. Achte auf eine aufrechte, entspannte Körperhaltung."
      },
      {
        name: "Meister",
        description: "Dein Hund schiebt den Stuhl selbst mit seinen Hinterbeinen vorwärts, ohne dass du ihn schiebst. Die Hinterbeine arbeiten koordiniert und kraftvoll."
      }
    ]
  },
  {
    id: "vier-pfoten-vier-steine",
    name: "Vier Pfoten auf vier Ziegelsteine",
    category: "Gymtricks",
    icon: "🧱",
    stages: [
      {
        name: "Aufbau",
        description: "Lege vier stabile Gegenstände (z. B. dicke Bücher, Backsteine) in einem Quadrat auf den Boden. Führe deinen Hund Pfote für Pfote darauf – belohne jede einzelne Pfote, die einen Stein berührt."
      },
      {
        name: "Durchführung",
        description: "Alle vier Pfoten stehen je auf einem Gegenstand. Dein Hund hält die Position ruhig. Diese Übung fördert Körperbewusstsein und Koordination."
      },
      {
        name: "Steigerung",
        description: "Position 30 Sekunden und länger halten. Anschließend einzelne Pfoten nacheinander \"abheben\" lassen – dein Hund lernt, jeden Körperteil bewusst zu kontrollieren."
      }
    ]
  },

  // ─── Leinenführigkeit & Alltagstraining ─────────────────────────────────────
  {
    id: "richtungswechsel",
    name: "Richtungswechsel & Stopps",
    category: "Leinenführigkeit",
    icon: "🔀",
    stages: [
      {
        name: "Aufbau",
        description: "Sobald die Leine spannt – kein Kommentar, einfach in die andere Richtung drehen. Dein Hund lernt: lockere Leine = wir gehen weiter, gespannte Leine = Richtung ändert sich."
      },
      {
        name: "Durchführung",
        description: "Spontaner Stopp, wenn dein Hund vorprescht. Du gehst erst wieder weiter, wenn die Leine locker ist. Warte geduldig – dein Hund wird das Muster erkennen."
      },
      {
        name: "Steigerung",
        description: "Baue Tempowechsel ein: langsam schlendern → zügig gehen → abrupter Stopp. Belohne jeden Blickkontakt, den dein Hund von sich aus macht."
      }
    ]
  },
  {
    id: "curving",
    name: "Curving – Bogen laufen",
    category: "Leinenführigkeit",
    icon: "🌀",
    stages: [
      {
        name: "Aufbau",
        description: "Beim Annähern an einen Auslöser nicht gerade auf ihn zugehen, sondern einen weiten Bogen drum herum laufen. Das signalisiert dem Hund: \"Kein Konflikt, wir weichen aus.\""
      },
      {
        name: "Durchführung",
        description: "Dein Hund läuft ruhig im Bogen am Auslöser vorbei. Belohne jede entspannte Reaktion – Schnüffeln am Boden, lockere Körperhaltung, Blickkontakt zu dir."
      },
      {
        name: "Steigerung",
        description: "Mache den Bogen enger, je entspannter dein Hund auf den Auslöser reagiert. Gehe immer nur so nah, dass er noch ruhig bleiben kann – lieber einen Schritt zurück als einen zu viel."
      }
    ]
  }
]
