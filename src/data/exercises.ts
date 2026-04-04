export interface Stage {
  name: string;
  description: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: "Suchspiele" | "Impulskontrolle" | "Kommando" | "Tricks" | "Körper";
  icon: string;
  stages: Stage[];
}

export const exercises: Exercise[] = [
  {
    id: "schnueffelmatte",
    name: "Schnüffelmatte",
    category: "Suchspiele",
    icon: "🐽",
    stages: [
      { name: "Aufbau", description: "Lege einige Leckerlis offen auf die Schnüffelmatte, damit dein Hund das Konzept versteht. Lass ihn die Matte frei erkunden." },
      { name: "Stufe 1", description: "Verstecke die Leckerlis leicht unter den Fasern der Matte. Gib das Signal 'Such!' und lasse deinen Hund suchen." },
      { name: "Stufe 2", description: "Verstecke die Leckerlis tiefer in der Matte. Erhöhe die Anzahl der Verstecke auf 5–8 Stück." },
      { name: "Meister", description: "Streue kleine Leckerlistückchen gleichmäßig in der Matte. Dein Hund soll alle finden, ohne etwas zu übersehen. Zeitlimit: 2 Minuten." }
    ]
  },
  {
    id: "bechersuche",
    name: "Bechersuche",
    category: "Suchspiele",
    icon: "🥤",
    stages: [
      { name: "Aufbau", description: "Stelle einen Becher auf den Boden und lege ein Leckerli darunter. Zeige deinem Hund, wo es ist, und lasse ihn es nehmen." },
      { name: "Stufe 1", description: "Nutze zwei Becher. Lege das Leckerli unter einen der Becher, während dein Hund zuschaut. Frage: 'Such!'." },
      { name: "Stufe 2", description: "Nutze drei Becher und mische sie langsam durch. Dein Hund soll den richtigen Becher durch Riechen finden." },
      { name: "Meister", description: "Nutze vier bis fünf Becher, mische sie schnell und mehrfach. Dein Hund soll zuverlässig den richtigen Becher anzeigen." }
    ]
  },
  {
    id: "verstecken",
    name: "Verstecken",
    category: "Suchspiele",
    icon: "🙈",
    stages: [
      { name: "Aufbau", description: "Verstecke dich hinter einem Baum oder einer Ecke, während jemand den Hund festhält. Rufe ihn dann zu dir und belohne ihn freudig." },
      { name: "Stufe 1", description: "Verstecke dich in einem anderen Raum oder weiter entfernt im Garten. Warte schweigend, bis dein Hund dich findet." },
      { name: "Meister", description: "Verstecke dich an einem schwierigen Ort (z.B. im Schrank, hinter Büschen). Dein Hund soll dich zuverlässig aufspüren – nur durch Nase und Gehör." }
    ]
  },
  {
    id: "apportieren",
    name: "Apportieren",
    category: "Suchspiele",
    icon: "🎾",
    stages: [
      { name: "Aufbau", description: "Halte einen Ball oder ein Spielzeug vor den Hund, er soll danach schnappen. Belohne jedes Interesse am Gegenstand." },
      { name: "Stufe 1", description: "Wirf den Gegenstand kurz (1–2 Meter). Dein Hund soll ihn holen und zu dir zurückbringen. Belohne die Rückkehr." },
      { name: "Stufe 2", description: "Wirf weiter (5–10 Meter). Dein Hund soll den Gegenstand suchen und sauber ins Hand-Targeting abgeben." },
      { name: "Meister", description: "Wirf den Gegenstand ins hohe Gras oder in Büsche. Dein Hund soll ihn durch Suchen finden und zuverlässig zurückbringen." }
    ]
  },
  {
    id: "warten",
    name: "Warten",
    category: "Impulskontrolle",
    icon: "⏳",
    stages: [
      { name: "Aufbau", description: "Zeige deinem Hund ein Leckerli in der geschlossenen Faust. Warte, bis er aufhört zu drängen, dann öffne die Hand und belohne." },
      { name: "Stufe 1", description: "Lege das Leckerli auf den Boden und bedecke es mit der Hand. Dein Hund wartet, bis du das Signal 'Nimm!' gibst." },
      { name: "Stufe 2", description: "Lege das Leckerli offen auf den Boden. Dein Hund wartet 3 Sekunden ohne Signal, bevor er es nehmen darf." },
      { name: "Stufe 3", description: "Lege das Leckerli vor deinen Hund und gehe einen Schritt zurück. Er soll warten, bis du 'Nimm!' sagst – auch bei Ablenkung." },
      { name: "Meister", description: "Lege das Leckerli auf die Pfote oder Nase des Hundes. Er soll ruhig warten, bis du das Signal gibst, dann darf er es nehmen." }
    ]
  },
  {
    id: "leckerli-liegenlassen",
    name: "Leckerli liegenlassen",
    category: "Impulskontrolle",
    icon: "🍖",
    stages: [
      { name: "Aufbau", description: "Halte ein Leckerli in der geschlossenen Faust. Dein Hund soll aufhören zu stupsen oder lecken. Öffne die Hand erst, wenn er sich abwendet." },
      { name: "Stufe 1", description: "Lege ein Leckerli auf den Boden und stelle deinen Fuß darüber. Wenn dein Hund aufgibt und sich abwendet, belohne ihn mit einem anderen Leckerli." },
      { name: "Stufe 2", description: "Lege das Leckerli offen auf den Boden ohne Fuß. Sage 'Lass es!' – dein Hund soll es liegen lassen, bis du 'Nimm!' sagst." },
      { name: "Meister", description: "Wirf das Leckerli in die Nähe des Hundes. Er soll ohne Befehl die Impulskontrolle zeigen und warten, bis er das Freigabesignal bekommt." }
    ]
  },
  {
    id: "tuerschwelle",
    name: "Türschwelle",
    category: "Impulskontrolle",
    icon: "🚪",
    stages: [
      { name: "Aufbau", description: "Öffne die Tür einen Spalt weit. Dein Hund soll warten und nicht stürmen. Schließe die Tür wieder, wenn er versucht durchzugehen." },
      { name: "Stufe 1", description: "Öffne die Tür vollständig. Dein Hund wartet hinter der Schwelle bis du 'Okay!' oder 'Los!' sagst. Übe täglich an Haus- und Gartentüren." },
      { name: "Meister", description: "Dein Hund wartet an jeder Tür automatisch, ohne Kommando. Er geht erst durch, wenn er explizit freigegeben wird – auch bei Ablenkung oder Aufregung." }
    ]
  },
  {
    id: "sitz",
    name: "Sitz",
    category: "Kommando",
    icon: "🐕",
    stages: [
      { name: "Aufbau", description: "Führe ein Leckerli von der Hundenase über den Kopf nach hinten. Das Hinterteil senkt sich automatisch – belohne sofort." },
      { name: "Stufe 1", description: "Füge das Wort 'Sitz' hinzu, kurz bevor du die Handbewegung machst. Belohne jedes korrekte Sitzen." },
      { name: "Stufe 2", description: "Reduziere die Handbewegung. Dein Hund soll auf das Wort 'Sitz' alleine reagieren, ohne Geste." },
      { name: "Meister", description: "Dein Hund sitzt auf Kommando in verschiedenen Umgebungen und bei Ablenkungen – auch auf Distanz von 3 Metern." }
    ]
  },
  {
    id: "platz",
    name: "Platz",
    category: "Kommando",
    icon: "🛋️",
    stages: [
      { name: "Aufbau", description: "Aus dem Sitz: Führe das Leckerli gerade nach unten zwischen die Vorderpfoten. Der Hund soll sich ablegen. Belohne sofort." },
      { name: "Stufe 1", description: "Füge das Wort 'Platz' hinzu. Übe den Übergang von Sitz zu Platz mehrfach täglich." },
      { name: "Stufe 2", description: "Dein Hund legt sich direkt aus dem Stand auf 'Platz' hin, ohne zuerst zu sitzen." },
      { name: "Meister", description: "Dein Hund geht auf 'Platz' auch bei Ablenkungen und auf Distanz. Er bleibt liegen, bis er freigegeben wird." }
    ]
  },
  {
    id: "bleib",
    name: "Bleib",
    category: "Kommando",
    icon: "✋",
    stages: [
      { name: "Aufbau", description: "Sage 'Bleib' und mache einen halben Schritt zurück. Kehre sofort zurück und belohne den Hund, bevor er aufsteht." },
      { name: "Stufe 1", description: "Erhöhe die Distanz auf 2 Schritte. Dein Hund bleibt sitzen, bis du zurückkommst und 'Okay!' sagst." },
      { name: "Stufe 2", description: "Gehe 5 Meter weg. Dein Hund bleibt in der Position. Variiere: Sitz, Platz, Steh." },
      { name: "Stufe 3", description: "Erhöhe die Distanz auf 10 Meter. Gehe außer Sichtweite für 5 Sekunden. Dein Hund bleibt auf seinem Platz." },
      { name: "Meister", description: "Dein Hund bleibt 2 Minuten lang ohne Sichtkontakt auf Kommando. Ablenkungen wie vorbeilaufende Menschen stören ihn nicht." }
    ]
  },
  {
    id: "hier",
    name: "Hier",
    category: "Kommando",
    icon: "📣",
    stages: [
      { name: "Aufbau", description: "Rufe 'Hier!' und laufe ein Stück weg – dein Hund soll dir folgen. Belohne überschwänglich, wenn er ankommt." },
      { name: "Stufe 1", description: "Rufe 'Hier!' aus 5 Metern. Dein Hund kommt direkt zu dir und setzt sich vor dir. Belohne mit Leckerli und Streicheln." },
      { name: "Stufe 2", description: "Übe 'Hier!' mit leichter Ablenkung (andere Person, Spielzeug in der Nähe). Dein Hund kommt trotzdem." },
      { name: "Meister", description: "Dein Hund kommt auf 'Hier!' zuverlässig aus jeder Situation – auch mitten im Spiel mit anderen Hunden." }
    ]
  },
  {
    id: "dreh-dich",
    name: "Dreh dich",
    category: "Tricks",
    icon: "🌀",
    stages: [
      { name: "Aufbau", description: "Führe ein Leckerli kreisförmig um deinen Hund herum (im Uhrzeigersinn). Er dreht sich, um das Leckerli zu verfolgen. Belohne nach einer halben Drehung." },
      { name: "Stufe 1", description: "Führe eine vollständige Drehung mit dem Leckerli als Lure durch. Füge das Wort 'Dreh!' hinzu." },
      { name: "Stufe 2", description: "Reduziere den Lure auf eine kleine Handbewegung im Kreis. Dein Hund dreht sich auf das Zeichen." },
      { name: "Meister", description: "Dein Hund dreht sich auf Kommando 'Dreh!' in beide Richtungen (links und rechts), auf kleiner Handbewegung oder reines Wort." }
    ]
  },
  {
    id: "high-five",
    name: "High Five",
    category: "Tricks",
    icon: "🖐️",
    stages: [
      { name: "Aufbau", description: "Halte ein Leckerli in der geschlossenen Faust auf Pfotenhöhe. Wenn dein Hund die Faust berührt, öffne sie und belohne. Forme die Geste zur offenen Hand." },
      { name: "Stufe 1", description: "Halte die offene Hand auf Pfotenhöhe. Sage 'High Five!' – dein Hund soll die Pfote auf deine Hand legen. Belohne mit der anderen Hand." },
      { name: "Meister", description: "Dein Hund gibt auf 'High Five!' zuverlässig die Pfote, auch in verschiedenen Positionen und bei Ablenkung. Versuche es auch auf Distanz mit Zeigegeste." }
    ]
  },
  {
    id: "roll-over",
    name: "Roll over",
    category: "Tricks",
    icon: "🔄",
    stages: [
      { name: "Aufbau", description: "Aus dem Platz: Führe das Leckerli von der Nase zur Schulter des Hundes. Er soll sich auf die Seite legen. Belohne diese Seitenlage." },
      { name: "Stufe 1", description: "Führe das Leckerli weiter über den Rücken, sodass sich dein Hund vollständig auf den Rücken dreht. Belohne jeden Fortschritt." },
      { name: "Stufe 2", description: "Führe die vollständige Rolle durch (360 Grad). Füge das Wort 'Roll!' oder 'Roll over!' hinzu." },
      { name: "Meister", description: "Dein Hund rollt sich auf ein einzelnes Handzeichen oder Wort komplett um. Übe auch ohne Leckerli-Lure." }
    ]
  },
  {
    id: "balance",
    name: "Balance",
    category: "Körper",
    icon: "⚖️",
    stages: [
      { name: "Aufbau", description: "Lege ein flaches, wackeliges Brett oder Kissen auf den Boden. Locke deinen Hund mit Leckerlis drauf. Er soll alle vier Pfoten darauf stellen." },
      { name: "Stufe 1", description: "Dein Hund steht ruhig auf dem Balancebrett für 5 Sekunden. Belohne das ruhige Stehen ohne Abstützen." },
      { name: "Stufe 2", description: "Nutze ein stärker wackelndes Untergrund (Luftkissen, Balancescheibe). Dein Hund soll 10 Sekunden stabil stehen." },
      { name: "Meister", description: "Dein Hund balanciert auf einer instabilen Fläche und kann dabei einfache Kommandos ausführen (z.B. Pfote heben, Kopf drehen)." }
    ]
  },
  {
    id: "rueckwaerts",
    name: "Rückwärts",
    category: "Körper",
    icon: "↩️",
    stages: [
      { name: "Aufbau", description: "Gehe auf deinen Hund zu, sodass er instinktiv zurückweicht. Belohne jeden Rückwärtsschritt sofort." },
      { name: "Stufe 1", description: "Füge das Wort 'Zurück!' oder 'Rückwärts!' hinzu. Dein Hund soll 3 Schritte rückwärts gehen." },
      { name: "Stufe 2", description: "Dein Hund geht 5–6 Schritte rückwärts auf Kommando, ohne dass du dich vorwärts bewegst. Nur Handzeichen oder Wort." },
      { name: "Meister", description: "Dein Hund läuft auf Kommando gerade rückwärts über eine längere Strecke (3–5 Meter), ohne die Richtung zu verlieren." }
    ]
  },
  {
    id: "erhoehungen",
    name: "Erhöhungen",
    category: "Körper",
    icon: "🪨",
    stages: [
      { name: "Aufbau", description: "Lege einen flachen Stein, eine Holzscheibe oder einen niedrigen Tritt auf den Boden. Locke deinen Hund, alle vier Pfoten draufzustellen." },
      { name: "Stufe 1", description: "Nutze eine höhere Erhöhung (10–20 cm). Dein Hund soll sicher hinauf- und hinunterklettern. Übe auch Sitz und Platz auf der Erhöhung." },
      { name: "Meister", description: "Dein Hund sucht selbstständig Erhöhungen und stellt sich darauf. Er zeigt sicheres Körperbewusstsein auf verschiedenen Untergründen und Höhen." }
    ]
  }
]
