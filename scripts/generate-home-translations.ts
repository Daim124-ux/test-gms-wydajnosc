import fs from 'fs-extra';
import path from 'path';

const messagesDir = path.join(process.cwd(), 'messages');

// Definujemy 13 języków ze wszystkimi sekcjami
const translations: Record<string, any> = {
  pl: {
    hero: {
      badge: "LIDER PRODUKCJI W POLSCE",
      titlePrefix: "Producent garaży, bram garażowych, altan i wiat",
      titleBrand: "GMS System",
      description: "GMS System to firma tworzona z pasją i zaangażowaniem, z wieloletnim doświadczeniem na rynku. Jako producent garaży blaszanych, bram garażowych, wygrodzeń i wiat śmietnikowych oferujemy funkcjonalne i estetyczne rozwiązania, które zwiększają bezpieczeństwo i ułatwiają organizację przestrzeni zarówno na osiedlach, jak i na prywatnych posesjach. Poznaj nas bliżej i już dziś przekonaj się, co możesz zyskać, wybierając najwyższą jakość i wiedzę specjalistów w swojej dziedzinie!",
      configureBtn: "SKONFIGURUJ POD SIEBIE",
      realizationsBtn: "ZOBACZ REALIZACJE",
      categories: {
        garaze: "garaże stalowe",
        bramyGarazowe: "bramy garażowe",
        altany: "altany śmietnikowe",
        wiaty: "wiaty stalowe",
        wygrodzenia: "wygrodzenia przemysłowe",
        oslony: "osłony śmietnikowe",
        scianki: "ścianki działowe",
        zielonyDach: "altany z zielonym dachem",
        drzwiPiwniczne: "drzwi piwniczne",
        bramySegmentowe: "bramy segmentowe",
        garazeSuperstrong: "garaże superstrong"
      },
      callouts: {
        garaze: "GARAŻE STALOWE",
        bramyGarazowe: "BRAMY GARAŻOWE",
        altany: "ALTANY ŚMIETNIKOWE",
        wiaty: "WIATY STALOWE",
        wygrodzenia: "WYGRODZENIA PRZEMYSŁOWE",
        oslony: "OSŁONY ŚMIETNIKOWE",
        scianki: "ŚCIANKI DZIAŁOWE",
        zielonyDach: "GARAŻ Z ZIELONYM DACHEM",
        drzwiPiwniczne: "DRZWI PIWNICZNE",
        bramySegmentowe: "BRAMY SEGMENTOWE",
        garazeSuperstrong: "GARAŻE SUPERSTRONG"
      }
    },
    about: {
      badge: "Jakość klasy premium",
      title: "Tworzeni z pasją.",
      titleHighlight: "Sprawdzeni w boju.",
      description: "Jako producent garaży blaszanych, bram garażowych, wygrodzeń i wiat śmietnikowych oferujemy funkcjonalne rozwiązania, które zwiększają bezpieczeństwo i ułatwiają organizację przestrzeni. Poznaj naszą jakość.",
      facts: [
        "Ponad 30 lat doświadczenia",
        "Tysiące zrealizowanych projektów",
        "Dostawy w całej Europie",
        "Rozwiązania dla domów i osiedli"
      ]
    },
    categories: {
      badge: "Kategorie Produktów",
      title: "Nasza produkcja.",
      subtitle: "Wybierz odpowiednie rozwiązanie.",
      prevCategory: "Poprzednia kategoria",
      nextCategory: "Następna kategoria",
      items: {
        garaze: {
          title: "Garaże Stalowe",
          description: "Trwałe i nowoczesne garaże na każdą posesję. Możliwość pełnej personalizacji pod wymiar."
        },
        bramy: {
          title: "Bramy Garażowe",
          description: "Bezpieczne bramy uchylne i dwuskrzydłowe, dopasowane do Twojego garażu."
        },
        altany: {
          title: "Altany śmietnikowe",
          description: "Estetyczne i funkcjonalne altany, dyskretnie maskujące przestrzeń odpadową."
        },
        wiaty: {
          title: "Wiaty Stalowe",
          description: "Solidne zadaszenia chroniące przed warunkami atmosferycznymi."
        },
        wygrodzenia: {
          title: "Wygrodzenia Przemysłowe",
          description: "Niezawodne systemy wygrodzeń idealne dla magazynów i obiektów przemysłowych."
        },
        oslony: {
          title: "Osłony Śmietnikowe",
          description: "Nowoczesne osłony ułatwiające organizację i dbające o estetykę otoczenia."
        },
        scianki: {
          title: "Ścianki Działowe",
          description: "Praktyczne rozwiązania do podziału przestrzeni magazynowych i piwnicznych."
        }
      }
    },
    whereToBuy: {
      badge: "Sieć dystrybucji",
      title: "Gdzie kupić?",
      subtitle: "Skontaktuj się z naszym dystrybutorem.",
      modalTitle: "Dystrybutor",
      modalSubtitle: "Skontaktuj się z wybranym regionem",
      selectedCountry: "Wybrane państwo",
      nameLabel: "Imię (opcjonalnie)",
      namePlaceholder: "Twoje imię",
      emailLabel: "E-mail (wymagany)",
      emailPlaceholder: "Twój adres e-mail",
      interestLabel: "Co Cię interesuje?",
      submitBtn: "Wyślij prośbę o kontakt",
      submitting: "Wysyłanie...",
      note: "Zostaw nam swój kontakt, a my przekażemy go partnerowi, który się do Ciebie odezwie.",
      toastDeselect: 'Odznacz "Ogólne informacje o produktach", aby wybrać poszczególne kategorie.',
      successTitle: "Wysłano pomyślnie!",
      successGreeting: "Dziękujemy",
      successNotice: "Przekazaliśmy Twoje zgłoszenie do dystrybutora w:",
      closeBtn: "Zamknij",
      interests: {
        general: "Ogólne informacje o produktach",
        garaze: "Garaże Stalowe",
        bramy: "Bramy Garażowe",
        altany: "Altany Śmietnikowe",
        wiaty: "Wiaty Stalowe",
        wygrodzenia: "Wygrodzenia Przemysłowe",
        oslony: "Osłony Śmietnikowe",
        scianki: "Ścianki Działowe"
      }
    },
    configuratorPromo: {
      badge: "Konfigurator 3D",
      title: "Twój projekt.",
      subtitle: "W każdym wymiarze.",
      description: "Zbuduj idealną przestrzeń. Zmieniaj wymiary, kolory i warianty w czasie rzeczywistym używając naszego narzędzia 3D.",
      button: "Przejdź do konfiguratora"
    },
    storePromo: {
      badge: "Sklep Online",
      title: "Wygodne zakupy.",
      subtitle: "Bezpośrednio od nas.",
      description: "Zamawiaj gotowe wiaty, akcesoria do bram, napędy i elementy wykończeniowe prosto od producenta, bez pośredników i z gwarancją jakości.",
      boxTitle: "Gotowe rozwiązania w jednym miejscu",
      benefits: [
        "Ceny prosto od producenta",
        "Szeroki wybór akcesoriów",
        "Szybka realizacja zamówień",
        "Bezpieczne płatności online"
      ],
      button: "Przejdź do sklepu"
    },
    b2b: {
      badge: "Partnerzy B2B",
      title: "Strefa biznesu.",
      subtitle: "Materiały dla profesjonalistów.",
      description: "Współpracujemy z deweloperami, architektami oraz dystrybutorami. Udostępniamy pełną dokumentację i profesjonalne doradztwo.",
      distributor: {
        title: "Zostań dystrybutorem",
        description: "Dołącz do naszej sieci i oferuj produkty GMS System. Gwarantujemy wsparcie marketingowe.",
        linkText: "Dowiedz się więcej"
      },
      architect: {
        title: "Strefa Architekta",
        description: "Pliki DWG, modele 3D, specyfikacje techniczne i atesty niezbędne do projektowania.",
        linkText: "Pobierz materiały"
      },
      catalogs: {
        title: "Katalogi i cenniki",
        description: "Aktualne katalogi produktowe oraz cenniki dedykowane dla partnerów biznesowych.",
        linkText: "Zobacz katalogi"
      },
      certificate: "Certyfikowana jakość produktów"
    },
    blog: {
      badge: "Baza wiedzy",
      title: "Ostatnie wpisy.",
      subtitle: "Inspiracje i wiedza.",
      buttonAll: "Wszystkie artykuły",
      readArticle: "Czytaj artykuł",
      posts: [
        {
          title: "Jak odpowiednio przygotować podłoże pod garaż blaszany?",
          excerpt: "Prawidłowe przygotowanie wylewki to klucz do długowieczności garażu. Zobacz nasz poradnik.",
          date: "10 Wrz 2026",
          category: "Poradnik"
        },
        {
          title: "Nowoczesne wiaty śmietnikowe na osiedlach – trendy 2026",
          excerpt: "Estetyka i funkcjonalność idą w parze. Przedstawiamy najnowsze realizacje.",
          date: "28 Sie 2026",
          category: "Realizacje"
        },
        {
          title: "Wybór napędu do bramy uchylnej. Na co zwrócić uwagę?",
          excerpt: "Automatyka bramowa ułatwia życie. Jak dobrać odpowiedni silnik do ciężaru bramy.",
          date: "15 Sie 2026",
          category: "Wiedza"
        }
      ]
    },
    gallery: {
      title: "Nasze Realizacje.",
      subtitle: "Zainspiruj się projektami naszych klientów.",
      viewAll: "Zobacz całą galerię",
      learnMore: "DOWIEDZ SIĘ WIĘCEJ",
      scrollLeft: "Przewiń w lewo",
      scrollRight: "Przewiń w prawo",
      items: {
        garaze: "Garaże Stalowe",
        wiatyRowerowe: "Wiaty Rowerowe",
        wygrodzenia: "Wygrodzenia",
        wiatyOgrodowe: "Wiaty Ogrodowe",
        altany: "Altany Śmietnikowe",
        bramySegmentowe: "Bramy Segmentowe"
      }
    },
    cta: {
      title: "Gotowy na",
      titleHighlight: "zmianę?",
      description: "Zaprojektuj idealną przestrzeń za pomocą naszego konfiguratora lub skontaktuj się z naszymi doradcami, aby uzyskać bezpłatną wycenę.",
      configBtn: "Skonfiguruj w 3D",
      contactBtn: "Skontaktuj się z nami"
    }
  },

  en: {
    hero: {
      badge: "LEADING PRODUCER IN POLAND",
      titlePrefix: "Manufacturer of garages, garage doors, gazebos and carports",
      titleBrand: "GMS System",
      description: "GMS System is built on passion and commitment, with many years of market experience. As a manufacturer of steel garages, sectional doors, industrial enclosures, and bin shelters, we deliver functional and aesthetic solutions that enhance security and organize space for residential estates and private properties. Discover what you gain by choosing premium quality and dedicated expertise!",
      configureBtn: "CUSTOMIZE YOUR PRODUCT",
      realizationsBtn: "VIEW REALIZATIONS",
      categories: {
        garaze: "steel garages",
        bramyGarazowe: "garage doors",
        altany: "bin shelters",
        wiaty: "steel carports",
        wygrodzenia: "industrial enclosures",
        oslony: "bin covers",
        scianki: "partition walls",
        zielonyDach: "green roof shelters",
        drzwiPiwniczne: "basement doors",
        bramySegmentowe: "sectional doors",
        garazeSuperstrong: "superstrong garages"
      },
      callouts: {
        garaze: "STEEL GARAGES",
        bramyGarazowe: "GARAGE DOORS",
        altany: "BIN SHELTERS",
        wiaty: "STEEL CARPORTS",
        wygrodzenia: "INDUSTRIAL ENCLOSURES",
        oslony: "BIN COVERS",
        scianki: "PARTITION WALLS",
        zielonyDach: "GREEN ROOF GARAGE",
        drzwiPiwniczne: "BASEMENT DOORS",
        bramySegmentowe: "SECTIONAL DOORS",
        garazeSuperstrong: "SUPERSTRONG GARAGES"
      }
    },
    about: {
      badge: "Premium class quality",
      title: "Created with passion.",
      titleHighlight: "Battle-tested.",
      description: "As a manufacturer of steel garages, garage doors, enclosures and bin shelters, we offer functional solutions that increase security and facilitate space management. Discover our quality.",
      facts: [
        "Over 30 years of experience",
        "Thousands of completed projects",
        "Deliveries across all Europe",
        "Solutions for homes and estates"
      ]
    },
    categories: {
      badge: "Product Categories",
      title: "Our production.",
      subtitle: "Choose the right solution.",
      prevCategory: "Previous category",
      nextCategory: "Next category",
      items: {
        garaze: {
          title: "Steel Garages",
          description: "Durable and modern garages for any property. Fully customizable to custom dimensions."
        },
        bramy: {
          title: "Garage Doors",
          description: "Secure up-and-over and double-leaf doors tailored precisely to your garage."
        },
        altany: {
          title: "Bin Shelters",
          description: "Aesthetic and functional shelters discreetly organizing waste disposal zones."
        },
        wiaty: {
          title: "Steel Carports",
          description: "Sturdy steel shelters protecting vehicles and equipment against weather conditions."
        },
        wygrodzenia: {
          title: "Industrial Enclosures",
          description: "Reliable partition systems perfect for logistics hubs and industrial premises."
        },
        oslony: {
          title: "Bin Covers",
          description: "Modern enclosures simplifying waste management and elevating property appearance."
        },
        scianki: {
          title: "Partition Walls",
          description: "Modular, high-durability dividing walls for storage rooms and basement compartments."
        }
      }
    },
    whereToBuy: {
      badge: "Distribution Network",
      title: "Where to buy?",
      subtitle: "Contact our regional distributor.",
      modalTitle: "Distributor",
      modalSubtitle: "Contact your local representative",
      selectedCountry: "Selected country",
      nameLabel: "Name (optional)",
      namePlaceholder: "Your name",
      emailLabel: "E-mail (required)",
      emailPlaceholder: "Your email address",
      interestLabel: "What are you interested in?",
      submitBtn: "Send contact request",
      submitting: "Sending...",
      note: "Leave your contact details and we will forward them to the partner responsible for your region.",
      toastDeselect: 'Deselect "General product info" to pick individual categories.',
      successTitle: "Sent successfully!",
      successGreeting: "Thank you",
      successNotice: "We have forwarded your inquiry to the distributor in:",
      closeBtn: "Close",
      interests: {
        general: "General product info",
        garaze: "Steel Garages",
        bramy: "Garage Doors",
        altany: "Bin Shelters",
        wiaty: "Steel Carports",
        wygrodzenia: "Industrial Enclosures",
        oslony: "Bin Covers",
        scianki: "Partition Walls"
      }
    },
    configuratorPromo: {
      badge: "3D Configurator",
      title: "Your project.",
      subtitle: "In every dimension.",
      description: "Design the perfect space. Modify dimensions, colors, and options in real time with our interactive 3D tool.",
      button: "Launch Configurator"
    },
    storePromo: {
      badge: "Online Store",
      title: "Convenient shopping.",
      subtitle: "Directly from the manufacturer.",
      description: "Order ready-made carports, door accessories, motors, and finishing trims straight from the source with full warranty.",
      boxTitle: "Complete solutions in one place",
      benefits: [
        "Direct manufacturer pricing",
        "Comprehensive accessory range",
        "Fast fulfillment and dispatch",
        "Secure online transactions"
      ],
      button: "Go to Store"
    },
    b2b: {
      badge: "B2B Partners",
      title: "Business Zone.",
      subtitle: "Resources for professionals.",
      description: "We cooperate with property developers, architects, and trade partners, supplying full CAD/BIM docs and expert advisory.",
      distributor: {
        title: "Become a Distributor",
        description: "Join our European network and distribute GMS System products with dedicated marketing backing.",
        linkText: "Learn more"
      },
      architect: {
        title: "Architect Hub",
        description: "DWG blueprints, 3D models, technical approvals, and architectural documentation.",
        linkText: "Download files"
      },
      catalogs: {
        title: "Catalogs & Pricing",
        description: "Up-to-date product catalogs and commercial price lists for verified business partners.",
        linkText: "View catalogs"
      },
      certificate: "Certified product quality"
    },
    blog: {
      badge: "Knowledge Hub",
      title: "Latest Posts.",
      subtitle: "Insights & inspiration.",
      buttonAll: "All articles",
      readArticle: "Read article",
      posts: [
        {
          title: "How to properly prepare the foundation for a steel garage?",
          excerpt: "Correct concrete base preparation is vital for structural stability and longevity. Read our guide.",
          date: "Sep 10, 2026",
          category: "Guide"
        },
        {
          title: "Modern bin shelters for residential estates – 2026 trends",
          excerpt: "Aesthetics and usability in harmony. Explore our latest European estate installations.",
          date: "Aug 28, 2026",
          category: "Projects"
        },
        {
          title: "Choosing an automated drive for up-and-over garage doors",
          excerpt: "Automation ensures everyday comfort. How to match motor power to door weight and leaf dimensions.",
          date: "Aug 15, 2026",
          category: "Knowledge"
        }
      ]
    },
    gallery: {
      title: "Our Realizations.",
      subtitle: "Get inspired by projects completed for our clients across Europe.",
      viewAll: "Explore full gallery",
      learnMore: "LEARN MORE",
      scrollLeft: "Scroll left",
      scrollRight: "Scroll right",
      items: {
        garaze: "Steel Garages",
        wiatyRowerowe: "Bike Shelters",
        wygrodzenia: "Industrial Fencing",
        wiatyOgrodowe: "Garden Shelters",
        altany: "Bin Enclosures",
        bramySegmentowe: "Sectional Doors"
      }
    },
    cta: {
      title: "Ready for",
      titleHighlight: "a change?",
      description: "Design your custom steel structure using our 3D configurator or get in touch with our specialists for a free calculation.",
      configBtn: "Customize in 3D",
      contactBtn: "Contact us"
    }
  },

  de: {
    hero: {
      badge: "FÜHRENDER HERSTELLER IN POLEN",
      titlePrefix: "Hersteller von Garagen, Toren, Gartenhäusern und Carports",
      titleBrand: "GMS System",
      description: "GMS System ist ein Unternehmen mit Leidenschaft und Engagement sowie langjähriger Markterfahrung. Als Hersteller von Stahlblechgaragen, Garagentoren, Industrieumzäunungen und Mülltonnenboxen bieten wir funktionale und ästhetische Lösungen für Eigenheime und Wohnanlagen. Überzeugen Sie sich selbst von höchster Qualität und Fachkompetenz!",
      configureBtn: "JETZT KONFIGURIEREN",
      realizationsBtn: "PROJEKTE ANSEHEN",
      categories: {
        garaze: "stahlgaragen",
        bramyGarazowe: "garagentore",
        altany: "mülltonnenboxen",
        wiaty: "stahl-carports",
        wygrodzenia: "industriezäune",
        oslony: "mülltonnen-verkleidungen",
        scianki: "trennwände",
        zielonyDach: "überdachungen mit gründach",
        drzwiPiwniczne: "kellertüren",
        bramySegmentowe: "sektionaltore",
        garazeSuperstrong: "superstrong garagen"
      },
      callouts: {
        garaze: "STAHLGARAGEN",
        bramyGarazowe: "GARAGENTORE",
        altany: "MÜLLTONNENBOXEN",
        wiaty: "STAHL-CARPORTS",
        wygrodzenia: "INDUSTRIEZÄUNE",
        oslony: "MÜLLTONNEN-VERKLEIDUNGEN",
        scianki: "TRENNWÄNDE",
        zielonyDach: "GARAGE MIT GRÜNDACH",
        drzwiPiwniczne: "KELLERTÜREN",
        bramySegmentowe: "SEKTIONALTORE",
        garazeSuperstrong: "SUPERSTRONG GARAGEN"
      }
    },
    about: {
      badge: "Premium-Qualität",
      title: "Mit Leidenschaft geschaffen.",
      titleHighlight: "In der Praxis bewährt.",
      description: "Als Hersteller von Stahlgaragen, Toren, Zäunen und Mülltonnenboxen bieten wir funktionale Lösungen mit höchster Qualität.",
      facts: [
        "Über 30 Jahre Erfahrung",
        "Tausende realisierte Projekte",
        "Lieferungen in ganz Europa",
        "Lösungen für Häuser und Wohnsiedlungen"
      ]
    },
    categories: {
      badge: "Produktkategorien",
      title: "Unsere Produktion.",
      subtitle: "Wählen Sie die perfekte Lösung.",
      prevCategory: "Vorherige Kategorie",
      nextCategory: "Nächste Kategorie",
      items: {
        garaze: {
          title: "Stahlgaragen",
          description: "Langlebige und moderne Garagen für jedes Grundstück. Maßgeschneidert und individuell konfigurierbar."
        },
        bramy: {
          title: "Garagentore",
          description: "Sichere Schwing- und Flügeltore, millimetergenau abgestimmt auf Ihre Garage."
        },
        altany: {
          title: "Mülltonnenboxen",
          description: "Ästhetische und funktionale Einhausungen zur sauberen Strukturierung des Abfallbereichs."
        },
        wiaty: {
          title: "Stahl-Carports",
          description: "Robuste Überdachungen für zuverlässigen Schutz vor jeder Witterung."
        },
        wygrodzenia: {
          title: "Industriezäune",
          description: "Zuverlässige Schutz- und Trennsysteme für Lager- und Industrieanlagen."
        },
        oslony: {
          title: "Mülltonnen-Verkleidungen",
          description: "Moderne Abdeckungen für mehr Ordnung und saubere Optik im Umfeld."
        },
        scianki: {
          title: "Trennwände",
          description: "Praktische Systemtrennwände zur Einteilung von Lager- und Kellerräumen."
        }
      }
    },
    whereToBuy: {
      badge: "Vertriebsnetz",
      title: "Wo kaufen?",
      subtitle: "Kontaktieren Sie unseren Fachhändler vor Ort.",
      modalTitle: "Fachhändler",
      modalSubtitle: "Wenden Sie sich an Ihren regionalen Partner",
      selectedCountry: "Ausgewähltes Land",
      nameLabel: "Name (optional)",
      namePlaceholder: "Ihr Name",
      emailLabel: "E-Mail (erforderlich)",
      emailPlaceholder: "Ihre E-Mail-Adresse",
      interestLabel: "Was interessiert Sie?",
      submitBtn: "Kontaktanfrage senden",
      submitting: "Wird gesendet...",
      note: "Hinterlassen Sie Ihre Kontaktdaten – wir leiten Ihre Anfrage direkt an den zuständigen Händler weiter.",
      toastDeselect: 'Wählen Sie "Allgemeine Produktinformationen" ab, um Kategorien zu wählen.',
      successTitle: "Erfolgreich versendet!",
      successGreeting: "Vielen Dank",
      successNotice: "Wir haben Ihre Anfrage weitergeleitet an den Partner in:",
      closeBtn: "Schließen",
      interests: {
        general: "Allgemeine Produktinformationen",
        garaze: "Stahlgaragen",
        bramy: "Garagentore",
        altany: "Mülltonnenboxen",
        wiaty: "Stahl-Carports",
        wygrodzenia: "Industriezäune",
        oslony: "Mülltonnen-Verkleidungen",
        scianki: "Trennwände"
      }
    },
    configuratorPromo: {
      badge: "3D-Konfigurator",
      title: "Ihr Projekt.",
      subtitle: "In jeder Dimension.",
      description: "Entwerfen Sie Ihren idealen Raum. Passen Sie Maße, Farben und Varianten in Echtzeit mit unserem 3D-Tool an.",
      button: "Zum Konfigurator"
    },
    storePromo: {
      badge: "Online-Shop",
      title: "Bequem einkaufen.",
      subtitle: "Direkt ab Werk.",
      description: "Bestellen Sie Carports, Torantriebe, Zubehör und Abschlussprofile direkt vom Hersteller mit voller Garantie.",
      boxTitle: "Komplettlösungen aus einer Hand",
      benefits: [
        "Preise direkt vom Hersteller",
        "Breites Zubehörsortiment",
        "Schnelle Auftragsabwicklung",
        "Sichere Online-Zahlung"
      ],
      button: "Zum Online-Shop"
    },
    b2b: {
      badge: "B2B-Partner",
      title: "Business-Bereich.",
      subtitle: "Materialien für Profis.",
      description: "Wir arbeiten eng mit Bauträgern, Architekten und Händlern zusammen. Bereitstellung aller CAD-Daten und technische Beratung.",
      distributor: {
        title: "Händler werden",
        description: "Treten Sie unserem europäischen Netzwerk bei und vertreiben Sie GMS System Produkte.",
        linkText: "Mehr erfahren"
      },
      architect: {
        title: "Architekten-Zone",
        description: "DWG-Dateien, 3D-Modelle, technische Merkblätter und bauaufsichtliche Zulassungen.",
        linkText: "Dateien herunterladen"
      },
      catalogs: {
        title: "Kataloge & Preislisten",
        description: "Aktuelle Produktkataloge und exklusive Konditionen für gewerbliche Partner.",
        linkText: "Kataloge einsehen"
      },
      certificate: "Zertifizierte Produktqualität"
    },
    blog: {
      badge: "Wissensdatenbank",
      title: "Neueste Beiträge.",
      subtitle: "Inspiration und Fachwissen.",
      buttonAll: "Alle Artikel",
      readArticle: "Artikel lesen",
      posts: [
        {
          title: "Wie bereitet man den Untergrund für eine Stahlgarage richtig vor?",
          excerpt: "Das Fundament ist die Basis für jahrzehntelange Stabilität. Unser Ratgeber erklärt Schritt für Schritt.",
          date: "10. Sep. 2026",
          category: "Ratgeber"
        },
        {
          title: "Moderne Mülltonnenboxen in Wohnanlagen – Trends 2026",
          excerpt: "Ästhetik und Funktionalität vereint. Entdecken Sie aktuelle Referenzprojekte.",
          date: "28. Aug. 2026",
          category: "Referenzen"
        },
        {
          title: "Auswahl des passenden Schwingtorantriebs: Worauf achten?",
          excerpt: "Torautomatik steigert den Komfort. Wie Sie die passende Zugkraft richtig berechnen.",
          date: "15. Aug. 2026",
          category: "Wissen"
        }
      ]
    },
    gallery: {
      title: "Unsere Referenzen.",
      subtitle: "Lassen Sie sich von europaweit realisierten Projekten inspirieren.",
      viewAll: "Gesamte Galerie ansehen",
      learnMore: "MEHR ERFAHREN",
      scrollLeft: "Nach links scrollen",
      scrollRight: "Nach rechts scrollen",
      items: {
        garaze: "Stahlgaragen",
        wiatyRowerowe: "Fahrradüberdachungen",
        wygrodzenia: "Industriezäune",
        wiatyOgrodowe: "Gartenüberdachungen",
        altany: "Mülltonnenboxen",
        bramySegmentowe: "Sektionaltore"
      }
    },
    cta: {
      title: "Bereit für eine",
      titleHighlight: "Veränderung?",
      description: "Entwerfen Sie Ihren Raum im 3D-Konfigurator oder fordern Sie ein kostenloses und unverbindliches Angebot unserer Experten an.",
      configBtn: "In 3D konfigurieren",
      contactBtn: "Kontakt aufnehmen"
    }
  },

  fr: {
    hero: {
      badge: "LEADER DE PRODUCTION EN POLOGNE",
      titlePrefix: "Fabricant de garages, portes de garage, abris et carports",
      titleBrand: "GMS System",
      description: "GMS System est une entreprise animée par la passion et l'engagement, avec une longue expérience sur le marché. En tant que fabricant de garages métalliques, portes de garage, clôtures et abris conteneurs, nous proposons des solutions esthétiques et fonctionnelles.",
      configureBtn: "CONFIGURER SUR MESURE",
      realizationsBtn: "VOIR LES RÉALISATIONS",
      categories: {
        garaze: "garages en acier",
        bramyGarazowe: "portes de garage",
        altany: "abris pour conteneurs",
        wiaty: "carports métalliques",
        wygrodzenia: "clôtures industrielles",
        oslony: "caches-poubelles",
        scianki: "cloisons de séparation",
        zielonyDach: "abris à toit végétalisé",
        drzwiPiwniczne: "portes de cave",
        bramySegmentowe: "portes sectionnelles",
        garazeSuperstrong: "garages superstrong"
      },
      callouts: {
        garaze: "GARAGES EN ACIER",
        bramyGarazowe: "PORTES DE GARAGE",
        altany: "ABRIS CONTENEURS",
        wiaty: "CARPORTS EN ACIER",
        wygrodzenia: "CLÔTURES INDUSTRIELLES",
        oslony: "CACHES-POUBELLES",
        scianki: "CLOISONS DE SÉPARATION",
        zielonyDach: "GARAGE AVEC TOIT VERT",
        drzwiPiwniczne: "PORTES DE CAVE",
        bramySegmentowe: "PORTES SECTIONNELLES",
        garazeSuperstrong: "GARAGES SUPERSTRONG"
      }
    },
    about: {
      badge: "Qualité premium",
      title: "Créé avec passion.",
      titleHighlight: "Éprouvé sur le terrain.",
      description: "En tant que fabricant de garages, portes, clôtures et abris conteneurs, nous proposons des solutions fonctionnelles qui améliorent la sécurité.",
      facts: [
        "Plus de 30 ans d'expérience",
        "Des milliers de projets réalisés",
        "Livraisons dans toute l'Europe",
        "Solutions pour maisons et lotissements"
      ]
    },
    categories: {
      badge: "Catégories de Produits",
      title: "Notre production.",
      subtitle: "Choisissez la solution adaptée.",
      prevCategory: "Catégorie précédente",
      nextCategory: "Catégorie suivante",
      items: {
        garaze: {
          title: "Garages en Acier",
          description: "Garages durables et modernes pour tout type de terrain. Entièrement personnalisables sur mesure."
        },
        bramy: {
          title: "Portes de Garage",
          description: "Portes basculantes et battantes hautement sécurisées, adaptées à votre garage."
        },
        altany: {
          title: "Abris pour Conteneurs",
          description: "Abris esthétiques et fonctionnels, dissimulant discrètement les bacs à déchets."
        },
        wiaty: {
          title: "Carports en Acier",
          description: "Auvents solides protégeant vos véhicules contre les intempéries."
        },
        wygrodzenia: {
          title: "Clôtures Industrielles",
          description: "Systèmes de clôture fiables et robustes pour entrepôts et sites industriels."
        },
        oslony: {
          title: "Caches-Poubelles",
          description: "Habillages design facilitant le tri et préservant l'esthétique des abords."
        },
        scianki: {
          title: "Cloisons de Séparation",
          description: "Solutions modulaires pour compartimenter caves, remises et espaces de stockage."
        }
      }
    },
    whereToBuy: {
      badge: "Réseau de distribution",
      title: "Où acheter ?",
      subtitle: "Contactez notre distributeur local.",
      modalTitle: "Distributeur",
      modalSubtitle: "Contactez le représentant de votre région",
      selectedCountry: "Pays sélectionné",
      nameLabel: "Nom (facultatif)",
      namePlaceholder: "Votre nom",
      emailLabel: "E-mail (requis)",
      emailPlaceholder: "Votre adresse e-mail",
      interestLabel: "Quel produit vous intéresse ?",
      submitBtn: "Envoyer la demande",
      submitting: "Envoi en cours...",
      note: "Indiquez vos coordonnées, nous les transmettrons au partenaire qui vous recontactera rapidement.",
      toastDeselect: 'Décochez "Informations générales" pour sélectionner des catégories précises.',
      successTitle: "Message envoyé avec succès !",
      successGreeting: "Merci",
      successNotice: "Votre demande a été transmise au distributeur pour le pays suivant :",
      closeBtn: "Fermer",
      interests: {
        general: "Informations générales sur les produits",
        garaze: "Garages en Acier",
        bramy: "Portes de Garage",
        altany: "Abris pour Conteneurs",
        wiaty: "Carports en Acier",
        wygrodzenia: "Clôtures Industrielles",
        oslony: "Caches-Poubelles",
        scianki: "Cloisons de Séparation"
      }
    },
    configuratorPromo: {
      badge: "Configurateur 3D",
      title: "Votre projet.",
      subtitle: "Dans toutes ses dimensions.",
      description: "Concevez l'espace idéal. Ajustez dimensions, finitions et options en temps réel grâce à notre outil 3D immersif.",
      button: "Accéder au configurateur"
    },
    storePromo: {
      badge: "Boutique en Ligne",
      title: "Achats simplifiés.",
      subtitle: "Directement du fabricant.",
      description: "Commandez carports, motorisations, accessoires et profilés directement chez le producteur avec garantie fabricant.",
      boxTitle: "Toutes nos solutions au même endroit",
      benefits: [
        "Tarifs directs d'usine",
        "Large choix d'accessoires",
        "Expédition rapide des commandes",
        "Paiements en ligne sécurisés"
      ],
      button: "Visiter la boutique"
    },
    b2b: {
      badge: "Partenaires B2B",
      title: "Espace Professionnels.",
      subtitle: "Ressources pour architectes et pros.",
      description: "Nous accompagnons promoteurs, architectes et distributeurs en fournissant plans techniques et expertise métier.",
      distributor: {
        title: "Devenir distributeur",
        description: "Rejoignez notre réseau européen et commercialisez les solutions GMS System avec un appui marketing complet.",
        linkText: "En savoir plus"
      },
      architect: {
        title: "Espace Architectes",
        description: "Fichiers DWG, modélisations 3D, fiches techniques et homologations nécessaires à la conception.",
        linkText: "Télécharger les fichiers"
      },
      catalogs: {
        title: "Catalogues & Tarifs",
        description: "Catalogues produits à jour et barèmes tarifaires dédiés aux partenaires d'affaires.",
        linkText: "Consulter les catalogues"
      },
      certificate: "Qualité certifiée des produits"
    },
    blog: {
      badge: "Base de connaissances",
      title: "Derniers articles.",
      subtitle: "Inspirations et conseils techniques.",
      buttonAll: "Tous les articles",
      readArticle: "Lire l'article",
      posts: [
        {
          title: "Comment préparer convenablement le sol pour un garage métallique ?",
          excerpt: "La qualité de la dalle béton garantit la pérennité de votre garage. Suivez notre guide pratique.",
          date: "10 sept. 2026",
          category: "Guide"
        },
        {
          title: "Abris pour conteneurs modernes en copropriété – tendances 2026",
          excerpt: "Allier esthétique et propreté urbaine : zoom sur nos réalisations récentes en Europe.",
          date: "28 août 2026",
          category: "Réalisations"
        },
        {
          title: "Bien choisir sa motorisation pour porte basculante : nos conseils",
          excerpt: "L'automatisation facilite votre quotidien. Comment sélectionner la puissance adaptée au vantail.",
          date: "15 août 2026",
          category: "Conseils"
        }
      ]
    },
    gallery: {
      title: "Nos Réalisations.",
      subtitle: "Inspirez-vous des aménagements réalisés chez nos clients en Europe.",
      viewAll: "Voir toute la galerie",
      learnMore: "EN SAVOIR PLUS",
      scrollLeft: "Faire défiler à gauche",
      scrollRight: "Faire défiler à droite",
      items: {
        garaze: "Garages en Acier",
        wiatyRowerowe: "Abris Vélos",
        wygrodzenia: "Clôtures Industrielles",
        wiatyOgrodowe: "Abris de Jardin",
        altany: "Abris Conteneurs",
        bramySegmentowe: "Portes Sectionnelles"
      }
    },
    cta: {
      title: "Prêt pour le",
      titleHighlight: "changement ?",
      description: "Concevez votre abri sur mesure dans le configurateur 3D ou contactez nos conseillers pour un devis gratuit et personnalisé.",
      configBtn: "Configurer en 3D",
      contactBtn: "Nous contacter"
    }
  },

  ua: {
    hero: {
      badge: "ЛІДЕР ВИРОБНИЦТВА В ПОЛЬЩІ",
      titlePrefix: "Виробник гаражів, гаражних воріт, альтанок та навісів",
      titleBrand: "GMS System",
      description: "GMS System — це компанія, створена з пристрастю та відданістю, з багаторічним досвідом на ринку. Як виробник сталевих гаражів, воріт, огорож та сміттєвих навісів, ми пропонуємо функціональні та естетичні рішення для приватних будинків і житлових комплексів.",
      configureBtn: "НАЛАШТУВАТИ ПІД СЕБЕ",
      realizationsBtn: "ПЕРЕГЛЯНУТИ РЕАЛІЗАЦІЇ",
      categories: {
        garaze: "сталеві гаражі",
        bramyGarazowe: "гаражні ворота",
        altany: "сміттєві навіси",
        wiaty: "сталеві навіси",
        wygrodzenia: "промислові огорожі",
        oslony: "огорожі для баків",
        scianki: "перегородки",
        zielonyDach: "навіси з зеленим дахом",
        drzwiPiwniczne: "підвальні двері",
        bramySegmentowe: "секційні ворота",
        garazeSuperstrong: "гаражі superstrong"
      },
      callouts: {
        garaze: "СТАЛЕВІ ГАРАЖІ",
        bramyGarazowe: "ГАРАЖНІ ВОРОТА",
        altany: "СМІТТЄВІ НАВІСИ",
        wiaty: "СТАЛЕВІ НАВІСИ",
        wygrodzenia: "ПРОМИСЛОВІ ОГОРОЖІ",
        oslony: "ОГОРОЖІ ДЛЯ БАКІВ",
        scianki: "ПЕРЕГОРОДКИ",
        zielonyDach: "ГАРАЖ З ЗЕЛЕНИМ ДАХОМ",
        drzwiPiwniczne: "ПІДВАЛЬНІ ДВЕРІ",
        bramySegmentowe: "СЕКЦІЙНІ ВОРОТА",
        garazeSuperstrong: "ГАРАЖІ SUPERSTRONG"
      }
    },
    about: {
      badge: "Якість преміум-класу",
      title: "Створено з пристрастю.",
      titleHighlight: "Перевірено на практиці.",
      description: "Як виробник сталевих гаражів, гаражних воріт, огорож і сміттєвих навісів, ми пропонуємо функціональні рішення високої якості.",
      facts: [
        "Понад 30 років досвіду",
        "Тисячі реалізованих проєктів",
        "Доставка по всій Європі",
        "Рішення для приватних садиб і комплексів"
      ]
    },
    categories: {
      badge: "Категорії Продукції",
      title: "Наше виробництво.",
      subtitle: "Оберіть відповідне рішення.",
      prevCategory: "Попередня категорія",
      nextCategory: "Наступна категорія",
      items: {
        garaze: {
          title: "Сталеві Гаражі",
          description: "Надійні та сучасні гаражі для кожної ділянки. Повна персоналізація під необхідні розміри."
        },
        bramy: {
          title: "Гаражні Ворота",
          description: "Безпечні підйомно-поворотні та розпашні ворота, ідеально підігнані до вашого гаража."
        },
        altany: {
          title: "Сміттєві Навіси",
          description: "Естетичні та функціональні навіси, що приховують зону утилізації відходів."
        },
        wiaty: {
          title: "Сталеві Навіси",
          description: "Міцні укриття для захисту автомобілів та техніки від будь-яких погодних умов."
        },
        wygrodzenia: {
          title: "Промислові Огорожі",
          description: "Надійні модульні системи огорож для складських комплексів та виробничих об'єктів."
        },
        oslony: {
          title: "Огорожі для Баків",
          description: "Сучасні конструкції для організації чистоти та привабливого вигляду прилеглої території."
        },
        scianki: {
          title: "Перегородки",
          description: "Практичні рішення для розділення складських зон і підвальних приміщень."
        }
      }
    },
    whereToBuy: {
      badge: "Мережа дистрибуції",
      title: "Де купити?",
      subtitle: "Зв'яжіться з нашим регіональним дистриб'ютором.",
      modalTitle: "Дистриб'ютор",
      modalSubtitle: "Зв'яжіться з представником вашого регіону",
      selectedCountry: "Обрана країна",
      nameLabel: "Ім'я (необов'язково)",
      namePlaceholder: "Ваше ім'я",
      emailLabel: "E-mail (обов'язково)",
      emailPlaceholder: "Ваша електронна пошта",
      interestLabel: "Що вас цікавить?",
      submitBtn: "Надіслати запит",
      submitting: "Надсилання...",
      note: "Залиште контакти, і ми передамо їх нашому регіональному партнеру для оперативного зв'язку.",
      toastDeselect: 'Зніміть вибір з "Загальна інформація", щоб обрати окремі категорії.',
      successTitle: "Успішно надіслано!",
      successGreeting: "Дякуємо",
      successNotice: "Ми передали вашу заявку дистриб'ютору в країні:",
      closeBtn: "Закрити",
      interests: {
        general: "Загальна інформація про продукцію",
        garaze: "Сталеві Гаражі",
        bramy: "Гаражні Ворота",
        altany: "Сміттєві Навіси",
        wiaty: "Сталеві Навіси",
        wygrodzenia: "Промислові Огорожі",
        oslony: "Огорожі для Баків",
        scianki: "Перегородки"
      }
    },
    configuratorPromo: {
      badge: "3D Конфігуратор",
      title: "Ваш проєкт.",
      subtitle: "У кожному вимірі.",
      description: "Створіть ідеальний простір. Змінюйте параметри, кольори та елементи в режимі реального часу в нашому 3D інструменті.",
      button: "Відкрити конфігуратор"
    },
    storePromo: {
      badge: "Онлайн-Магазин",
      title: "Зручні покупки.",
      subtitle: "Безпосередньо від виробника.",
      description: "Замовляйте готові навіси, автоматику до воріт, фурнітуру та комплектуючі без посередників з прямою гарантією.",
      boxTitle: "Готові рішення в одному місці",
      benefits: [
        "Ціни напряму від виробника",
        "Широкий вибір аксесуарів",
        "Швидка обробка замовлень",
        "Безпечна онлайн-оплата"
      ],
      button: "Перейти до магазину"
    },
    b2b: {
      badge: "Партнери B2B",
      title: "Бізнес-простір.",
      subtitle: "Матеріали для професіоналів.",
      description: "Співпрацюємо з девелоперами, архітекторами та дистриб'юторами. Надаємо креслення, документацію та консультації.",
      distributor: {
        title: "Стати дистриб'ютором",
        description: "Приєднуйтесь до європейської мережі та представляйте надійну продукцію GMS System з нашою підтримкою.",
        linkText: "Дізнатися більше"
      },
      architect: {
        title: "Зона Архітектора",
        description: "Файли DWG, 3D моделі, технічні специфікації та європейські сертифікати відповідності.",
        linkText: "Завантажити файли"
      },
      catalogs: {
        title: "Каталоги та прайси",
        description: "Актуальні каталоги продукції та спеціальні комерційні умови для бізнес-партнерів.",
        linkText: "Переглянути каталоги"
      },
      certificate: "Сертифікована якість продукції"
    },
    blog: {
      badge: "База знань",
      title: "Останні публікації.",
      subtitle: "Ідеї та експертні поради.",
      buttonAll: "Всі статті",
      readArticle: "Читати статтю",
      posts: [
        {
          title: "Як правильно підготувати основу під металевий гараж?",
          excerpt: "Якісна підготовка фундаменту — запорука довговічності всієї конструкції. Читайте наш посібник.",
          date: "10 вер. 2026",
          category: "Посібник"
        },
        {
          title: "Сучасні сміттєві навіси для житлових масивів – тренди 2026",
          excerpt: "Естетика та функціональність поряд. Огляд нових європейських проєктів благоустрою.",
          date: "28 серп. 2026",
          category: "Реалізації"
        },
        {
          title: "Вибір приводу для підйомно-поворотних воріт: на що звернути увагу?",
          excerpt: "Автоматика гарантує щоденний комфорт. Як точно підібрати потужність мотора до ваги воріт.",
          date: "15 серп. 2026",
          category: "Знання"
        }
      ]
    },
    gallery: {
      title: "Наші Реалізації.",
      subtitle: "Надихайтеся проєктами, успішно втіленими для наших клієнтів по всій Європі.",
      viewAll: "Переглянути всю галерею",
      learnMore: "ДІЗНАТИСЯ БІЛЬШЕ",
      scrollLeft: "Прокрутити вліво",
      scrollRight: "Прокрутити вправо",
      items: {
        garaze: "Сталеві Гаражі",
        wiatyRowerowe: "Велосипедні Навіси",
        wygrodzenia: "Промислові Огорожі",
        wiatyOgrodowe: "Садові Навіси",
        altany: "Сміттєві Навіси",
        bramySegmentowe: "Секційні Ворота"
      }
    },
    cta: {
      title: "Готові до",
      titleHighlight: "змін?",
      description: "Спроєктуйте ідеальну конструкцію у нашому 3D конфігураторі або зв'яжіться з експертами для безкоштовного розрахунку.",
      configBtn: "Сконфігурувати у 3D",
      contactBtn: "Зв'язатися з нами"
    }
  },

  sk: {
    hero: {
      badge: "LÍDER VÝROBY V POĽSKU",
      titlePrefix: "Výrobca garáží, garážových brán, altánkov a prístreškov",
      titleBrand: "GMS System",
      description: "GMS System je spoločnosť tvorená s vášňou a odhodlaním, s dlhoročnými skúsenosťami na trhu. Ponúkame funkčné a estetické oceľové riešenia pre rodinné domy aj obytné súbory.",
      configureBtn: "NAKONFIGURUJTE SI",
      realizationsBtn: "POZRIEŤ REALIZÁCIE",
      categories: {
        garaze: "oceľové garáže",
        bramyGarazowe: "garážové brány",
        altany: "prístrešky na odpad",
        wiaty: "oceľové prístrešky",
        wygrodzenia: "priemyselné oplotenia",
        oslony: "kryty na kontajnery",
        scianki: "deliace steny",
        zielonyDach: "altánky so zelenou strechou",
        drzwiPiwniczne: "pivničné dvere",
        bramySegmentowe: "sekčné brány",
        garazeSuperstrong: "garáže superstrong"
      },
      callouts: {
        garaze: "OCEĽOVÉ GARÁŽE",
        bramyGarazowe: "GARÁŽOVÉ BRÁNY",
        altany: "PRÍSTREŠKY NA ODPAD",
        wiaty: "OCEĽOVÉ PRÍSTREŠKY",
        wygrodzenia: "PRIEMYSELNÉ OPLOTENIA",
        oslony: "KRYTY NA KONTAJNERY",
        scianki: "DELIACE STENY",
        zielonyDach: "GARÁŽ SO ZELENOU STRECHOU",
        drzwiPiwniczne: "PIVNIČNÉ DVERE",
        bramySegmentowe: "SEKČNÉ BRÁNY",
        garazeSuperstrong: "GARÁŽE SUPERSTRONG"
      }
    },
    about: {
      badge: "Prémiová kvalita",
      title: "Tvorený s vášňou.",
      titleHighlight: "Overené v praxi.",
      description: "Ako výrobca oceľových garáží, brán a oplotení ponúkame špičkové riešenia zvyšujúce bezpečnosť a estetiku.",
      facts: [
        "Viac ako 30 rokov skúseností",
        "Tisíce zrealizovaných projektov",
        "Dodávky po celej Európe",
        "Riešenia pre domy a sídliská"
      ]
    },
    categories: {
      badge: "Kategórie Produktov",
      title: "Naša výroba.",
      subtitle: "Vyberte si vhodné riešenie.",
      prevCategory: "Predchádzajúca kategória",
      nextCategory: "Nasledujúca kategória",
      items: {
        garaze: {
          title: "Oceľové Garáže",
          description: "Odolné a moderné garáže pre každý pozemok. Možnosť prispôsobenia rozmerov na mieru."
        },
        bramy: {
          title: "Garážové Brány",
          description: "Bezpečné výklopné a dvojkrídlové brány navrhnuté pre vašu garáž."
        },
        altany: {
          title: "Prístrešky na Odpad",
          description: "Estetické a funkčné prístrešky pre diskrétne a čisté uskladnenie kontajnerov."
        },
        wiaty: {
          title: "Oceľové Prístrešky",
          description: "Robustné zastrešenia chrániace vozidlá a majetok pred poveternostnými vplyvmi."
        },
        wygrodzenia: {
          title: "Priemyselné Oplotenia",
          description: "Spoľahlivé deliace a oplotovacie systémy pre sklady a priemyselné areály."
        },
        oslony: {
          title: "Kryty na Kontajnery",
          description: "Moderné boxy zlepšujúce organizáciu odpadu a estetiku okolia."
        },
        scianki: {
          title: "Deliace Steny",
          description: "Praktické modulárne priečky na predelenie skladov a pivničných priestorov."
        }
      }
    },
    whereToBuy: {
      badge: "Distribučná sieť",
      title: "Kde kúpiť?",
      subtitle: "Kontaktujte nášho regionálneho distribútora.",
      modalTitle: "Distribútor",
      modalSubtitle: "Spojte sa so zástupcom pre váš región",
      selectedCountry: "Vybraná krajina",
      nameLabel: "Meno (voliteľné)",
      namePlaceholder: "Vaše meno",
      emailLabel: "E-mail (povinné)",
      emailPlaceholder: "Váš e-mail",
      interestLabel: "O aké produkty máte záujem?",
      submitBtn: "Odoslať dopyt",
      submitting: "Odosiela sa...",
      note: "Zanechajte nám kontakt a my ho posunieme partnerovi, ktorý sa vám čoskoro ozve.",
      toastDeselect: 'Zrušte označenie "Všeobecné informácie", aby ste si vybrali kategórie.',
      successTitle: "Úspešne odoslané!",
      successGreeting: "Ďakujeme",
      successNotice: "Posunuli sme vašu požiadavku distribútorovi v krajine:",
      closeBtn: "Zavrieť",
      interests: {
        general: "Všeobecné informácie o produktoch",
        garaze: "Oceľové Garáže",
        bramy: "Garážové Brány",
        altany: "Prístrešky na Odpad",
        wiaty: "Oceľové Prístrešky",
        wygrodzenia: "Priemyselné Oplotenia",
        oslony: "Kryty na Kontajnery",
        scianki: "Deliace Steny"
      }
    },
    configuratorPromo: {
      badge: "3D Konfigurátor",
      title: "Váš projekt.",
      subtitle: "V každom rozmere.",
      description: "Navrhnite si ideálny priestor. Meňte rozmery, farby a varianty v reálnom čase pomocou nášho 3D nástroja.",
      button: "Spustiť konfigurátor"
    },
    storePromo: {
      badge: "Online Obchod",
      title: "Pohodlný nákup.",
      subtitle: "Priamo od výrobcu.",
      description: "Objednávajte hotové prístrešky, pohony brán a príslušenstvo bez sprostredkovateľov a so zárukou.",
      boxTitle: "Hotové riešenia na jednom mieste",
      benefits: [
        "Ceny priamo od výrobcu",
        "Široká ponuka príslušenstva",
        "Rýchle vybavenie objednávky",
        "Bezpečné platby online"
      ],
      button: "Prejsť do obchodu"
    },
    b2b: {
      badge: "B2B Partneri",
      title: "Biznis zóna.",
      subtitle: "Materiály pre profesionálov.",
      description: "Spolupracujeme s developermi, architektmi a predajcami. Poskytujeme kompletné CAD podklady a poradenstvo.",
      distributor: {
        title: "Staňte sa distribútorom",
        description: "Pridajte sa k našej európskej sieti a ponúkajte produkty GMS System s marketingovou podporou.",
        linkText: "Zistiť viac"
      },
      architect: {
        title: "Zóna pre architektov",
        description: "Výkresy DWG, 3D modely, technické špecifikácie a certifikáty pre projektovanie.",
        linkText: "Stiahnuť podklady"
      },
      catalogs: {
        title: "Katalógy a cenníky",
        description: "Aktuálne produktové katalógy a veľkoobchodné cenníky pre obchodných partnerov.",
        linkText: "Zobraziť katalógy"
      },
      certificate: "Certifikovaná kvalita výrobkov"
    },
    blog: {
      badge: "Znalostná báza",
      title: "Najnovšie články.",
      subtitle: "Inšpirácie a odborné tipy.",
      buttonAll: "Všetky články",
      readArticle: "Čítať článok",
      posts: [
        {
          title: "Ako správne pripraviť podklad pod plechovú garáž?",
          excerpt: "Kvalitná betónová doska je základom pre dlhú životnosť celej stavby. Prečítajte si náš návod.",
          date: "10. sept. 2026",
          category: "Návod"
        },
        {
          title: "Moderné prístrešky na odpad v obytných zónach – trendy 2026",
          excerpt: "Estetika a hygiena idú ruka v ruke. Predstavujeme najnovšie realizácie.",
          date: "28. aug. 2026",
          category: "Realizácie"
        },
        {
          title: "Výber pohonu pre výklopnú garážovú bránu: Na čo si dať pozor?",
          excerpt: "Automatizácia uľahčuje každodenný život. Ako správne zvoliť výkon podľa váhy krídla.",
          date: "15. aug. 2026",
          category: "Znalosti"
        }
      ]
    },
    gallery: {
      title: "Naše Realizácie.",
      subtitle: "Inšpirujte sa projektmi našich zákazníkov z celej Európy.",
      viewAll: "Zobraziť celú galériu",
      learnMore: "ZISTIŤ VIAC",
      scrollLeft: "Posunúť doľava",
      scrollRight: "Posunúť doprava",
      items: {
        garaze: "Oceľové Garáže",
        wiatyRowerowe: "Cyklistické Prístrešky",
        wygrodzenia: "Priemyselné Oplotenia",
        wiatyOgrodowe: "Záhradné Prístrešky",
        altany: "Prístrešky na Odpad",
        bramySegmentowe: "Sekčné Brány"
      }
    },
    cta: {
      title: "Pripravení na",
      titleHighlight: "zmenu?",
      description: "Navrhnite si vlastný priestor v našom 3D konfigurátore alebo kontaktujte našich špecialistov pre bezplatnú ponuku.",
      configBtn: "Nakonfigurovať v 3D",
      contactBtn: "Kontaktujte nás"
    }
  },

  cs: {
    hero: {
      badge: "LÍDR VÝROBY V POLSKU",
      titlePrefix: "Výrobce garáží, garážových vrat, altánů a přístřešků",
      titleBrand: "GMS System",
      description: "GMS System je společnost tvořená s vášní a nasazením, s dlouholetými zkušenostmi na trhu. Jako výrobce plechových garáží, vrat a přístřešků nabízíme funkční a estetická řešení.",
      configureBtn: "NAKONFIGURUJTE SI",
      realizationsBtn: "ZOBRAZIT REALIZACE",
      categories: {
        garaze: "ocelové garáže",
        bramyGarazowe: "garážová vrata",
        altany: "přístřešky na odpad",
        wiaty: "ocelové přístřešky",
        wygrodzenia: "průmyslová oplocení",
        oslony: "kryty popelnic",
        scianki: "dělicí stěny",
        zielonyDach: "altány se zelenou střechou",
        drzwiPiwniczne: "sklepní dveře",
        bramySegmentowe: "sekční vrata",
        garazeSuperstrong: "garáže superstrong"
      },
      callouts: {
        garaze: "OCELOVÉ GARÁŽE",
        bramyGarazowe: "GARÁŽOVÁ VRATA",
        altany: "PŘÍSTREŠKY NA ODPAD",
        wiaty: "OCELOVÉ PŘÍSTREŠKY",
        wygrodzenia: "PRŮMYSLOVÁ OPLOCENÍ",
        oslony: "KRYTY POPELNIC",
        scianki: "DĚLICÍ STĚNY",
        zielonyDach: "GARÁŽ SE ZELENOU STŘECHOU",
        drzwiPiwniczne: "SKLEPNÍ DVEŘE",
        bramySegmentowe: "SEKČNÍ VRATA",
        garazeSuperstrong: "GARÁŽE SUPERSTRONG"
      }
    },
    about: {
      badge: "Prémiová kvalita",
      title: "Tvořeno s vášní.",
      titleHighlight: "Osvědčeno v praxi.",
      description: "Jako výrobce ocelových garáží, vrat a oplocení nabízíme funkční řešení nejvyšší kvality.",
      facts: [
        "Více než 30 let zkušeností",
        "Tisíce dokončených projektů",
        "Dodávky po celé Evropě",
        "Řešení pro rodinné domy i sídliště"
      ]
    },
    categories: {
      badge: "Kategorie Produktů",
      title: "Naše výroba.",
      subtitle: "Vyberte si vhodné řešení.",
      prevCategory: "Předchozí kategorie",
      nextCategory: "Další kategorie",
      items: {
        garaze: {
          title: "Ocelové Garáže",
          description: "Odolné a moderní garáže pro jakýkoliv pozemek. Možnost individuálního přizpůsobení na míru."
        },
        bramy: {
          title: "Garážová Vrata",
          description: "Bezpečná výklopná i dvoukřídlá vrata, přesně přizpůsobená vaší garáži."
        },
        altany: {
          title: "Přístřešky na Odpad",
          description: "Estetické a funkční přístřešky pro čisté a diskrétní uložení kontejnerů."
        },
        wiaty: {
          title: "Ocelové Přístřešky",
          description: "Pevná zastřešení spolehlivě chránící před nepříznivými vlivy počasí."
        },
        wygrodzenia: {
          title: "Průmyslová Oplocení",
          description: "Robustní oplocení a přepážky ideální pro sklady a průmyslové objekty."
        },
        oslony: {
          title: "Kryty Popelnic",
          description: "Moderní boxy usnadňující třídění odpadu a chránící čistý vzhled okolí."
        },
        scianki: {
          title: "Dělicí Stěny",
          description: "Praktická řešení pro rozdělení sklepních kójí a skladových prostor."
        }
      }
    },
    whereToBuy: {
      badge: "Distribuční síť",
      title: "Kde koupit?",
      subtitle: "Kontaktujte našeho distributora.",
      modalTitle: "Distributor",
      modalSubtitle: "Spojte se se zástupcem pro váš region",
      selectedCountry: "Vybraná země",
      nameLabel: "Jméno (volitelné)",
      namePlaceholder: "Vaše jméno",
      emailLabel: "E-mail (vyžadováno)",
      emailPlaceholder: "Váš e-mail",
      interestLabel: "O jaké produkty máte zájem?",
      submitBtn: "Odeslat poptávku",
      submitting: "Odesílání...",
      note: "Zanechte nám kontakt a my jej předáme partnerovi, který se vám brzy ozve.",
      toastDeselect: 'Zrušte zaškrtnutí "Obecné informace", abyste mohli vybrat kategorie.',
      successTitle: "Úspěšně odesláno!",
      successGreeting: "Děkujeme",
      successNotice: "Předali jsme vaši poptávku distributorovi v zemi:",
      closeBtn: "Zavřít",
      interests: {
        general: "Obecné informace o produktech",
        garaze: "Ocelové Garáže",
        bramy: "Garážová Vrata",
        altany: "Přístřešky na Odpad",
        wiaty: "Ocelové Přístřešky",
        wygrodzenia: "Průmyslová Oplocení",
        oslony: "Kryty Popelnic",
        scianki: "Dělicí Stěny"
      }
    },
    configuratorPromo: {
      badge: "3D Konfigurátor",
      title: "Váš projekt.",
      subtitle: "V každém rozměru.",
      description: "Postavte si ideální prostor. Měňte rozměry, barvy a výbavu v reálném čase pomocí našeho 3D nástroje.",
      button: "Spustit konfigurátor"
    },
    storePromo: {
      badge: "Online Obchod",
      title: "Pohodlný nákup.",
      subtitle: "Přímo od výrobce.",
      description: "Objednávejte přístřešky, pohony vrat a montážní doplňky přímo od výrobce bez prostředníků a se zárukou kvality.",
      boxTitle: "Kompletní řešení na jednom místě",
      benefits: [
        "Ceny přímo od výrobce",
        "Široká nabídka příslušenství",
        "Rychlé zpracování objednávek",
        "Bezpečné online platby"
      ],
      button: "Přejít do obchodu"
    },
    b2b: {
      badge: "B2B Partneři",
      title: "Byznys zóna.",
      subtitle: "Materiály pro profesionály.",
      description: "Spolupracujeme s developery, architekty i prodejci. Nabízíme kompletní technickou dokumentaci a poradenství.",
      distributor: {
        title: "Staňte se distributorem",
        description: "Připojte se k naší síti a prodávejte výrobky GMS System s plnou marketingovou podporou.",
        linkText: "Zjistit více"
      },
      architect: {
        title: "Zóna pro architekty",
        description: "Výkresy DWG, 3D modely, technické listy a certifikace potřebné k projektování.",
        linkText: "Stáhnout podklady"
      },
      catalogs: {
        title: "Katalogy a ceníky",
        description: "Aktuální katalogy a velkoobchodní ceníky pro naše obchodní partnery.",
        linkText: "Zobrazit katalogy"
      },
      certificate: "Certifikovaná kvalita produktů"
    },
    blog: {
      badge: "Znalostní báze",
      title: "Nejnovější články.",
      subtitle: "Inspirace a odborné rady.",
      buttonAll: "Všechny články",
      readArticle: "Číst článek",
      posts: [
        {
          title: "Jak správně připravit podklad pro plechovou garáž?",
          excerpt: "Kvalitní betonová deska je klíčem k dlouhé životnosti celé stavby. Přečtěte si náš návod.",
          date: "10. zář. 2026",
          category: "Návod"
        },
        {
          title: "Moderní přístřešky na odpad na sídlištích – trendy 2026",
          excerpt: "Estetika a funkčnost se prolínají. Představujeme nejnovější realizované projekty.",
          date: "28. srp. 2026",
          category: "Realizace"
        },
        {
          title: "Výběr pohonu pro výklopná vrata: Na co se zaměřit?",
          excerpt: "Automatizace zvyšuje komfort. Jak vybrat správný motor podle rozměrů a hmotnosti vrat.",
          date: "15. srp. 2026",
          category: "Znalosti"
        }
      ]
    },
    gallery: {
      title: "Naše Realizace.",
      subtitle: "Inspirujte se projekty našich zákazníků po celé Evropě.",
      viewAll: "Zobrazit celou galerii",
      learnMore: "ZJISTIT VÍCE",
      scrollLeft: "Posunout doleva",
      scrollRight: "Posunout doprava",
      items: {
        garaze: "Ocelové Garáže",
        wiatyRowerowe: "Cyklistické Přístřešky",
        wygrodzenia: "Průmyslová Oplocení",
        wiatyOgrodowe: "Zahradní Přístřešky",
        altany: "Přístřešky na Odpad",
        bramySegmentowe: "Sekční Vrata"
      }
    },
    cta: {
      title: "Připraveni na",
      titleHighlight: "změnu?",
      description: "Navrhněte si ideální prostor pomocí našeho 3D konfigurátoru nebo kontaktujte naše poradce pro bezplatnou kalkulaci.",
      configBtn: "Konfigurovat v 3D",
      contactBtn: "Kontaktujte nás"
    }
  },

  hu: {
    hero: {
      badge: "GYÁRTÁSI PIACVEZETŐ LENGYELORSZÁGBAN",
      titlePrefix: "Garázsok, garázskapuk, pavilonok és előtetők gyártója",
      titleBrand: "GMS System",
      description: "A GMS System elhivatottsággal és szakértelemmel, sokéves piaci tapasztalattal rendelkező gyártó. Esztétikus és prémium minőségű megoldásokat kínálunk ingatlanok és lakóparkok számára.",
      configureBtn: "EGYÉNI KONFIGURÁCIÓ",
      realizationsBtn: "MEGVALÓSÍTÁSOK",
      categories: {
        garaze: "acélgarázsok",
        bramyGarazowe: "garázskapuk",
        altany: "hulladéktárolók",
        wiaty: "acél előtetők",
        wygrodzenia: "ipari kerítések",
        oslony: "kukatároló burkolatok",
        scianki: "válaszfalak",
        zielonyDach: "zöldtetős pavilonok",
        drzwiPiwniczne: "pinceajtók",
        bramySegmentowe: "szekcionált kapuk",
        garazeSuperstrong: "superstrong garázsok"
      },
      callouts: {
        garaze: "ACÉLGARÁZSOK",
        bramyGarazowe: "GARÁZSKAPUK",
        altany: "HULLADÉKTÁROLÓK",
        wiaty: "ACÉL ELŐTETŐK",
        wygrodzenia: "IPARI KERÍTÉSEK",
        oslony: "KUKATÁROLÓ BURKOLATOK",
        scianki: "VÁLASZFALAK",
        zielonyDach: "ZÖLDTETŐS GARÁZS",
        drzwiPiwniczne: "PINCEAJTÓK",
        bramySegmentowe: "SZEKCIONÁLT KAPUK",
        garazeSuperstrong: "SUPERSTRONG GARÁZSOK"
      }
    },
    about: {
      badge: "Prémium minőség",
      title: "Szenvedéllyel alkotva.",
      titleHighlight: "A gyakorlatban bizonyított.",
      description: "Acélgarázsok, kapuk és hulladéktárolók gyártójaként biztonságos és funkcionális megoldásokat biztosítunk.",
      facts: [
        "Több mint 30 év tapasztalat",
        "Több ezer megvalósított projekt",
        "Szállítás Európa-szerte",
        "Megoldások otthonok és lakóparkok számára"
      ]
    },
    categories: {
      badge: "Termékkategóriák",
      title: "Termékeink.",
      subtitle: "Válassza ki a tökéletes megoldást.",
      prevCategory: "Előző kategória",
      nextCategory: "Következő kategória",
      items: {
        garaze: {
          title: "Acélgarázsok",
          description: "Tartós és modern garázsok minden ingatlanhoz. Teljesen egyedi méretre szabható kivitel."
        },
        bramy: {
          title: "Garázskapuk",
          description: "Biztonságos billenő és kétszárnyú kapuk, pontosan az Ön garázsára méretezve."
        },
        altany: {
          title: "Hulladéktárolók",
          description: "Esztétikus és funkcionális tárolók a hulladékgyűjtő edények kulturált elrejtésére."
        },
        wiaty: {
          title: "Acél Előtetők",
          description: "Masszív gépkocsibeállók és előtetők az időjárás elleni védelemhez."
        },
        wygrodzenia: {
          title: "Ipari Kerítések",
          description: "Megbízható térelválasztó rendszerek raktárak és ipari létesítmények számára."
        },
        oslony: {
          title: "Kukatároló Burkolatok",
          description: "Modern burkolatok a környezet rendezett és tiszta megjelenéséért."
        },
        scianki: {
          title: "Válaszfalak",
          description: "Praktikus moduláris falak pincehelyiségek és raktárrekeszek leválasztásához."
        }
      }
    },
    whereToBuy: {
      badge: "Értékesítési hálózat",
      title: "Hol vásárolhat?",
      subtitle: "Lépjen kapcsolatba forgalmazónkkal.",
      modalTitle: "Forgalmazó",
      modalSubtitle: "Vegye fel a kapcsolatot a helyi képviselettel",
      selectedCountry: "Kiválasztott ország",
      nameLabel: "Név (opcionális)",
      namePlaceholder: "Az Ön neve",
      emailLabel: "E-mail cím (kötelező)",
      emailPlaceholder: "Az Ön e-mail címe",
      interestLabel: "Mely termékek érdeklik?",
      submitBtn: "Ajánlatkérés küldése",
      submitting: "Küldés folyamatban...",
      note: "Hagyja meg elérhetőségeit, és továbbítjuk partnerünknek, aki hamarosan felveszi Önnel a kapcsolatot.",
      toastDeselect: 'Kérjük, törölje az "Általános információk" kijelölését a kategóriák választásához.',
      successTitle: "Sikeresen elküldve!",
      successGreeting: "Köszönjük",
      successNotice: "Továbbítottuk megkeresését a forgalmazóhoz az alábbi országban:",
      closeBtn: "Bezárás",
      interests: {
        general: "Általános termékinformációk",
        garaze: "Acélgarázsok",
        bramy: "Garázskapuk",
        altany: "Hulladéktárolók",
        wiaty: "Acél Előtetők",
        wygrodzenia: "Ipari Kerítések",
        oslony: "Kukatároló Burkolatok",
        scianki: "Válaszfalak"
      }
    },
    configuratorPromo: {
      badge: "3D Konfigurátor",
      title: "Az Ön projektje.",
      subtitle: "Minden dimenzióban.",
      description: "Tervezze meg álmai építményét. Módosítsa a méreteket, színeket és opciókat valós időben 3D eszközünkkel.",
      button: "Konfigurátor megnyitása"
    },
    storePromo: {
      badge: "Online Webáruház",
      title: "Kényelmes vásárlás.",
      subtitle: "Közvetlenül a gyártótól.",
      description: "Rendeljen előtetőket, kapumozgató motorokat és kiegészítőket közvetlenül a forrástól, teljes garanciával.",
      boxTitle: "Minden megoldás egy helyen",
      benefits: [
        "Közvetlen gyártói árak",
        "Széles tartozékválaszték",
        "Gyors rendelésteljesítés",
        "Biztonságos online fizetés"
      ],
      button: "Ugrás a webáruházba"
    },
    b2b: {
      badge: "B2B Partnerek",
      title: "Üzleti Zóna.",
      subtitle: "Anyagok szakemberek számára.",
      description: "Együttműködünk beruházókkal, építészekkel és kereskedőkkel. Teljes körű CAD dokumentációt biztosítunk.",
      distributor: {
        title: "Legyen a forgalmazónk",
        description: "Csatlakozzon nemzetközi hálózatunkhoz és értékesítse a GMS System termékeket marketingtámogatással.",
        linkText: "Tudjon meg többet"
      },
      architect: {
        title: "Építész Zóna",
        description: "DWG tervek, 3D modellek, műszaki specifikációk és engedélyek a tervezési folyamatokhoz.",
        linkText: "Anyagok letöltése"
      },
      catalogs: {
        title: "Katalógusok és árlisták",
        description: "Aktuális termékkatalógusok és partneri árak ellenőrzött üzleti ügyfeleknek.",
        linkText: "Katalógusok megtekintése"
      },
      certificate: "Tanúsított termékminőség"
    },
    blog: {
      badge: "Tudástár",
      title: "Legfrissebb bejegyzések.",
      subtitle: "Inspiráció és szakmai tanácsok.",
      buttonAll: "Összes cikk",
      readArticle: "Cikk elolvasása",
      posts: [
        {
          title: "Hogyan készítsük elő az alapozást egy lemezgarázshoz?",
          excerpt: "A stabil betonalap a hosszú élettartam garanciája. Ismerje meg szakértői útmutatónkat.",
          date: "2026. szept. 10.",
          category: "Útmutató"
        },
        {
          title: "Modern hulladéktárolók lakóparkok számára – 2026-os trendek",
          excerpt: "Esztétika és higiénia kéz a kézben. Bemutatjuk legújabb európai megvalósításainkat.",
          date: "2026. aug. 28.",
          category: "Projektek"
        },
        {
          title: "Billenőkapu motor kiválasztása: Mire érdemes figyelni?",
          excerpt: "A kapumozgató kényelmesebbé teszi a mindennapokat. Hogyan válasszunk megfelelő motorteljesítményt.",
          date: "2026. aug. 15.",
          category: "Tudástár"
        }
      ]
    },
    gallery: {
      title: "Referenciáink.",
      subtitle: "Merítsen ihletet ügyfeleink Európa-szerte megvalósított projektjeiből.",
      viewAll: "Teljes galéria megtekintése",
      learnMore: "TUDJON MEG TÖBBET",
      scrollLeft: "Görgetés balra",
      scrollRight: "Görgetés jobbra",
      items: {
        garaze: "Acélgarázsok",
        wiatyRowerowe: "Kerékpártárolók",
        wygrodzenia: "Ipari Kerítések",
        wiatyOgrodowe: "Kerti Előtetők",
        altany: "Hulladéktárolók",
        bramySegmentowe: "Szekcionált Kapuk"
      }
    },
    cta: {
      title: "Készen áll a",
      titleHighlight: "változásra?",
      description: "Tervezze meg saját acélszerkezetét 3D konfigurátorunkban, vagy kérjen ingyenes szakértői ajánlatot.",
      configBtn: "Tervezés 3D-ben",
      contactBtn: "Kapcsolatfelvétel"
    }
  },

  da: {
    hero: {
      badge: "FØRENDE PRODUCENT I POLEN",
      titlePrefix: "Producent af garager, garageporte, pavilloner og carporte",
      titleBrand: "GMS System",
      description: "GMS System skaber innovative og funktionelle løsninger i stål med mange års erfaring. Vi leverer højeste kvalitet til private og erhverv.",
      configureBtn: "KONFIGURER EFTER BEHOV",
      realizationsBtn: "SE REALISERINGER",
      categories: {
        garaze: "stålgarager",
        bramyGarazowe: "garageporte",
        altany: "affaldsskure",
        wiaty: "stålcarporte",
        wygrodzenia: "industrihegn",
        oslony: "affaldsskjul",
        scianki: "skillevægge",
        zielonyDach: "grønne tagpavilloner",
        drzwiPiwniczne: "kælderdøre",
        bramySegmentowe: "ledhejseporte",
        garazeSuperstrong: "superstrong garager"
      },
      callouts: {
        garaze: "STÅLGARAGER",
        bramyGarazowe: "GARAGEPORTE",
        altany: "AFFALDSSKURE",
        wiaty: "STÅLCARPORTE",
        wygrodzenia: "INDUSTRIHEGN",
        oslony: "AFFALDSSKJUL",
        scianki: "SKILLEVÆGGE",
        zielonyDach: "GARAGE MED GRØNT TAG",
        drzwiPiwniczne: "KÆLDERDØRE",
        bramySegmentowe: "LEDHEJSEPORTE",
        garazeSuperstrong: "SUPERSTRONG GARAGER"
      }
    },
    about: {
      badge: "Førsteklasses kvalitet",
      title: "Skabt med passion.",
      titleHighlight: "Afprøvet i praksis.",
      description: "Som producent af stålgarager og porte tilbyder vi funktionelle løsninger af højeste standard.",
      facts: [
        "Over 30 års erfaring",
        "Tusindvis af gennemførte projekter",
        "Levering i hele Europa",
        "Løsninger til boliger og boligforeninger"
      ]
    },
    categories: {
      badge: "Produktkategorier",
      title: "Vores produktion.",
      subtitle: "Vælg den rigtige løsning.",
      prevCategory: "Forrige kategori",
      nextCategory: "Næste kategori",
      items: {
        garaze: {
          title: "Stålgarager",
          description: "Holdbare og moderne stålgarager til enhver ejendom. Kan tilpasses fuldstændigt efter specialmål."
        },
        bramy: {
          title: "Garageporte",
          description: "Sikre vippeporte og sidehængte porte, perfekt tilpasset din garage."
        },
        altany: {
          title: "Affaldsskure",
          description: "Funktionelle og æstetiske affaldsskure, der diskret afskærmer affaldscontainere."
        },
        wiaty: {
          title: "Stålcarporte",
          description: "Solide carporte og overdækninger til beskyttelse mod vind og vejr."
        },
        wygrodzenia: {
          title: "Industrihegn",
          description: "Pålidelige skillevægge og hegnssystemer til lager- og industribygninger."
        },
        oslony: {
          title: "Affaldsskjul",
          description: "Moderne inddækninger til containere, der skaber orden og flot udseende."
        },
        scianki: {
          title: "Skillevægge",
          description: "Praktiske modulære skillevægge til opdeling af kælderrum og lagerarealer."
        }
      }
    },
    whereToBuy: {
      badge: "Distributionsnetværk",
      title: "Hvor kan du købe?",
      subtitle: "Kontakt vores forhandler.",
      modalTitle: "Forhandler",
      modalSubtitle: "Kontakt din regionale repræsentant",
      selectedCountry: "Valgt land",
      nameLabel: "Navn (valgfrit)",
      namePlaceholder: "Dit navn",
      emailLabel: "E-mail (påkrævet)",
      emailPlaceholder: "Din e-mailadresse",
      interestLabel: "Hvilke produkter interesserer dig?",
      submitBtn: "Send forespørgsel",
      submitting: "Sender...",
      note: "Efterlad dine kontaktoplysninger, og vi videresender dem til vores lokale partner, som kontakter dig.",
      toastDeselect: 'Fravælg "Generelle produktoplysninger" for at vælge individuelle kategorier.',
      successTitle: "Sendt med succes!",
      successGreeting: "Tak",
      successNotice: "Vi har videresendt din henvendelse til forhandleren i:",
      closeBtn: "Luk",
      interests: {
        general: "Generelle produktoplysninger",
        garaze: "Stålgarager",
        bramy: "Garageporte",
        altany: "Affaldsskure",
        wiaty: "Stålcarporte",
        wygrodzenia: "Industrihegn",
        oslony: "Affaldsskjul",
        scianki: "Skillevægge"
      }
    },
    configuratorPromo: {
      badge: "3D-Konfigurator",
      title: "Dit projekt.",
      subtitle: "I alle dimensioner.",
      description: "Byg dit ideelle uderum. Juster dimensioner, farver og tilvalg i realtid med vores 3D-værktøj.",
      button: "Gå til konfiguratoren"
    },
    storePromo: {
      badge: "Online Webshop",
      title: "Nem bestilling.",
      subtitle: "Direkte fra fabrikken.",
      description: "Bestil carporte, portautomatik og tilbehør direkte fra producenten uden mellemmænd.",
      boxTitle: "Komplette løsninger ét sted",
      benefits: [
        "Priser direkte fra producenten",
        "Bredt udvalg af tilbehør",
        "Hurtig ordrebehandling",
        "Sikker onlinebetaling"
      ],
      button: "Besøg webshoppen"
    },
    b2b: {
      badge: "B2B-Partnere",
      title: "Erhvervszone.",
      subtitle: "Materialer til professionelle.",
      description: "Vi samarbejder med bygherrer, arkitekter og forhandlere. Fuld teknisk dokumentation og professionel rådgivning.",
      distributor: {
        title: "Bliv forhandler",
        description: "Bliv en del af vores europæiske distributionsnetværk med stærk markedsføringsstøtte.",
        linkText: "Læs mere"
      },
      architect: {
        title: "Arkitektzonen",
        description: "DWG-tegninger, 3D-modeller, tekniske specifikationer og certificeringer til projektering.",
        linkText: "Download filer"
      },
      catalogs: {
        title: "Kataloger og prislister",
        description: "Opdaterede produktkataloger og forhandlerpriser for erhvervskunder.",
        linkText: "Se kataloger"
      },
      certificate: "Certificeret produktkvalitet"
    },
    blog: {
      badge: "Vidensbase",
      title: "Seneste artikler.",
      subtitle: "Inspiration og faglig viden.",
      buttonAll: "Alle artikler",
      readArticle: "Læs artikel",
      posts: [
        {
          title: "Hvordan forbereder du fundamentet til en stålgarage korrekt?",
          excerpt: "Et plant og solidt betonfundament sikrer garagens lange levetid. Læs vores guide.",
          date: "10. sep. 2026",
          category: "Guide"
        },
        {
          title: "Moderne affaldsskure i boligforeninger – trends for 2026",
          excerpt: "Æstetik og funktionalitet i flot forening. Se vores nyeste europæiske referencer.",
          date: "28. aug. 2026",
          category: "Referencer"
        },
        {
          title: "Valg af automatik til vippeporte: Hvad bør du overveje?",
          excerpt: "Portautomatik giver høj komfort. Sådan vælger du den rette trækkraft til porten.",
          date: "15. aug. 2026",
          category: "Viden"
        }
      ]
    },
    gallery: {
      title: "Vores Projekter.",
      subtitle: "Få inspiration fra vellykkede projekter leveret til kunder i hele Europa.",
      viewAll: "Se hele galleriet",
      learnMore: "LÆS MERE",
      scrollLeft: "Rul til venstre",
      scrollRight: "Rul til højre",
      items: {
        garaze: "Stålgarager",
        wiatyRowerowe: "Cykeloverdækninger",
        wygrodzenia: "Industrihegn",
        wiatyOgrodowe: "Haveoverdækninger",
        altany: "Affaldsskure",
        bramySegmentowe: "Ledhejseporte"
      }
    },
    cta: {
      title: "Klar til en",
      titleHighlight: "forandring?",
      description: "Design din konstruktion i 3D-konfiguratoren eller kontakt vores rådgivere for et uforpligtende tilbud.",
      configBtn: "Konfigurer i 3D",
      contactBtn: "Kontakt os"
    }
  },

  it: {
    hero: {
      badge: "LEADER DI PRODUZIONE IN POLONIA",
      titlePrefix: "Produttore di garage, portoni, gazebo e tettoie",
      titleBrand: "GMS System",
      description: "GMS System è un'azienda guidata dalla passione e dall'esperienza. Offriamo soluzioni funzionali ed estetiche in acciaio per case e condomini.",
      configureBtn: "CONFIGURA SU MISURA",
      realizationsBtn: "VEDI REALIZZAZIONI",
      categories: {
        garaze: "garage in acciaio",
        bramyGarazowe: "portoni da garage",
        altany: "isole ecologiche",
        wiaty: "tettoie in acciaio",
        wygrodzenia: "recinzioni industriali",
        oslony: "coperture per cassonetti",
        scianki: "pareti divisorie",
        zielonyDach: "gazebo con tetto verde",
        drzwiPiwniczne: "porte per cantine",
        bramySegmentowe: "portoni sezionali",
        garazeSuperstrong: "garage superstrong"
      },
      callouts: {
        garaze: "GARAGE IN ACCIAIO",
        bramyGarazowe: "PORTONI DA GARAGE",
        altany: "ISOLE ECOLOGICHE",
        wiaty: "TETTOIE IN ACCIAIO",
        wygrodzenia: "RECINZIONI INDUSTRIALI",
        oslony: "COPERTURE CASSONETTI",
        scianki: "PARETI DIVISORIE",
        zielonyDach: "GARAGE CON TETTO VERDE",
        drzwiPiwniczne: "PORTE PER CANTINE",
        bramySegmentowe: "PORTONI SEZIONALI",
        garazeSuperstrong: "GARAGE SUPERSTRONG"
      }
    },
    about: {
      badge: "Qualità di classe premium",
      title: "Creato con passione.",
      titleHighlight: "Testato sul campo.",
      description: "Come produttore di garage e portoni in acciaio, garantiamo massima sicurezza e funzionalità.",
      facts: [
        "Oltre 30 anni di esperienza",
        "Migliaia di progetti completati",
        "Consegne in tutta Europa",
        "Soluzioni per residenze e condomini"
      ]
    },
    categories: {
      badge: "Categorie di Prodotti",
      title: "La nostra produzione.",
      subtitle: "Scegli la soluzione ideale.",
      prevCategory: "Categoria precedente",
      nextCategory: "Categoria successiva",
      items: {
        garaze: {
          title: "Garage in Acciaio",
          description: "Garage in lamiera moderni e resistenti per qualsiasi proprietà. Completamente personalizzabili."
        },
        bramy: {
          title: "Portoni da Garage",
          description: "Portoni basculanti e a due battenti sicuri, realizzati su misura per il tuo box."
        },
        altany: {
          title: "Isole Ecologiche",
          description: "Coperture estetiche e funzionali per nascondere con discrezione i cassonetti dei rifiuti."
        },
        wiaty: {
          title: "Tettoie in Acciaio",
          description: "Robuste pensiline e tettoie per proteggere veicoli e attrezzature dalle intemperie."
        },
        wygrodzenia: {
          title: "Recinzioni Industriali",
          description: "Sistemi di delimitazione modulari perfetti per magazzini e stabilimenti produttivi."
        },
        oslony: {
          title: "Coperture Cassonetti",
          description: "Box di copertura moderni per migliorare il decoro urbano e l'igiene."
        },
        scianki: {
          title: "Pareti Divisorie",
          description: "Pareti modulari pratiche per suddividere box, cantine e magazzini."
        }
      }
    },
    whereToBuy: {
      badge: "Rete di distribuzione",
      title: "Dove acquistare?",
      subtitle: "Contatta il nostro distributore di zona.",
      modalTitle: "Distributore",
      modalSubtitle: "Contatta il referente per la tua regione",
      selectedCountry: "Paese selezionato",
      nameLabel: "Nome (opzionale)",
      namePlaceholder: "Il tuo nome",
      emailLabel: "E-mail (obbligatorio)",
      emailPlaceholder: "Il tuo indirizzo e-mail",
      interestLabel: "Cosa ti interessa?",
      submitBtn: "Invia richiesta",
      submitting: "Invio in corso...",
      note: "Lascia i tuoi recapiti: li inoltreremo al partner commerciale che ti ricontatterà al più presto.",
      toastDeselect: 'Deseleziona "Informazioni generali" per scegliere categorie specifiche.',
      successTitle: "Inviato con successo!",
      successGreeting: "Grazie",
      successNotice: "Abbiamo inoltrato la tua richiesta al distributore in:",
      closeBtn: "Chiudi",
      interests: {
        general: "Informazioni generali sui prodotti",
        garaze: "Garage in Acciaio",
        bramy: "Portoni da Garage",
        altany: "Isole Ecologiche",
        wiaty: "Tettoie in Acciaio",
        wygrodzenia: "Recinzioni Industriali",
        oslony: "Coperture Cassonetti",
        scianki: "Pareti Divisorie"
      }
    },
    configuratorPromo: {
      badge: "Configuratore 3D",
      title: "Il tuo progetto.",
      subtitle: "In ogni dimensione.",
      description: "Disegna il tuo spazio ideale. Modifica dimensioni, colori e accessori in tempo reale con lo strumento 3D.",
      button: "Apri il configuratore"
    },
    storePromo: {
      badge: "Negozio Online",
      title: "Acquisti comodi.",
      subtitle: "Direttamente dal produttore.",
      description: "Ordina pensiline, automazioni per cancelli e finiture direttamente dalla fabbrica, con garanzia totale.",
      boxTitle: "Soluzioni pronte in un unico posto",
      benefits: [
        "Prezzi diretti di fabbrica",
        "Vasta gamma di accessori",
        "Elaborazione rapida degli ordini",
        "Pagamenti online protetti e sicuri"
      ],
      button: "Vai allo shop"
    },
    b2b: {
      badge: "Partner B2B",
      title: "Area Business.",
      subtitle: "Materiali per professionisti.",
      description: "Collaboriamo con imprese edili, architetti e rivenditori. Forniamo documentazione tecnica completa e supporto.",
      distributor: {
        title: "Diventa distributore",
        description: "Entra nella nostra rete europea e distribuisci i prodotti GMS System con il nostro supporto marketing.",
        linkText: "Scopri di più"
      },
      architect: {
        title: "Spazio Architetti",
        description: "File DWG, modelli 3D, certificati e specifiche tecniche per la progettazione.",
        linkText: "Scarica materiali"
      },
      catalogs: {
        title: "Cataloghi e listini",
        description: "Cataloghi aggiornati e listini prezzi all'ingrosso dedicati ai partner commerciali.",
        linkText: "Sfoglia cataloghi"
      },
      certificate: "Qualità certificata dei prodotti"
    },
    blog: {
      badge: "Centro risorse",
      title: "Ultimi articoli.",
      subtitle: "Ispirazioni e competenze tecniche.",
      buttonAll: "Tutti gli articoli",
      readArticle: "Leggi articolo",
      posts: [
        {
          title: "Come preparare correttamente la base per un garage in metallo?",
          excerpt: "Una platea di cemento ben eseguita è fondamentale per la tenuta nel tempo. Leggi la nostra guida.",
          date: "10 set 2026",
          category: "Guida"
        },
        {
          title: "Isole ecologiche moderne per condomini – trend 2026",
          excerpt: "Eleganza e pulizia per gli spazi comuni. Scopri le nostre ultime installazioni in Europa.",
          date: "28 ago 2026",
          category: "Progetti"
        },
        {
          title: "Scegliere il motore per portone basculante: cosa considerare?",
          excerpt: "L'automazione semplifica la vita quotidiana. Come calcolare la potenza in base al peso del portone.",
          date: "15 ago 2026",
          category: "Tecnica"
        }
      ]
    },
    gallery: {
      title: "Le Nostre Realizzazioni.",
      subtitle: "Lasciati ispirare dalle strutture installate per i nostri clienti in tutta Europa.",
      viewAll: "Vedi tutta la galleria",
      learnMore: "SCOPRI DI PIÙ",
      scrollLeft: "Scorri a sinistra",
      scrollRight: "Scorri a destra",
      items: {
        garaze: "Garage in Acciaio",
        wiatyRowerowe: "Tettoie per Biciclette",
        wygrodzenia: "Recinzioni Industriali",
        wiatyOgrodowe: "Tettoie da Giardino",
        altany: "Isole Ecologiche",
        bramySegmentowe: "Portoni Sezionali"
      }
    },
    cta: {
      title: "Pronto per il",
      titleHighlight: "cambiamento?",
      description: "Configura la tua struttura su misura in 3D oppure contatta i nostri consulenti per un preventivo gratuito.",
      configBtn: "Configura in 3D",
      contactBtn: "Contattaci"
    }
  },

  nl: {
    hero: {
      badge: "PRODUCTIELEIDER IN POLEN",
      titlePrefix: "Fabrikant van garages, garagedeuren, paviljoens en carports",
      titleBrand: "GMS System",
      description: "GMS System is met passie opgebouwd met jarenlange marktervaring. Als fabrikant van stalen garages, poorten en containerschuurtjes leveren we premium oplossingen.",
      configureBtn: "STEL ZELF SAMEN",
      realizationsBtn: "BEKIJK PROJECTEN",
      categories: {
        garaze: "stalen garages",
        bramyGarazowe: "garagedeuren",
        altany: "containerbergingen",
        wiaty: "stalen carports",
        wygrodzenia: "industriële omheiningen",
        oslony: "containerombouwen",
        scianki: "scheidingswanden",
        zielonyDach: "bergingen met groendak",
        drzwiPiwniczne: "kelderdeuren",
        bramySegmentowe: "sectionaaldeuren",
        garazeSuperstrong: "superstrong garages"
      },
      callouts: {
        garaze: "STALEN GARAGES",
        bramyGarazowe: "GARAGEDEUREN",
        altany: "CONTAINERBERGINGEN",
        wiaty: "STALEN CARPORTS",
        wygrodzenia: "INDUSTRIËLE OMHEININGEN",
        oslony: "CONTAINEROMBOUWEN",
        scianki: "SCHEIDINGSWANDEN",
        zielonyDach: "GARAGE MET GROENDAK",
        drzwiPiwniczne: "KELDERDEUREN",
        bramySegmentowe: "SECTIONAALDEUREN",
        garazeSuperstrong: "SUPERSTRONG GARAGES"
      }
    },
    about: {
      badge: "Premium kwaliteit",
      title: "Gemaakt met passie.",
      titleHighlight: "Bewezen in de praktijk.",
      description: "Als fabrikant van stalen garages en poorten bieden we functionele en veilige oplossingen.",
      facts: [
        "Meer dan 30 jaar ervaring",
        "Duizenden gerealiseerde projecten",
        "Levering door heel Europa",
        "Oplossingen voor particulieren en bedrijven"
      ]
    },
    categories: {
      badge: "Productcategorieën",
      title: "Onze productie.",
      subtitle: "Kies de juiste oplossing.",
      prevCategory: "Vorige categorie",
      nextCategory: "Volgende categorie",
      items: {
        garaze: {
          title: "Stalen Garages",
          description: "Duurzame en moderne garages voor elk perceel. Volledig op maat samen te stellen."
        },
        bramy: {
          title: "Garagedeuren",
          description: "Veilige kanteldeuren en openslaande poorten, perfect passend bij uw garage."
        },
        altany: {
          title: "Containerbergingen",
          description: "Functionele en stijlvolle bergingen om afvalcontainers discreet aan het zicht te onttrekken."
        },
        wiaty: {
          title: "Stalen Carports",
          description: "Solide overkappingen voor optimale bescherming tegen weersinvloeden."
        },
        wygrodzenia: {
          title: "Industriële Omheiningen",
          description: "Betrouwbare hekwerken en afscheidingen voor magazijnen en bedrijfsterreinen."
        },
        oslony: {
          title: "Containerombouwen",
          description: "Moderne ombouwen voor een opgeruimd en verzorgd aanzicht van uw terrein."
        },
        scianki: {
          title: "Scheidingswanden",
          description: "Praktische modulaire wanden voor het indelen van kelders en opslagruimtes."
        }
      }
    },
    whereToBuy: {
      badge: "Distributienetwerk",
      title: "Waar te koop?",
      subtitle: "Neem contact op met onze distributeur.",
      modalTitle: "Distributeur",
      modalSubtitle: "Neem contact op met de vertegenwoordiger in uw regio",
      selectedCountry: "Geselecteerd land",
      nameLabel: "Naam (optioneel)",
      namePlaceholder: "Uw naam",
      emailLabel: "E-mailadres (verplicht)",
      emailPlaceholder: "Uw e-mailadres",
      interestLabel: "Waar bent u in geïnteresseerd?",
      submitBtn: "Contactaanvraag versturen",
      submitting: "Verzenden...",
      note: "Laat uw contactgegevens achter en wij sturen deze door naar onze lokale partner die contact met u opneemt.",
      toastDeselect: 'Deselecteer "Algemene productinformatie" om categorieën te kiezen.',
      successTitle: "Succesvol verzonden!",
      successGreeting: "Hartelijk dank",
      successNotice: "We hebben uw aanvraag doorgegeven aan de distributeur in:",
      closeBtn: "Sluiten",
      interests: {
        general: "Algemene productinformatie",
        garaze: "Stalen Garages",
        bramy: "Garagedeuren",
        altany: "Containerbergingen",
        wiaty: "Stalen Carports",
        wygrodzenia: "Industriële Omheiningen",
        oslony: "Containerombouwen",
        scianki: "Scheidingswanden"
      }
    },
    configuratorPromo: {
      badge: "3D-Configurator",
      title: "Uw project.",
      subtitle: "In elke dimensie.",
      description: "Ontwerp de ideale ruimte. Pas afmetingen, kleuren en opties in realtime aan met onze interactieve 3D-tool.",
      button: "Naar de configurator"
    },
    storePromo: {
      badge: "Online Webshop",
      title: "Eenvoudig bestellen.",
      subtitle: "Rechtstreeks van de fabrikant.",
      description: "Bestel carports, poortautomatisering en accessoires direct bij de bron met volledige fabrieksgarantie.",
      boxTitle: "Complete oplossingen op één plek",
      benefits: [
        "Rechtstreekse fabrieksprijzen",
        "Ruim assortiment accessoires",
        "Snelle orderverwerking",
        "Veilig online afrekenen"
      ],
      button: "Bekijk de webshop"
    },
    b2b: {
      badge: "B2B-Partners",
      title: "Zakelijke Omgeving.",
      subtitle: "Documentatie voor professionals.",
      description: "Wij werken samen met projectontwikkelaars, architecten en wederverkopers. Volledige CAD-ondersteuning en advies.",
      distributor: {
        title: "Word distributeur",
        description: "Sluit u aan bij ons Europese partnernetwerk en verkoop GMS System producten met marketingondersteuning.",
        linkText: "Meer informatie"
      },
      architect: {
        title: "Architectenhoek",
        description: "DWG-bestanden, 3D-modellen, technische fiches en certificeringen voor ontwerpers.",
        linkText: "Bestanden downloaden"
      },
      catalogs: {
        title: "Catalogi & prijslijsten",
        description: "Actuele productcatalogi en zakelijke tarieven voor geregistreerde partners.",
        linkText: "Catalogi bekijken"
      },
      certificate: "Gecertificeerde productkwaliteit"
    },
    blog: {
      badge: "Kenniscentrum",
      title: "Laatste artikelen.",
      subtitle: "Inspiratie en technisch advies.",
      buttonAll: "Alle artikelen",
      readArticle: "Lees artikel",
      posts: [
        {
          title: "Hoe bereidt u de ondergrond voor een stalen garage goed voor?",
          excerpt: "Een vlakke betonplaat is essentieel voor een stabiele en duurzame montage. Lees ons stappenplan.",
          date: "10 sep. 2026",
          category: "Gids"
        },
        {
          title: "Moderne containerbergingen voor wooncomplexen – trends 2026",
          excerpt: "Stijl en netheid in de openbare ruimte. Bekijk recente Europese projecten.",
          date: "28 aug. 2026",
          category: "Projecten"
        },
        {
          title: "Aandrijving voor kanteldeuren kiezen: waar op te letten?",
          excerpt: "Poortautomatisering verhoogt het comfort. Hoe berekent u de juiste trekkracht voor uw poort.",
          date: "15 aug. 2026",
          category: "Kennis"
        }
      ]
    },
    gallery: {
      title: "Onze Projecten.",
      subtitle: "Laat u inspireren door gerealiseerde projecten van klanten in heel Europa.",
      viewAll: "Bekijk volledige galerij",
      learnMore: "MEER INFORMATIE",
      scrollLeft: "Scroll naar links",
      scrollRight: "Scroll naar rechts",
      items: {
        garaze: "Stalen Garages",
        wiatyRowerowe: "Fietsoverkappingen",
        wygrodzenia: "Industriële Omheiningen",
        wiatyOgrodowe: "Tuinoverkappingen",
        altany: "Containerbergingen",
        bramySegmentowe: "Sectionaaldeuren"
      }
    },
    cta: {
      title: "Klaar voor",
      titleHighlight: "vernieuwing?",
      description: "Ontwerp uw stalen constructie in de 3D-configurator of neem contact op met onze adviseurs voor een vrijblijvende offerte.",
      configBtn: "Configureer in 3D",
      contactBtn: "Contact opnemen"
    }
  },

  no: {
    hero: {
      badge: "LEDENDE PRODUSENT I POLEN",
      titlePrefix: "Produsent av garasjer, garasjeporter, lysthus og carporter",
      titleBrand: "GMS System",
      description: "GMS System bygger på kvalitet og dedikasjon med lang erfaring. Vi leverer solide og elegante stålkonstruksjoner for ethvert behov.",
      configureBtn: "KONFIGURER SELV",
      realizationsBtn: "SE PROSJEKTER",
      categories: {
        garaze: "stålgarasjer",
        bramyGarazowe: "garasjeporter",
        altany: "avfallshus",
        wiaty: "stålcarporter",
        wygrodzenia: "industrigjerder",
        oslony: "søppelskjul",
        scianki: "skillevegger",
        zielonyDach: "paviljonger med grønt tak",
        drzwiPiwniczne: "kjellerdører",
        bramySegmentowe: "leddporter",
        garazeSuperstrong: "superstrong garasjer"
      },
      callouts: {
        garaze: "STÅLGARASJER",
        bramyGarazowe: "GARASJEPORTER",
        altany: "AVFALLSHUS",
        wiaty: "STÅLCARPORTER",
        wygrodzenia: "INDUSTRIGJERDER",
        oslony: "SØPPELSKJUL",
        scianki: "SKILLEVEGGER",
        zielonyDach: "GARASJE MED GRØNT TAK",
        drzwiPiwniczne: "KJELLERDØRER",
        bramySegmentowe: "LEDDPORTER",
        garazeSuperstrong: "SUPERSTRONG GARASJER"
      }
    },
    about: {
      badge: "Førsteklasses kvalitet",
      title: "Skapt med lidenskap.",
      titleHighlight: "Gjennomprøvd i praksis.",
      description: "Som produsent av stålgarasjer og porter tilbyr vi førsteklasses løsninger som varer.",
      facts: [
        "Over 30 års erfaring",
        "Tusenvis av fullførte prosjekter",
        "Leveranser i hele Europa",
        "Løsninger for boliger og borettslag"
      ]
    },
    categories: {
      badge: "Produktkategorier",
      title: "Vår produksjon.",
      subtitle: "Velg den perfekte løsningen.",
      prevCategory: "Forrige kategori",
      nextCategory: "Neste kategori",
      items: {
        garaze: {
          title: "Stålgarasjer",
          description: "Solide og moderne stålgarasjer tilpasset tøffe nordiske værforhold. Kan skreddersys på mål."
        },
        bramy: {
          title: "Garasjeporter",
          description: "Sikre vippe- og tofløyede porter, presist tilpasset din garasje."
        },
        altany: {
          title: "Avfallshus",
          description: "Estetiske og funksjonelle avfallshus som skjuler containere på en ryddig måte."
        },
        wiaty: {
          title: "Stålcarporter",
          description: "Robuste overbygg som gir pålitelig beskyttelse for bil og utstyr året rundt."
        },
        wygrodzenia: {
          title: "Industrigjerder",
          description: "Pålitelige modulære gjerde- og skilleveggsystemer for lagre og industri."
        },
        oslony: {
          title: "Søppelskjul",
          description: "Moderne skjerming av avfallsdunker for renere og penere omgivelser."
        },
        scianki: {
          title: "Skillevegger",
          description: "Praktiske modulvegger for inndeling av boder og kjellerarealer."
        }
      }
    },
    whereToBuy: {
      badge: "Distribusjonsnettverk",
      title: "Hvor kan du kjøpe?",
      subtitle: "Kontakt vår forhandler.",
      modalTitle: "Forhandler",
      modalSubtitle: "Ta kontakt med representanten for din region",
      selectedCountry: "Valgt land",
      nameLabel: "Navn (valgfritt)",
      namePlaceholder: "Ditt navn",
      emailLabel: "E-post (påkrevd)",
      emailPlaceholder: "Din e-postadresse",
      interestLabel: "Hva er du interessert i?",
      submitBtn: "Send henvendelse",
      submitting: "Sender...",
      note: "Legg igjen din kontaktinformasjon, så formidler vi den til vår lokale samarbeidspartner.",
      toastDeselect: 'Fjern merkingen for "Generell produktinformasjon" for å velge kategorier.',
      successTitle: "Sendt inn!",
      successGreeting: "Takk",
      successNotice: "Vi har videreformidlet din forespørsel til forhandleren i:",
      closeBtn: "Lukk",
      interests: {
        general: "Generell produktinformasjon",
        garaze: "Stålgarasjer",
        bramy: "Garasjeporter",
        altany: "Avfallshus",
        wiaty: "Stålcarporter",
        wygrodzenia: "Industrigjerder",
        oslony: "Søppelskjul",
        scianki: "Skillevegger"
      }
    },
    configuratorPromo: {
      badge: "3D-Konfigurator",
      title: "Ditt prosjekt.",
      subtitle: "I alle dimensjoner.",
      description: "Skap ditt ideelle bygg. Juster dimensjoner, farger og utstyr i sanntid med vårt 3D-verktøy.",
      button: "Gå til konfiguratoren"
    },
    storePromo: {
      badge: "Nettbutikk",
      title: "Enkel bestilling.",
      subtitle: "Direkte fra produsenten.",
      description: "Bestill carporter, portmotorer og monteringsutstyr rett fra kilden med full garanti.",
      boxTitle: "Komplette løsninger på ett sted",
      benefits: [
        "Priser direkte fra fabrikk",
        "Omfattende tilbehørssortiment",
        "Rask levering og oppfølging",
        "Trygg og sikker nettbetaling"
      ],
      button: "Gå til nettbutikken"
    },
    b2b: {
      badge: "B2B-Partnere",
      title: "Bedriftsportal.",
      subtitle: "Ressurser for profesjonelle.",
      description: "Vi samarbeider med utbyggere, arkitekter og forhandlere. Full teknisk dokumentasjon og bistand.",
      distributor: {
        title: "Bli forhandler",
        description: "Bli en del av vårt europeiske nettverk og forhandle GMS System med markedsstøtte.",
        linkText: "Les mer"
      },
      architect: {
        title: "Arkitekthjørnet",
        description: "DWG-tegninger, 3D-modeller, tekniske sertifikater og prosjekteringsunderlag.",
        linkText: "Last ned filer"
      },
      catalogs: {
        title: "Kataloger og prislister",
        description: "Oppdaterte produktkataloger og forhandlerpriser for registrerte bedrifter.",
        linkText: "Se kataloger"
      },
      certificate: "Sertifisert produktkvalitet"
    },
    blog: {
      badge: "Kunnskapsbase",
      title: "Siste artikler.",
      subtitle: "Inspirasjon og fagkunnskap.",
      buttonAll: "Alle artikler",
      readArticle: "Les artikkel",
      posts: [
        {
          title: "Hvordan forberede sålen for en stålgarasje riktig?",
          excerpt: "En solid betongplate er nøkkelen til stabilitet og lang levetid. Les vår trinnvise veiledning.",
          date: "10. sep. 2026",
          category: "Veiledning"
        },
        {
          title: "Moderne avfallshus for borettslag – trender for 2026",
          excerpt: "Design og orden i hverdagen. Se våre nyeste referanseprosjekter i Norden.",
          date: "28. aug. 2026",
          category: "Prosjekter"
        },
        {
          title: "Velge portåpner for vippeport: Hva bør du tenke på?",
          excerpt: "Automatisering gir økt komfort. Hvordan dimensjonere motorkraft i forhold til portvekt.",
          date: "15. aug. 2026",
          category: "Kunnskap"
        }
      ]
    },
    gallery: {
      title: "Våre Prosjekter.",
      subtitle: "La deg inspirere av vellykkede leveranser hos våre kunder i hele Europa.",
      viewAll: "Se hele galleriet",
      learnMore: "LES MER",
      scrollLeft: "Rull til venstre",
      scrollRight: "Rull til høyre",
      items: {
        garaze: "Stålgarasjer",
        wiatyRowerowe: "Sykkeloverbygg",
        wygrodzenia: "Industrigjerder",
        wiatyOgrodowe: "Hageoverbygg",
        altany: "Avfallshus",
        bramySegmentowe: "Leddporter"
      }
    },
    cta: {
      title: "Klar for en",
      titleHighlight: "forandring?",
      description: "Tegn ditt bygg i 3D-konfiguratoren eller kontakt våre rådgivere for et uforpliktende pristilbud.",
      configBtn: "Konfigurer i 3D",
      contactBtn: "Kontakt oss"
    }
  },

  sv: {
    hero: {
      badge: "LEDANDE TILLVERKARE I POLEN",
      titlePrefix: "Tillverkare av garage, garageportar, lusthus och carports",
      titleBrand: "GMS System",
      description: "GMS System bygger på passion och gedigen erfarenhet. Vi erbjuder slitstarka och estetiska stållösningar för villor och bostadsområden.",
      configureBtn: "KONFIGURERA SJÄLV",
      realizationsBtn: "SE REFERENSER",
      categories: {
        garaze: "stålgarage",
        bramyGarazowe: "garageportar",
        altany: "miljöhus",
        wiaty: "stålcarports",
        wygrodzenia: "industristängsel",
        oslony: "sopkärlsskydd",
        scianki: "skiljeväggar",
        zielonyDach: "paviljonger med sedumtak",
        drzwiPiwniczne: "källardörrar",
        bramySegmentowe: "takskjutportar",
        garazeSuperstrong: "superstrong garage"
      },
      callouts: {
        garaze: "STÅLGARAGE",
        bramyGarazowe: "GARAGEPORTAR",
        altany: "MILJÖHUS",
        wiaty: "STÅLCARPORTS",
        wygrodzenia: "INDUSTRISTÄNGSEL",
        oslony: "SOPKÄRLSSKYDD",
        scianki: "SKILJEVÄGGAR",
        zielonyDach: "GARAGE MED SEDUMTAK",
        drzwiPiwniczne: "KÄLLARDÖRRAR",
        bramySegmentowe: "TAKSKJUTPORTAR",
        garazeSuperstrong: "SUPERSTRONG GARAGE"
      }
    },
    about: {
      badge: "Premiumkvalitet",
      title: "Skapad med passion.",
      titleHighlight: "Beprövad i verkligheten.",
      description: "Som tillverkare av stålgarage och portar levererar vi hållbara lösningar av högsta klass.",
      facts: [
        "Över 30 års erfarenhet",
        "Tusentals genomförda projekt",
        "Leveranser i hela Europa",
        "Lösningar för villor och bostadsrättsföreningar"
      ]
    },
    categories: {
      badge: "Produktkategorier",
      title: "Vår tillverkning.",
      subtitle: "Välj rätt lösning för dina behov.",
      prevCategory: "Föregående kategori",
      nextCategory: "Nästa kategori",
      items: {
        garaze: {
          title: "Stålgarage",
          description: "Hållbara och moderna stålgarage för alla tomter. Kan måttanpassas helt efter dina önskemål."
        },
        bramy: {
          title: "Garageportar",
          description: "Säkra vipportar och slagportar anpassade för ditt garage."
        },
        altany: {
          title: "Miljöhus",
          description: "Funktionella och snygga miljöhus som smidigt döljer sopkärl och återvinningsstationer."
        },
        wiaty: {
          title: "Stålcarports",
          description: "Rejäla carports och skärmtak som skyddar fordon och egendom mot väder och vind."
        },
        wygrodzenia: {
          title: "Industristängsel",
          description: "Pålitliga inhägnader och avskiljare för lagerlokaler och industriområden."
        },
        oslony: {
          title: "Sopkärlsskydd",
          description: "Moderna inkapslingar som skapar ordning och en renare närmiljö."
        },
        scianki: {
          title: "Skiljeväggar",
          description: "Praktiska sektionsväggar för att dela av förråd och källarutrymmen."
        }
      }
    },
    whereToBuy: {
      badge: "Distributionsnätverk",
      title: "Var kan du köpa?",
      subtitle: "Kontakta vår återförsäljare.",
      modalTitle: "Återförsäljare",
      modalSubtitle: "Kontakta representanten för din region",
      selectedCountry: "Valt land",
      nameLabel: "Namn (valfritt)",
      namePlaceholder: "Ditt namn",
      emailLabel: "E-post (obligatoriskt)",
      emailPlaceholder: "Din e-postadress",
      interestLabel: "Vad är du intresserad av?",
      submitBtn: "Skicka förfrågan",
      submitting: "Skickar...",
      note: "Lämna dina kontaktuppgifter så vidarebefordrar vi dem till vår lokala samarbetspartner.",
      toastDeselect: 'Avmarkera "Allmän produktinformation" för att välja kategorier.',
      successTitle: "Skickat utan problem!",
      successGreeting: "Tack",
      successNotice: "Vi har vidarebefordrat din förfrågan till återförsäljaren i:",
      closeBtn: "Stäng",
      interests: {
        general: "Allmän produktinformation",
        garaze: "Stålgarage",
        bramy: "Garageportar",
        altany: "Miljöhus",
        wiaty: "Stålcarports",
        wygrodzenia: "Industristängsel",
        oslony: "Sopkärlsskydd",
        scianki: "Skiljeväggar"
      }
    },
    configuratorPromo: {
      badge: "3D-Konfigurator",
      title: "Ditt projekt.",
      subtitle: "I varje dimension.",
      description: "Skapa din perfekta byggnad. Ändra mått, kulörer och tillval i realtid med vårt 3D-verktyg.",
      button: "Öppna konfiguratorn"
    },
    storePromo: {
      badge: "Webbutik",
      title: "Smidiga inköp.",
      subtitle: "Direkt från tillverkaren.",
      description: "Beställ carports, portmotorer och tillbehör direkt från fabriken med full garanti.",
      boxTitle: "Färdiga lösningar samlade på ett ställe",
      benefits: [
        "Priser direkt från fabriken",
        "Stort utbud av tillbehör",
        "Snabb orderhantering",
        "Trygga och säkra onlinebetalningar"
      ],
      button: "Gå till webbutiken"
    },
    b2b: {
      badge: "B2B-Partners",
      title: "Företagszon.",
      subtitle: "Material för professionella.",
      description: "Vi samarbetar med exploatörer, arkitekter och återförsäljare. Komplett CAD-underlag och rådgivning.",
      distributor: {
        title: "Bli återförsäljare",
        description: "Gå med i vårt europeiska nätverk och sälj GMS System produkter med vårt marknadsstöd.",
        linkText: "Läs mer"
      },
      architect: {
        title: "Arkitekthörnan",
        description: "DWG-ritningar, 3D-modeller, tekniska specifikationer och typgodkännanden.",
        linkText: "Ladda ner filer"
      },
      catalogs: {
        title: "Kataloger och prislistor",
        description: "Aktuella produktkataloger och återförsäljarpriser för registrerade företag.",
        linkText: "Bläddra i kataloger"
      },
      certificate: "Certifierad produktkvalitet"
    },
    blog: {
      badge: "Kunskapsbank",
      title: "Senaste artiklarna.",
      subtitle: "Inspiration och specialistkunskap.",
      buttonAll: "Alla artiklar",
      readArticle: "Läs artikel",
      posts: [
        {
          title: "Hur förbereder man grunden för ett stålgarage på rätt sätt?",
          excerpt: "En väl gjuten betongplatta är avgörande för konstruktionens hållbarhet. Läs vår guide.",
          date: "10 sep. 2026",
          category: "Guide"
        },
        {
          title: "Moderna miljöhus för bostadsrättsföreningar – trender 2026",
          excerpt: "Estetik och funktionalitet i harmoni. Se våra senaste referensobjekt.",
          date: "28 aug. 2026",
          category: "Projekt"
        },
        {
          title: "Att välja garageportsöppnare till vipport: Vad ska man tänka på?",
          excerpt: "Portautomatik underlättar vardagen. Så väljer du rätt dragkraft för din port.",
          date: "15 aug. 2026",
          category: "Kunskap"
        }
      ]
    },
    gallery: {
      title: "Våra Referenser.",
      subtitle: "Låt dig inspireras av projekt vi utfört åt kunder över hela Europa.",
      viewAll: "Se hela galleriet",
      learnMore: "LÄS MER",
      scrollLeft: "Scrolla vänster",
      scrollRight: "Scrolla höger",
      items: {
        garaze: "Stålgarage",
        wiatyRowerowe: "Cykelgarage",
        wygrodzenia: "Industristängsel",
        wiatyOgrodowe: "Trädgårdsskärmtak",
        altany: "Miljöhus",
        bramySegmentowe: "Takskjutportar"
      }
    },
    cta: {
      title: "Redo för en",
      titleHighlight: "förändring?",
      description: "Skapa din byggnad i vår 3D-konfigurator eller kontakta våra rådgivare för en kostnadsfri offert.",
      configBtn: "Konfigurera i 3D",
      contactBtn: "Kontakta oss"
    }
  }
};

async function run() {
  for (const [lang, content] of Object.entries(translations)) {
    const pagesDir = path.join(messagesDir, lang, 'pages');
    await fs.ensureDir(pagesDir);
    const targetFile = path.join(pagesDir, 'home.json');
    await fs.writeJson(targetFile, content, { spaces: 2 });
    console.log(`Saved ${targetFile}`);
  }
  console.log('All home translations created successfully!');
}

run().catch(console.error);
