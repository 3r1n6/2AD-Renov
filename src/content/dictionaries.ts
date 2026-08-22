import type { Locale } from "@/config/site";

const dictionaries = {
  it: {
    navigation: {
      menu: "Menu",
      close: "Chiudi menu",
      services: "Servizi",
      projects: "Progetti",
      process: "Il nostro metodo",
      about: "Chi siamo",
      contact: "Contatti",
    },
    hero: {
      eyebrow: "Ristrutturazioni a Roma",
      title: "Diamo nuova forma agli spazi che vivi.",
      body: "Ristrutturazioni curate di appartamenti, ambienti e immobili, dalla prima idea alla consegna.",
      call: "Chiamaci",
      whatsapp: "Scrivici su WhatsApp",
    },
    services: {
      eyebrow: "Cosa facciamo",
      title: "Ogni ambiente, un progetto preciso.",
      items: [
        "Ristrutturazione appartamenti",
        "Soggiorni",
        "Bagni",
        "Camere da letto",
        "Edifici",
      ],
    },
    projects: {
      eyebrow: "Ispirazioni romane",
      title: "Roma, materia e luce.",
      body: "Facciate, proporzioni e dettagli della città che guidano il nostro modo di immaginare spazi contemporanei, rispettando il carattere di ogni edificio.",
      images: [
        { title: "Toni caldi", detail: "Facciate residenziali" },
        { title: "Dettagli storici", detail: "Balconi e cornici" },
        { title: "Vivere la città", detail: "Architettura quotidiana" },
      ],
      sourceLabel: "Foto su Unsplash",
    },
    whyUs: {
      eyebrow: "Perché 2AD Renov",
      title: "Un lavoro ben fatto nasce da un metodo serio.",
      items: [
        { title: "Preventivi chiari", body: "Interventi, priorità e costi vengono definiti prima di iniziare." },
        { title: "Un unico riferimento", body: "Hai un contatto diretto durante tutte le fasi del progetto." },
        { title: "Lavori coordinati", body: "Organizziamo squadre, materiali e tempi con una pianificazione precisa." },
        { title: "Attenzione ai dettagli", body: "Controlliamo finiture e lavorazioni prima della consegna." },
        { title: "Presenza a Roma", body: "Conosciamo le esigenze degli appartamenti e degli edifici della città." },
      ],
    },
    process: {
      eyebrow: "Il nostro metodo",
      title: "Un percorso chiaro, dall’idea alla consegna.",
      body: "Ogni ristrutturazione viene organizzata per fasi, con obiettivi condivisi e una comunicazione costante durante tutto il lavoro.",
      items: [
        {
          title: "Primo contatto",
          body: "Ascoltiamo le tue esigenze e raccogliamo le prime informazioni sullo spazio da ristrutturare.",
        },
        {
          title: "Sopralluogo",
          body: "Visitiamo l’immobile, valutiamo lo stato degli ambienti e approfondiamo priorità e possibilità.",
        },
        {
          title: "Proposta e preventivo",
          body: "Definiamo gli interventi, le tempistiche previste e un preventivo trasparente.",
        },
        {
          title: "Pianificazione",
          body: "Organizziamo lavorazioni, materiali e calendario prima dell’apertura del cantiere.",
        },
        {
          title: "Realizzazione",
          body: "Coordiniamo i lavori e ti aggiorniamo sull’avanzamento nelle fasi più importanti.",
        },
        {
          title: "Controllo e consegna",
          body: "Verifichiamo ogni dettaglio insieme e consegniamo gli ambienti pronti per essere vissuti.",
        },
      ],
    },
    reviews: {
      eyebrow: "Recensioni",
      title: "La fiducia si costruisce, un progetto alla volta.",
      body: "Pubblicheremo qui solo esperienze autentiche e verificabili dei nostri clienti. Nessuna recensione inventata, nessuna promessa generica.",
      status: "Le prime recensioni verificate saranno aggiunte presto.",
      action: "Hai lavorato con noi? Scrivici su WhatsApp",
    },
    faq: {
      eyebrow: "Domande frequenti",
      title: "Prima di iniziare, facciamo chiarezza.",
      items: [
        { question: "Come posso richiedere un preventivo?", answer: "Puoi chiamarci, scriverci su WhatsApp oppure compilare il modulo. Ti ricontatteremo per raccogliere le informazioni necessarie e organizzare un sopralluogo." },
        { question: "Il sopralluogo è necessario?", answer: "Sì. Ci permette di valutare lo stato reale degli ambienti, le lavorazioni necessarie e le eventuali criticità prima di preparare una proposta precisa." },
        { question: "Quanto dura una ristrutturazione?", answer: "Dipende dalle dimensioni, dal tipo di intervento e dalla disponibilità dei materiali. Le tempistiche previste vengono condivise durante la fase di proposta e pianificazione." },
        { question: "Vi occupate anche dei materiali?", answer: "Possiamo coordinare la scelta, l'approvvigionamento e l'organizzazione dei materiali previsti dal progetto, definendo insieme preferenze e budget." },
        { question: "Posso rimanere in casa durante i lavori?", answer: "Dipende dall'estensione dell'intervento. Per lavori completi spesso è più sicuro e pratico liberare l'immobile; per interventi localizzati valuteremo la soluzione migliore." },
        { question: "Lavorate fuori Roma?", answer: "Operiamo a Roma e in provincia. Contattaci con l'indirizzo dell'immobile per verificare rapidamente la disponibilità nella tua zona." },
      ],
    },
    contact: {
      eyebrow: "Parliamo del tuo progetto",
      title: "Iniziamo da una conversazione.",
      body: "Raccontaci cosa vorresti trasformare. Ti ricontatteremo per capire le esigenze del progetto e organizzare i prossimi passi.",
      phoneLabel: "Telefono e WhatsApp",
      form: {
        name: "Nome e cognome",
        contact: "Telefono o email",
        projectType: "Tipo di intervento",
        projectOptions: [
          "Ristrutturazione appartamento",
          "Soggiorno",
          "Bagno",
          "Camera da letto",
          "Edificio",
          "Altro",
        ],
        message: "Descrivi brevemente il progetto",
        consent: "Acconsento all’utilizzo dei dati inseriti per essere ricontattato in merito alla mia richiesta.",
        submit: "Continua su WhatsApp",
        whatsappIntro: "Buongiorno 2AD Renov, vorrei richiedere informazioni per un progetto.",
      },
    },
    footer: {
      tagline: "Ristrutturazioni curate a Roma, dall’idea alla consegna.",
      navigationLabel: "Esplora",
      contactLabel: "Parliamo",
      locationLabel: "Dove lavoriamo",
      location: "Roma e provincia",
      whatsapp: "WhatsApp",
      backToTop: "Torna su",
      rights: "Tutti i diritti riservati.",
    },
    floatingWhatsapp: "Parliamo su WhatsApp",
    languageLabel: "English",
  },
  en: {
    navigation: {
      menu: "Menu",
      close: "Close menu",
      services: "Services",
      projects: "Projects",
      process: "Our process",
      about: "About",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Renovations in Rome",
      title: "We give new shape to the spaces you live in.",
      body: "Thoughtful renovations of apartments, interiors and buildings, from the first idea to completion.",
      call: "Call us",
      whatsapp: "Message us on WhatsApp",
    },
    services: {
      eyebrow: "What we do",
      title: "A precise project for every space.",
      items: [
        "Apartment renovations",
        "Living rooms",
        "Bathrooms",
        "Bedrooms",
        "Buildings",
      ],
    },
    projects: {
      eyebrow: "Roman inspiration",
      title: "Rome, material and light.",
      body: "Façades, proportions and details from the city shape how we imagine contemporary spaces while respecting the character of every building.",
      images: [
        { title: "Warm tones", detail: "Residential façades" },
        { title: "Historic details", detail: "Balconies and cornices" },
        { title: "Living the city", detail: "Everyday architecture" },
      ],
      sourceLabel: "Photo on Unsplash",
    },
    whyUs: {
      eyebrow: "Why 2AD Renov",
      title: "Quality work begins with a serious method.",
      items: [
        { title: "Clear estimates", body: "Work, priorities and costs are defined before construction begins." },
        { title: "One point of contact", body: "You have a direct contact throughout every stage of the project." },
        { title: "Coordinated work", body: "We organize teams, materials and timing through careful planning." },
        { title: "Attention to detail", body: "We inspect finishes and workmanship before handover." },
        { title: "Based in Rome", body: "We understand the needs of the city's apartments and buildings." },
      ],
    },
    process: {
      eyebrow: "Our process",
      title: "A clear path, from the first idea to handover.",
      body: "Every renovation is organized into defined phases, with shared objectives and consistent communication throughout the work.",
      items: [
        {
          title: "First conversation",
          body: "We listen to your needs and gather the first details about the space you want to renovate.",
        },
        {
          title: "Site visit",
          body: "We inspect the property, assess its condition and discuss priorities and possibilities in detail.",
        },
        {
          title: "Proposal and estimate",
          body: "We define the work, expected schedule and a transparent cost estimate.",
        },
        {
          title: "Planning",
          body: "We organize the work, materials and schedule before construction begins.",
        },
        {
          title: "Renovation",
          body: "We coordinate the work and keep you informed at the most important stages.",
        },
        {
          title: "Inspection and handover",
          body: "We review every detail together and hand back a space ready to be lived in.",
        },
      ],
    },
    reviews: {
      eyebrow: "Reviews",
      title: "Trust is built one project at a time.",
      body: "Only authentic, verifiable client experiences will appear here. No invented reviews and no generic promises.",
      status: "The first verified reviews will be added soon.",
      action: "Worked with us? Message us on WhatsApp",
    },
    faq: {
      eyebrow: "Frequently asked questions",
      title: "Clear answers before work begins.",
      items: [
        { question: "How can I request an estimate?", answer: "Call us, message us on WhatsApp or complete the form. We will contact you to gather the necessary details and arrange a site visit." },
        { question: "Is a site visit necessary?", answer: "Yes. It lets us assess the actual condition of the space, the work required and any potential issues before preparing an accurate proposal." },
        { question: "How long does a renovation take?", answer: "It depends on the size, type of work and availability of materials. Expected timing is shared during the proposal and planning phase." },
        { question: "Can you handle the materials?", answer: "We can coordinate the selection, purchasing and organization of project materials, agreeing preferences and budget with you." },
        { question: "Can I stay at home during the work?", answer: "It depends on the scope. For complete renovations it is often safer and more practical to vacate the property; for localized work we will assess the best solution." },
        { question: "Do you work outside Rome?", answer: "We operate across Rome and the surrounding province. Send us the property address and we will quickly confirm availability in your area." },
      ],
    },
    contact: {
      eyebrow: "Tell us about your project",
      title: "It starts with a conversation.",
      body: "Tell us what you would like to transform. We will contact you to understand your requirements and arrange the next steps.",
      phoneLabel: "Phone and WhatsApp",
      form: {
        name: "Full name",
        contact: "Phone or email",
        projectType: "Type of renovation",
        projectOptions: [
          "Apartment renovation",
          "Living room",
          "Bathroom",
          "Bedroom",
          "Building",
          "Other",
        ],
        message: "Briefly describe your project",
        consent: "I consent to the use of the information provided so that I can be contacted about this enquiry.",
        submit: "Continue on WhatsApp",
        whatsappIntro: "Hello 2AD Renov, I would like to request information about a project.",
      },
    },
    footer: {
      tagline: "Thoughtful renovations in Rome, from first idea to handover.",
      navigationLabel: "Explore",
      contactLabel: "Let’s talk",
      locationLabel: "Where we work",
      location: "Rome and surrounding areas",
      whatsapp: "WhatsApp",
      backToTop: "Back to top",
      rights: "All rights reserved.",
    },
    floatingWhatsapp: "Talk to us on WhatsApp",
    languageLabel: "Italiano",
  },
} as const satisfies Record<Locale, object>;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
