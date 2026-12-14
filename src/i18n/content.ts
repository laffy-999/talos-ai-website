import type { Locale } from "./locales";

export type Dictionary = {
  meta: { title: string; description: string };
  a11y: { skipToContent: string; primaryNav: string; languageNav: string; legalNav: string };
  nav: {
    problem: string;
    solution: string;
    process: string;
    book: string;
    inspect: string;
    bookAudit: string;
  };
  hero: {
    kicker: string;
    lines: [string, string, string];
    subtitle: string;
    imageAlt: string;
  };
  problem: {
    kicker: string;
    title: string;
    points: string[];
    imageAlt: string;
  };
  solution: {
    kicker: string;
    title: string;
    blocks: [string, string][];
    imageAlt: string;
  };
  process: {
    kicker: string;
    title: string;
    cards: [string, string, string][];
    imageAlt: string;
  };
  cta: {
    kicker: string;
    title: string;
    sessionMeta: string;
    founderRole: string;
    contactPrompt: string;
    bookingTitle: string;
    openCalendar: string;
    bookingMissing: string;
    embedNotice: string;
    embedAction: string;
  };
  footer: { links: [string, string, string] };
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "Talos AI | AI Automation Agency",
      description:
        "Talos AI builds automation systems for lead handling, customer support, internal tools, and operational workflows.",
    },
    a11y: {
      skipToContent: "Skip to content",
      primaryNav: "Sections",
      languageNav: "Language",
      legalNav: "Legal",
    },
    nav: {
      problem: "Problem",
      solution: "Solutions",
      process: "Process",
      book: "Book a call",
      inspect: "Explore solutions",
      bookAudit: "Book a strategy call",
    },
    hero: {
      kicker: "AI automation agency",
      lines: ["AI agents", "built for", "your business."],
      subtitle: "We build AI agents that follow up on leads, answer customer questions and keep your tools in sync.",
      imageAlt: "Black-and-white portrait of a humanoid robot",
    },
    problem: {
      kicker: "Problem",
      title: "Where does your team lose time?",
      points: [
        "Hours lost to tasks that should take minutes",
        "Leads going cold from slow follow-up",
        "Data scattered across five tools that don't talk to each other",
      ],
      imageAlt: "Blue fluid leaking from a robotic leg",
    },
    solution: {
      kicker: "Solutions",
      title: "What can an AI agent take off your plate?",
      blocks: [
        ["Lead management", "An inquiry comes in. Your agent checks the details, updates your CRM and drafts a personal reply for your team to review."],
        ["Customer support", "Your agent answers routine questions using your documentation. For complex cases, it hands your team the conversation and a summary."],
        ["Internal workflows", "Your agent reads incoming documents, transfers the data into your tools and flags missing details for review."],
      ],
      imageAlt: "Black-and-white robotic hand pointing at a bright spark",
    },
    process: {
      kicker: "Process",
      title: "From first call to working system.",
      cards: [
        ["01", "Audit", "Find the operational bottlenecks worth automating first."],
        ["02", "Workflow Map", "Define inputs, approvals, edge cases, and human fallback points."],
        ["03", "Prototype", "Ship a usable automation quickly and test against real work."],
        ["04", "Deploy", "Monitor, refine, and document the system for repeatable use."],
      ],
      imageAlt: "Black-and-white robot sprinting forward",
    },
    cta: {
      kicker: "Next step",
      title: "Book a strategy call.",
      sessionMeta:
        "In 60 minutes, we’ll map one of your workflows and assess whether automating it is worth the investment.",
      founderRole: "Founder, Talos AI - Thessaloniki",
      contactPrompt: "Not ready to book? Email me directly:",
      bookingTitle: "Choose a time",
      openCalendar: "Open in Google Calendar",
      bookingMissing: "Add NEXT_PUBLIC_BOOKING_URL to enable the Google Calendar booking page.",
      embedNotice:
        "The calendar is hosted by Google. Loading it sends your IP address to Google and lets Google set its own cookie, so it stays unloaded until you ask for it.",
      embedAction: "Load booking calendar",
    },
    footer: {
      links: ["Impressum", "Privacy", "Terms"],
    },
  },
  de: {
    meta: {
      title: "Talos AI | Agentur für KI-Automation",
      description:
        "Talos AI baut Automationssysteme für Lead-Bearbeitung, Kundensupport, interne Tools und operative Workflows.",
    },
    a11y: {
      skipToContent: "Zum Inhalt springen",
      primaryNav: "Abschnitte",
      languageNav: "Sprache",
      legalNav: "Rechtliches",
    },
    nav: {
      problem: "Problem",
      solution: "Lösungen",
      process: "Ablauf",
      book: "Termin buchen",
      inspect: "Lösungen ansehen",
      bookAudit: "Erstgespräch buchen",
    },
    hero: {
      kicker: "Agentur für KI-Automation",
      lines: ["KI-Agenten", "für dein", "Unternehmen."],
      subtitle: "Wir entwickeln KI-Agenten, die Anfragen bearbeiten, Kundenfragen beantworten und deine Systeme verbinden.",
      imageAlt: "Schwarz-Weiß-Porträt eines humanoiden Roboters",
    },
    problem: {
      kicker: "Problem",
      title: "Wo verliert dein Team Zeit?",
      points: [
        "Stunden gehen für Aufgaben verloren, die Minuten dauern sollten",
        "Leads werden kalt, weil Follow-ups zu langsam sind",
        "Daten liegen in fünf Tools, die nicht miteinander sprechen",
      ],
      imageAlt: "Blaue Flüssigkeit tropft aus einem Roboterbein",
    },
    solution: {
      kicker: "Lösungen",
      title: "Was kann dir ein KI‑Agent abnehmen?",
      blocks: [
        ["Lead-Management", "Eine Anfrage kommt rein. Dein Agent prüft die Angaben, aktualisiert dein CRM und entwirft eine persönliche Antwort zur Freigabe."],
        ["Kundensupport", "Dein Agent nutzt deine Dokumentation, um häufige Fragen zu beantworten. Bei komplexen Fällen übergibt er den Verlauf samt Zusammenfassung an dein Team."],
        ["Interne Abläufe", "Dein Agent liest eingehende Dokumente aus, überträgt die Daten in deine Systeme und markiert fehlende Angaben zur Prüfung."],
      ],
      imageAlt: "Schwarz-Weiß-Roboterhand, die auf einen hellen Funken zeigt",
    },
    process: {
      kicker: "Ablauf",
      title: "Vom Erstgespräch zum laufenden System.",
      cards: [
        ["01", "Analyse", "Wir finden heraus, bei welchen Aufgaben sich Automatisierung für dich lohnt."],
        ["02", "Ablauf planen", "Gemeinsam legen wir Datenquellen, Freigaben und Ausnahmen fest. Wo muss ein Mensch entscheiden?"],
        ["03", "Prototyp testen", "Wir bauen eine erste Version und testen sie mit echten Fällen aus deinem Alltag."],
        ["04", "In Betrieb nehmen", "Wir begleiten den Start, prüfen die Ergebnisse und dokumentieren den Ablauf für dein Team."],
      ],
      imageAlt: "Schwarz-Weiß-Roboter im Sprint",
    },
    cta: {
      kicker: "Nächster Schritt",
      title: "Erstgespräch buchen.",
      sessionMeta:
        "In 60 Minuten nehmen wir einen deiner Arbeitsabläufe unter die Lupe. Danach weißt du, ob sich eine Automatisierung lohnt.",
      founderRole: "Gründer, Talos AI - Thessaloniki",
      contactPrompt: "Noch nicht so weit? Schreib mir direkt:",
      bookingTitle: "Termin auswählen",
      openCalendar: "In Google Kalender öffnen",
      bookingMissing: "Füge NEXT_PUBLIC_BOOKING_URL hinzu, um die Google Calendar Buchungsseite zu aktivieren.",
      embedNotice:
        "Der Kalender wird von Google gehostet. Beim Laden geht deine IP-Adresse an Google und Google kann ein eigenes Cookie setzen. Deshalb bleibt er ungeladen, bis du ihn anforderst.",
      embedAction: "Kalender laden",
    },
    footer: {
      links: ["Impressum", "Datenschutz", "Nutzungsbedingungen"],
    },
  },
  el: {
    meta: {
      title: "Talos AI | AI Automation Agency",
      description:
        "Η Talos AI χτίζει συστήματα αυτοματισμού για leads, υποστήριξη πελατών, εσωτερικά εργαλεία και λειτουργικές ροές.",
    },
    a11y: {
      skipToContent: "Μετάβαση στο περιεχόμενο",
      primaryNav: "Ενότητες",
      languageNav: "Γλώσσα",
      legalNav: "Νομικά",
    },
    nav: {
      problem: "Πρόβλημα",
      solution: "Λύσεις",
      process: "Διαδικασία",
      book: "Ραντεβού",
      inspect: "Δες τις λύσεις",
      bookAudit: "Κλείσε συνάντηση",
    },
    hero: {
      kicker: "Αυτοματισμοί με AI",
      lines: ["AI agents", "για την", "επιχείρησή σου."],
      subtitle: "Φτιάχνουμε AI agents που διαχειρίζονται αιτήματα, απαντούν σε ερωτήσεις πελατών και συνδέουν τα συστήματά σου.",
      imageAlt: "Ασπρόμαυρο πορτρέτο ανθρωποειδούς ρομπότ",
    },
    problem: {
      kicker: "Πρόβλημα",
      title: "Πού χάνει χρόνο η ομάδα σου;",
      points: [
        "Ώρες χάνονται σε εργασίες που θα έπρεπε να παίρνουν λεπτά",
        "Τα leads κρυώνουν από αργό follow-up",
        "Τα δεδομένα είναι σκορπισμένα σε πέντε εργαλεία που δεν μιλάνε μεταξύ τους",
      ],
      imageAlt: "Μπλε υγρό στάζει από ένα ρομποτικό πόδι",
    },
    solution: {
      kicker: "Λύσεις",
      title: "Τι μπορεί να αναλάβει ένας AI agent;",
      blocks: [
        ["Διαχείριση leads", "Μόλις φτάσει ένα αίτημα, ο agent ελέγχει τα στοιχεία, ενημερώνει το CRM και ετοιμάζει μια προσωπική απάντηση για έγκριση."],
        ["Υποστήριξη πελατών", "Ο agent αντλεί απαντήσεις από την τεκμηρίωσή σου. Για σύνθετα θέματα, παραδίδει στην ομάδα σου το ιστορικό και μια σύνοψη."],
        ["Εσωτερικές ροές", "Ο agent διαβάζει τα εισερχόμενα έγγραφα, μεταφέρει τα δεδομένα στα συστήματά σου και επισημαίνει ό,τι λείπει."],
      ],
      imageAlt: "Ασπρόμαυρο χέρι ρομπότ που δείχνει μια φωτεινή σπίθα",
    },
    process: {
      kicker: "Διαδικασία",
      title: "Από την πρώτη συζήτηση στην πράξη.",
      cards: [
        ["01", "Audit", "Βρίσκουμε πρώτα τα bottlenecks που αξίζει πραγματικά να αυτοματοποιηθούν."],
        ["02", "Workflow Map", "Ορίζουμε inputs, εγκρίσεις, edge cases και σημεία ανθρώπινης παρέμβασης."],
        ["03", "Prototype", "Παραδίδουμε γρήγορα χρήσιμο automation και το δοκιμάζουμε σε πραγματική δουλειά."],
        ["04", "Deploy", "Παρακολουθούμε, βελτιώνουμε και τεκμηριώνουμε το σύστημα για επαναλήψιμη χρήση."],
      ],
      imageAlt: "Ασπρόμαυρο ρομπότ που τρέχει",
    },
    cta: {
      kicker: "Επόμενο βήμα",
      title: "Κλείσε συνάντηση.",
      sessionMeta:
        "Σε 60 λεπτά θα χαρτογραφήσουμε μία διαδικασία της επιχείρησής σου και θα δούμε αν αξίζει να την αυτοματοποιήσεις.",
      founderRole: "Ιδρυτής, Talos AI - Θεσσαλονίκη",
      contactPrompt: "Δεν είσαι έτοιμος για κράτηση; Γράψε μου απευθείας:",
      bookingTitle: "Διάλεξε ώρα",
      openCalendar: "Άνοιγμα στο Google Calendar",
      bookingMissing: "Πρόσθεσε NEXT_PUBLIC_BOOKING_URL για να ενεργοποιηθεί η σελίδα booking του Google Calendar.",
      embedNotice:
        "Το ημερολόγιο φιλοξενείται από την Google. Αν το φορτώσεις, η Google θα λάβει τη διεύθυνση IP σου και μπορεί να αποθηκεύσει ένα cookie στη συσκευή σου.",
      embedAction: "Φόρτωση ημερολογίου",
    },
    footer: {
      links: ["Impressum", "Πολιτική απορρήτου", "Όροι χρήσης"],
    },
  },
};
