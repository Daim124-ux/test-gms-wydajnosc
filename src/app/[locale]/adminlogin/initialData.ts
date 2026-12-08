import { AdminPage, AdminMedia, AdminProduct, AdminOrder, GatewayConfig, ConfiguratorGroup } from './types';

export const INITIAL_PAGES: AdminPage[] = [
  {
    id: 'page-1',
    title: 'Strona Główna (GMS System)',
    slug: 'home',
    uri: '/',
    template: 'Główny szablon (Home V2 Hero + 3D)',
    status: 'published',
    author: 'Administrator',
    locale: 'pl',
    date: '2026-10-24 14:30',
    seoTitle: 'GMS System - Innowacyjne garaże, wiaty i zadaszenia modułowe',
    seoDesc: 'Polski producent konstrukcji stalowych klasy premium. Konfigurator 3D na żywo, szybki montaż, 10 lat gwarancji.',
    content: 'Nowoczesne konstrukcje stalowe, wiaty modułowe i garaże z inteligentnym konfiguratorem 3D.'
  },
  {
    id: 'page-2',
    title: 'Garaże stalowe SuperStrong',
    slug: 'garaze-stalowe',
    uri: '/system-dom/garaze-stalowe/',
    template: 'Konfigurator 3D + Prezentacja',
    status: 'published',
    author: 'Administrator',
    locale: 'pl',
    date: '2026-10-22 11:15',
    seoTitle: 'Nowoczesne Garaże Stalowe | GMS System',
    seoDesc: 'Odkryj garaże stalowe z ociepleniem, automatyczną bramą i powłokami RAL premium.',
    content: 'Garaże stalowe nowej generacji. Wybierz wymiary, kolorystykę ścian, rodzaj bramy i zobacz w 3D.'
  },
  {
    id: 'page-3',
    title: 'Wiaty stalowe na rowery V-10',
    slug: 'wiata-stalowa-na-rowery',
    uri: '/system-dom/wiata-stalowa-na-rowery/',
    template: 'Produkt z modelem AR',
    status: 'published',
    author: 'Administrator',
    locale: 'pl',
    date: '2026-10-18 09:40',
    seoTitle: 'Modułowe Wiaty Rowerowe | GMS System',
    seoDesc: 'Trwałe zadaszenia i stojaki rowerowe dla firm, osiedli i domów jednorodzinnych.',
    content: 'Modułowe wiaty rowerowe z certyfikowaną nośnością śniegową i powłokami antykorozyjnymi.'
  },
  {
    id: 'page-4',
    title: 'Wiaty śmietnikowe Sunrise Nitrum',
    slug: 'wiaty-smietnikowe',
    uri: '/system-osiedle/wiaty-smietnikowe/',
    template: 'Katalog B2B & Osiedla',
    status: 'published',
    author: 'Administrator',
    locale: 'pl',
    date: '2026-10-15 16:50',
    seoTitle: 'Estetyczne Wiaty Śmietnikowe dla Wspólnot i Firm',
    seoDesc: 'Systemowe altany śmietnikowe z zamkiem cyfrowym i panelami ażurowymi.',
    content: 'Wiaty śmietnikowe zaprojektowane z myślą o segregacji odpadów, estetyce osiedli i trwałości.'
  },
  {
    id: 'page-5',
    title: 'Altany i pergole ogrodowe',
    slug: 'altany',
    uri: '/system-ogrod/altany/',
    template: 'Produkt & Warianty',
    status: 'published',
    author: 'Administrator',
    locale: 'pl',
    date: '2026-10-10 12:00',
    seoTitle: 'Luksusowe Altany Ogrodowe | GMS System',
    seoDesc: 'Nowoczesna strefa relaksu w Twoim ogrodzie. Konstrukcje stalowe z opcją zielonego dachu.',
    content: 'Altany ogrodowe i lamele ścienne. Stwórz unikalną przestrzeń wypoczynkową.'
  },
  {
    id: 'page-6',
    title: 'Sklep i konfigurator online',
    slug: 'sklep',
    uri: '/sklep',
    template: 'Sklep E-commerce',
    status: 'published',
    author: 'Administrator',
    locale: 'pl',
    date: '2026-10-08 17:20',
    seoTitle: 'Sklep Online | Skonfiguruj i Zamów Gotowe Konstrukcje',
    seoDesc: 'Kup bezpośrednio od producenta. Szybka wycena, raty 0% i dostawa na terenie całej Polski.',
    content: 'Wybierz produkt z katalogu i natychmiast poznaj cenę z dostawą i montażem.'
  },
  {
    id: 'page-7',
    title: 'Kontakt i sieć dystrybutorów',
    slug: 'kontakt',
    uri: '/kontakt',
    template: 'Kontakt & Dystrybutorzy',
    status: 'published',
    author: 'Administrator',
    locale: 'pl',
    date: '2026-10-05 10:10',
    seoTitle: 'Kontakt i Autoryzowani Dystrybutorzy | GMS System',
    seoDesc: 'Skontaktuj się z naszym biurem obsługi lub znajdź najbliższego dystrybutora w Polsce.',
    content: 'Formularz zapytań ofertowych oraz interaktywna mapa 48 punktów dystrybucyjnych.'
  },
  {
    id: 'page-8',
    title: 'Strefa Architekta i Pliki CAD/BIM',
    slug: 'dla-architektow',
    uri: '/dla-architektow/',
    template: 'Katalog B2B & Dokumentacja',
    status: 'draft',
    author: 'Administrator',
    locale: 'pl',
    date: '2026-10-01 13:45',
    seoTitle: 'Pliki CAD / BIM dla Architektów | GMS System',
    seoDesc: 'Pobierz modele 3D, przekroje techniczne i specyfikacje budowlane do projektów.',
    content: 'Baza modeli DWG, IFC, Revit oraz instrukcji montażowych dla projektantów.'
  }
];

export const INITIAL_MEDIA: AdminMedia[] = [
  {
    id: 'med-1',
    name: 'Garaz_wizualizacja.jpeg',
    title: 'Garaż stalowy antracyt RAL 7016 - Wizualizacja 4K',
    type: 'image',
    url: '/assets/images/garaze-stalowe/Garaz_wizualizacja.jpeg',
    size: '380 KB',
    dimensions: '1920 × 1080',
    alt: 'Wizualizacja nowoczesnego garażu stalowego GMS System',
    date: '2026-10-25'
  },
  {
    id: 'med-2',
    name: 'wiata_makieta_ar.glb',
    title: 'Model 3D wiaty rowerowej AR (GLB)',
    type: 'model',
    url: '/assets/modele_ar/wiata_makieta_ar.glb',
    size: '11.5 MB',
    dimensions: '3D Mesh (GLB)',
    alt: 'Trójwymiarowy model wiaty rowerowej do podglądu AR i Scene3D',
    date: '2026-10-20'
  },
  {
    id: 'med-3',
    name: 'bramy-garazowe.mp4',
    title: 'Prezentacja wideo: Automatyka bram garażowych',
    type: 'video',
    url: '/assets/videos/bramy-garazowe/bramy-garazowe.mp4',
    size: '8.2 MB',
    dimensions: '1080p MP4',
    alt: 'Film demonstracyjny cichego napędu bramy segmentowej',
    date: '2026-10-18'
  },
  {
    id: 'med-4',
    name: 'altany-zielony-dach.mp4',
    title: 'Wideo: Altana ogrodowa z zielonym dachem sedum',
    type: 'video',
    url: '/assets/videos/altany-zielony-dach/altany-zielony-dach.mp4',
    size: '14.1 MB',
    dimensions: '4K UHD MP4',
    alt: 'Ekologiczny zielony dach na stalowej konstrukcji altany',
    date: '2026-10-14'
  },
  {
    id: 'med-5',
    name: 'mapa.svg',
    title: 'Wektorowa mapa dystrybutorów w Polsce',
    type: 'vector',
    url: '/mapa.svg',
    size: '276 KB',
    dimensions: 'SVG Vector',
    alt: 'Mapa 16 województw z oznaczeniem salonów i partnerów GMS',
    date: '2026-10-12'
  },
  {
    id: 'med-6',
    name: 'environment.hdr',
    title: 'Mapa oświetleniowa HDR do renderu 3D',
    type: 'doc',
    url: '/apps/verge-model/environment.hdr',
    size: '1.0 MB',
    dimensions: 'Equirectangular HDR',
    alt: 'Naturalne oświetlenie otoczenia dla renderera Three.js',
    date: '2026-10-10'
  },
  {
    id: 'med-7',
    name: 'Obszar roboczy 1.png',
    title: 'Schemat modularności konstrukcji stalowych',
    type: 'image',
    url: '/1x/Obszar roboczy 1.png',
    size: '120 KB',
    dimensions: '1200 × 800',
    alt: 'Przekrój modułów ściennych i profili nośnych',
    date: '2026-10-08'
  },
  {
    id: 'med-8',
    name: 'Piktogram_1.svg',
    title: 'Certyfikat odporności na śnieg i wiatr',
    type: 'vector',
    url: '/assets/piktogramy/Piktogram_1.svg',
    size: '1 KB',
    dimensions: 'SVG Vector',
    alt: 'Ikona certyfikatu Eurokod',
    date: '2026-10-02'
  }
];

export const INITIAL_PRODUCTS: AdminProduct[] = [
  {
    id: 'prod-1',
    name: 'Garaż modułowy SuperStrong 6x6m',
    sku: 'GMS-SS-66',
    category: 'Garaże modułowe',
    price: 14500,
    stock: 8,
    status: 'published',
    has3D: true,
    modelName: 'superstrong-2025.glb',
    template: 'superstrong-2025',
    date: '2026-10-24'
  },
  {
    id: 'prod-2',
    name: 'Wiata rowerowa modułowa V-10',
    sku: 'GMS-WR-10',
    category: 'Wiaty rowerowe',
    price: 6800,
    stock: 14,
    status: 'published',
    has3D: true,
    modelName: 'wiata_makieta_ar.glb',
    template: 'wiata-v10',
    date: '2026-10-22'
  },
  {
    id: 'prod-3',
    name: 'Wiata śmietnikowa Sunrise Nitrum',
    sku: 'GMS-SN-02',
    category: 'Wiaty śmietnikowe',
    price: 8900,
    stock: 5,
    status: 'published',
    has3D: true,
    modelName: 'sunrise-nitrum.glb',
    template: 'blank',
    date: '2026-10-20'
  },
  {
    id: 'prod-4',
    name: 'Altana A-2 z lamelami drewnopodobnymi',
    sku: 'GMS-ALT-02',
    category: 'Altany ogrodowe',
    price: 18200,
    stock: 3,
    status: 'published',
    has3D: true,
    modelName: 'altana-maxi.glb',
    template: 'altana-maxi',
    date: '2026-10-18'
  },
  {
    id: 'prod-5',
    name: 'Brama segmentowa Somfy Smart',
    sku: 'GMS-BR-SOMFY',
    category: 'Akcesoria i automatyka',
    price: 3950,
    stock: 22,
    status: 'published',
    has3D: false,
    modelName: 'Brak (opcja konfiguratora)',
    template: 'blank',
    date: '2026-10-15'
  },
  {
    id: 'prod-6',
    name: 'Wiata fotowoltaiczna Carport Double 2x',
    sku: 'GMS-CP-2026',
    category: 'Carporty PV',
    price: 24900,
    stock: 2,
    status: 'draft',
    has3D: false,
    modelName: 'carport-draft.glb',
    template: 'blank',
    date: '2026-10-10'
  }
];

export const INITIAL_ORDERS: AdminOrder[] = [
  {
    id: 'GMS-2026-1088',
    customerName: 'Piotr Zieliński',
    customerEmail: 'piotr.zielinski@proinvest.pl',
    customerPhone: '+48 602 114 990',
    city: 'Warszawa',
    items: 'Garaż SuperStrong 6x6m (RAL 7016 Antracyt, brama automatyczna, filc antykondensacyjny)',
    amount: 17800,
    currency: 'PLN',
    paymentMethod: 'Przelewy24',
    status: 'paid',
    date: '2026-10-30 11:42',
    depositAmount: 5340,
    configSummary: 'Szerokość: 600cm | Długość: 600cm | Brama: Segmentowa z napędem | Dach: Spad w tył'
  },
  {
    id: 'GMS-2026-1087',
    customerName: 'Spółdzielnia Mieszkaniowa "Parkowa"',
    customerEmail: 'biuro@smparkowa.krakow.pl',
    customerPhone: '+48 12 654 33 21',
    city: 'Kraków',
    items: '2x Wiata Śmietnikowa Sunrise Nitrum z drzwiami na zamek kodowy',
    amount: 21400,
    currency: 'PLN',
    paymentMethod: 'Przelew tradycyjny (Proforma)',
    status: 'pending',
    date: '2026-10-30 09:15',
    depositAmount: 0,
    configSummary: 'Wymiary: 400x300cm | Ściany: Siatka zgrzewana ocynk | Zamek: Mechaniczny szyfrowy'
  },
  {
    id: 'GMS-2026-1086',
    customerName: 'Tomasz Majewski',
    customerEmail: 'tomek.majewski@gmail.com',
    customerPhone: '+48 501 332 890',
    city: 'Poznań',
    items: 'Wiata stalowa na rowery V-10 (Ocynk ogniowy + malowanie proszkowe)',
    amount: 6800,
    currency: 'PLN',
    paymentMethod: 'PayU',
    status: 'paid',
    date: '2026-10-29 18:20',
    depositAmount: 6800,
    configSummary: 'Pojemność: 10 stanowisk | Dach: Poliwęglan komorowy dymiony'
  },
  {
    id: 'GMS-2026-1085',
    customerName: 'Katarzyna Wiśniewska',
    customerEmail: 'kasia.wisniewska@arch-studio.pl',
    customerPhone: '+48 58 711 22 44',
    city: 'Gdańsk',
    items: 'Altana A-2 Lamele Złoty Dąb z oświetleniem LED',
    amount: 19500,
    currency: 'PLN',
    paymentMethod: 'Stripe',
    status: 'paid',
    date: '2026-10-29 14:05',
    depositAmount: 5850,
    configSummary: 'Konstrukcja: 5x3.5m | Ściany boczne: Lamele aluminiowe drewnopodobne | Rynny: Zintegrowane'
  },
  {
    id: 'GMS-2026-1084',
    customerName: 'Janusz Głowacki',
    customerEmail: 'janusz.glowacki@onet.pl',
    customerPhone: '+48 693 400 120',
    city: 'Wrocław',
    items: 'Garaż modułowy 4x6m z wiatą boczną',
    amount: 12400,
    currency: 'PLN',
    paymentMethod: 'Przelewy24',
    status: 'review',
    date: '2026-10-28 16:30',
    depositAmount: 3720,
    configSummary: 'Zaliczka 30% opłacona BLIK. Weryfikacja terminu montażu (Dolny Śląsk)'
  },
  {
    id: 'GMS-2026-1083',
    customerName: 'EcoLogistic Sp. z o.o.',
    customerEmail: 'logistyka@ecologistic.com.pl',
    customerPhone: '+48 42 210 90 00',
    city: 'Łódź',
    items: 'Wiata śmietnikowa przemysłowa 6x4m',
    amount: 15600,
    currency: 'PLN',
    paymentMethod: 'Przelew tradycyjny (Proforma)',
    status: 'cancelled',
    date: '2026-10-26 10:11',
    depositAmount: 0,
    configSummary: 'Anulowano na wniosek klienta (zmiana projektu zagospodarowania terenu)'
  }
];

export const INITIAL_GATEWAY_CONFIG: GatewayConfig = {
  p24Enabled: true,
  p24Sandbox: false,
  p24MerchantId: '148920',
  payuEnabled: true,
  payuSandbox: false,
  payuPosId: '439201',
  stripeEnabled: true,
  stripePublishableKey: 'pk_live_51P8...gmsSystem',
  bankTransferEnabled: true,
  bankAccount: 'PL 84 1050 1445 1000 0090 3124 5519 (ING Bank Śląski)',
  bankName: 'GMS System Sp. z o.o., ul. Stalowa 12, 30-001 Kraków',
  depositPercentage: 30,
  depositEnabled: true
};

export const INITIAL_CONFIGURATOR_GROUPS: ConfiguratorGroup[] = [
  {
    id: 'grp-43147',
    code: '#43147',
    title: 'Wybór wypełnienia konstrukcji',
    description: 'Wybierz bazowy rodzaj paneli ściennych lub lameli ozdobnych.',
    layout: 'standard',
    groupClass: 'gms-group-filling',
    alwaysInOrder: true,
    repeatable: false,
    conditionalLogic: {
      enabled: false,
      action: 'show',
      match: 'any',
      rules: []
    },
    fields: [
      {
        id: 'field-43147',
        code: '#43147',
        label: 'Wypełnienie altany',
        type: 'cards',
        required: true,
        help: 'Wybór determinuje dostępne opcje wykończenia i wygląd w 3D.',
        conditionalLogic: {
          enabled: false,
          action: 'show',
          match: 'any',
          rules: []
        },
        options: [
          { id: 'opt-a', code: '#43147-1', label: 'GMS-A (wypełnienie ażurowe pionowe)', value: 'GMS-A', price: 0 },
          { id: 'opt-l', code: '#43147-2', label: 'GMS-L (wypełnienie ażurowe poziome)', value: 'GMS-L', price: 850 },
          { id: 'opt-c', code: '#43147-3', label: 'GMS-C (wypełnienie pełne Panel C)', value: 'GMS-C', price: 1350 },
          { id: 'opt-z', code: '#43147-4', label: 'GMS-Ż (wypełnienie ażurowym systemem wentylacyjnym)', value: 'GMS-Ż', price: 2200 }
        ]
      },
      {
        id: 'field-43146',
        code: '#43146',
        label: 'Szerokość zewnętrzna',
        type: 'select',
        required: true,
        help: 'Wymiar modułu podstawowego.',
        conditionalLogic: {
          enabled: false,
          action: 'show',
          match: 'any',
          rules: []
        },
        options: [
          { id: 'w-3000', label: '3000 mm', value: '3000', price: 0 },
          { id: 'w-4000', label: '4000 mm', value: '4000', price: 1200 },
          { id: 'w-5000', label: '5000 mm', value: '5000', price: 2400 },
          { id: 'w-6000', label: '6000 mm (Podwójna)', value: '6000', price: 3600 }
        ]
      }
    ]
  },
  {
    id: 'grp-43148',
    code: '#43148',
    title: 'Ustawienia wypełnienia ażurowego (GMS-A / GMS-L)',
    description: 'Dopasuj rozstaw szczebli i wykończenie profili ażurowych.',
    layout: 'standard',
    groupClass: 'gms-group-azur',
    alwaysInOrder: false,
    repeatable: false,
    conditionalLogic: {
      enabled: true,
      action: 'show',
      match: 'any',
      rules: [
        {
          id: 'rule-1',
          fieldId: 'field-43147',
          operator: 'is',
          value: 'GMS-A'
        },
        {
          id: 'rule-2',
          fieldId: 'field-43147',
          operator: 'is',
          value: 'GMS-L'
        }
      ]
    },
    fields: [
      {
        id: 'field-43149',
        code: '#43149',
        label: 'Rozstaw lameli ażurowych',
        type: 'select',
        required: true,
        help: 'Określa stopień zacienienia i przezierności konstrukcji.',
        conditionalLogic: {
          enabled: false,
          action: 'show',
          match: 'any',
          rules: []
        },
        options: [
          { id: 'opt-sp-40', label: 'Standardowy 40 mm (prześwit 50%)', value: '40mm', price: 0 },
          { id: 'opt-sp-20', label: 'Zagęszczony 20 mm (wysoka prywatność)', value: '20mm', price: 650 },
          { id: 'opt-sp-60', label: 'Szeroki 60 mm (maksymalne doświetlenie)', value: '60mm', price: 0 }
        ]
      },
      {
        id: 'field-43150',
        code: '#43150',
        label: 'Obróbka krawędzi lameli',
        type: 'cards',
        required: false,
        help: 'Listwy maskujące cięcia blach stalowych.',
        conditionalLogic: {
          enabled: false,
          action: 'show',
          match: 'any',
          rules: []
        },
        options: [
          { id: 'edge-std', label: 'Standardowa obróbka w kolorze konstrukcji', value: 'std', price: 0 },
          { id: 'edge-alu', label: 'Maskownica aluminiowa szczotkowana', value: 'alu', price: 380 }
        ]
      }
    ]
  },
  {
    id: 'grp-43151',
    code: '#43151',
    title: 'Żaluzje obrotowe i system wentylacyjny (dla GMS-Ż)',
    description: 'Opcje dostępne wyłącznie przy wybranym systemie wentylacyjnym GMS-Ż.',
    layout: 'standard',
    groupClass: 'gms-group-vent',
    alwaysInOrder: false,
    repeatable: false,
    conditionalLogic: {
      enabled: true,
      action: 'show',
      match: 'all',
      rules: [
        {
          id: 'rule-3',
          fieldId: 'field-43147',
          operator: 'is',
          value: 'GMS-Ż'
        }
      ]
    },
    fields: [
      {
        id: 'field-43152',
        code: '#43152',
        label: 'Sterowanie żaluzjami ściennymi',
        type: 'select',
        required: true,
        help: 'Wybierz napęd lub manualne cięgno obrotu.',
        conditionalLogic: {
          enabled: false,
          action: 'show',
          match: 'any',
          rules: []
        },
        options: [
          { id: 'vent-manual', label: 'Ręczne zintegrowane cięgno obrotowe', value: 'manual', price: 0 },
          { id: 'vent-somfy', label: 'Siłownik elektryczny Somfy 24V z pilotem', value: 'electric', price: 1850 },
          { id: 'vent-smart', label: 'Pakiet Smart Home z czujnikiem deszczu i wiatru', value: 'smart', price: 2900 }
        ]
      }
    ]
  },
  {
    id: 'grp-43153',
    code: '#43153',
    title: 'Brama i automatyka wjazdowa',
    description: 'Dostępne rozwiązania zamknięcia frontu konstrukcji.',
    layout: 'standard',
    groupClass: 'gms-group-gate',
    alwaysInOrder: true,
    repeatable: false,
    conditionalLogic: {
      enabled: false,
      action: 'show',
      match: 'any',
      rules: []
    },
    fields: [
      {
        id: 'field-43154',
        code: '#43154',
        label: 'Rodzaj bramy wjazdowej',
        type: 'cards',
        required: true,
        help: '',
        conditionalLogic: {
          enabled: false,
          action: 'show',
          match: 'any',
          rules: []
        },
        options: [
          { id: 'gate-none', label: 'Otwarty front (Bez bramy)', value: 'none', price: 0 },
          { id: 'gate-double', label: 'Brama dwuskrzydłowa z zamkiem', value: 'double', price: 1600 },
          { id: 'gate-segment', label: 'Brama segmentowa automatyczna Somfy', value: 'segment', price: 3950 }
        ]
      },
      {
        id: 'field-43155',
        code: '#43155',
        label: 'Dodatkowy pilot Somfy Keygo RTS (4-kanałowy)',
        type: 'select',
        required: false,
        help: 'Dostępny tylko przy wyborze bramy segmentowej automatycznej.',
        conditionalLogic: {
          enabled: true,
          action: 'show',
          match: 'any',
          rules: [
            {
              id: 'rule-gate-1',
              fieldId: 'field-43154',
              operator: 'is',
              value: 'segment'
            }
          ]
        },
        options: [
          { id: 'pilot-1', code: '#43155-1', label: '+ 1 dodatkowy pilot', value: '1', price: 140 },
          { id: 'pilot-2', code: '#43155-2', label: '+ 2 dodatkowe piloty', value: '2', price: 260 },
          { id: 'pilot-none', code: '#43155-3', label: 'Tylko standardowe 2 piloty z zestawu', value: '0', price: 0 }
        ]
      }
    ]
  },
  {
    id: 'grp-43163',
    code: '#43163',
    title: 'Wyposażenie dachu i akcesoria odwadniające',
    description: 'Powłoki antykondensacyjne, blendy maskujące rynny oraz stopki skrzydeł bramowych.',
    layout: 'standard',
    groupClass: 'gms-group-roof-accessories',
    alwaysInOrder: false,
    repeatable: false,
    conditionalLogic: {
      enabled: false,
      action: 'show',
      match: 'any',
      rules: []
    },
    fields: [
      {
        id: 'field-43164',
        code: '#43164',
        label: 'Powłoka antykondensacyjna',
        type: 'cards',
        required: false,
        help: 'Zapobiega skraplaniu się wilgoci na spodniej stronie dachu.',
        priceType: 'fixed',
        fieldPrice: 228,
        priceVisibility: 'visible',
        flatFee: true,
        percentage: false,
        conditionalLogic: {
          enabled: false,
          action: 'show',
          match: 'any',
          rules: []
        },
        options: [
          { id: 'opt-anti-yes', code: '#43164-1', label: 'Tak (z powłoką filcową)', value: 'yes', price: 228 },
          { id: 'opt-anti-no', code: '#43164-2', label: 'Nie (dach standardowy)', value: 'no', price: 0 }
        ]
      },
      {
        id: 'field-43165',
        code: '#43165',
        label: 'Blenda zasłaniająca rynnę',
        type: 'select',
        required: false,
        help: 'Estetyczna osłona systemu rynnowego w kolorze elewacji.',
        priceType: 'calculation',
        formula: '[#43146] * 0.12 + 150',
        priceVisibility: 'visible',
        flatFee: false,
        percentage: false,
        conditionalLogic: {
          enabled: true,
          action: 'hide',
          match: 'all',
          rules: [
            {
              id: 'rule-blenda-1',
              fieldId: 'field-43147',
              operator: 'is',
              value: 'GMS-C'
            }
          ]
        },
        options: [
          { id: 'opt-blenda-yes', code: '#43165-1', label: 'Tak, zamontuj blendę maskującą', value: 'yes', price: 340 },
          { id: 'opt-blenda-no', code: '#43165-2', label: 'Brak blendy (standard)', value: 'no', price: 0 }
        ]
      },
      {
        id: 'field-43166',
        code: '#43166',
        label: 'Stopka skrzydła biernego',
        type: 'select',
        required: false,
        help: 'Blokada dolna skrzydła bramowego w gruncie.',
        priceType: 'fixed',
        fieldPrice: 95,
        priceVisibility: 'visible',
        flatFee: true,
        percentage: false,
        conditionalLogic: {
          enabled: false,
          action: 'show',
          match: 'any',
          rules: []
        },
        options: [
          { id: 'opt-stopka-b-std', code: '#43166-1', label: 'Stopka ryglowa standard ocynk', value: 'std', price: 95 },
          { id: 'opt-stopka-b-auto', code: '#43166-2', label: 'Automatyczny rygiel dociskowy', value: 'auto', price: 240 }
        ]
      },
      {
        id: 'field-43167',
        code: '#43167',
        label: 'Stopka skrzydła wiodącego',
        type: 'select',
        required: false,
        help: 'Ogranicznik skrajnego położenia skrzydła otwartego.',
        priceType: 'fixed',
        fieldPrice: 120,
        priceVisibility: 'visible',
        flatFee: true,
        percentage: false,
        conditionalLogic: {
          enabled: false,
          action: 'show',
          match: 'any',
          rules: []
        },
        options: [
          { id: 'opt-stopka-w-std', code: '#43167-1', label: 'Stopka odbojowa z magnesem', value: 'mag', price: 120 },
          { id: 'opt-stopka-w-lock', code: '#43167-2', label: 'Zintegrowany zamek zatrzaskowy', value: 'lock', price: 210 }
        ]
      }
    ]
  }
];


