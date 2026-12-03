import type { Lang } from "./site";

/**
 * Blog copy. A small fixed set of guides, in the three site languages.
 * `POSTS` holds what is shared (slug, date, reading time); `text[lang]` is index-aligned with it.
 */
export const POSTS = [
  { slug: "what-is-a-venture-builder", date: "2026-12-03", minutes: 4 },
  { slug: "how-to-validate-a-business-idea", date: "2026-12-03", minutes: 4 },
  { slug: "customer-discovery-interviews", date: "2026-12-03", minutes: 4 },
  { slug: "mvp-development-what-to-build-first", date: "2026-12-03", minutes: 4 },
  { slug: "corporate-venture-building-spin-off", date: "2026-12-03", minutes: 5 },
] as const;

export const AUTHOR = "Lorenzo Tettine";

type PostText = {
  tag: string;
  title: string;
  desc: string;
  takeaways: string[];
  sections: { h: string; p: string }[];
  checkTitle: string;
  check: string[];
  faq: { q: string; a: string }[];
};

type BlogUi = {
  eyebrow: string; title: string; sub: string; read: string; minutes: string;
  takeaways: string; toc: string; checkEyebrow: string; checkHint: string; checkCount: string;
  bands: [string, string, string]; checkSend: string; faq: string;
  ctaTitle: string; ctaText: string; whatsapp: string; linkedin: string;
  by: string; next: string; back: string; homeTitle: string; homeSub: string; all: string;
  missing: string;
};

const ui: Record<Lang, BlogUi> = {
  en: {
    eyebrow: "Blog", title: "Guides for building a new business",
    sub: "Short, practical articles on venture building, validation, customer research, MVPs and corporate spin-offs. Each one ends with a checklist you can tick.",
    read: "Read the article", minutes: "min read", takeaways: "In short", toc: "In this article",
    checkEyebrow: "Interactive checklist", checkHint: "Tick what is already true for you.", checkCount: "{n} of {t}",
    bands: [
      "Early days. That is normal: this is exactly where a first conversation helps most.",
      "A solid start. The points you left open are the ones to work on next.",
      "Everything ticked. You are ready to talk about the next stage.",
    ],
    checkSend: "Send my result to Lorenzo on WhatsApp", faq: "Common questions",
    ctaTitle: "Talk it through with Lorenzo",
    ctaText: "If this article describes your situation, write to Lorenzo directly. Tell him what you want to build and he will reply in person.",
    whatsapp: "Write on WhatsApp", linkedin: "Connect on LinkedIn",
    by: "By {a}, Cooverly", next: "Read next", back: "All articles",
    homeTitle: "From the blog", homeSub: "Practical guides on the questions that come up before a new business is built.", all: "All articles",
    missing: "This article does not exist or has been moved.",
  },
  it: {
    eyebrow: "Blog", title: "Guide per costruire un nuovo business",
    sub: "Articoli brevi e pratici su venture building, validazione, ricerca sui clienti, MVP e spin-off aziendali. Ognuno finisce con una checklist da spuntare.",
    read: "Leggi l'articolo", minutes: "min di lettura", takeaways: "In breve", toc: "In questo articolo",
    checkEyebrow: "Checklist interattiva", checkHint: "Spunta ciò che per te è già vero.", checkCount: "{n} di {t}",
    bands: [
      "Sei all'inizio. È normale: è proprio qui che una prima conversazione aiuta di più.",
      "Una buona base. I punti rimasti aperti sono quelli su cui lavorare adesso.",
      "Tutto spuntato. Sei pronto a parlare della fase successiva.",
    ],
    checkSend: "Invia il mio risultato a Lorenzo su WhatsApp", faq: "Domande frequenti",
    ctaTitle: "Parlane con Lorenzo",
    ctaText: "Se questo articolo descrive la tua situazione, scrivi direttamente a Lorenzo. Raccontagli cosa vuoi costruire: ti risponde di persona.",
    whatsapp: "Scrivi su WhatsApp", linkedin: "Collegati su LinkedIn",
    by: "Di {a}, Cooverly", next: "Leggi anche", back: "Tutti gli articoli",
    homeTitle: "Dal blog", homeSub: "Guide pratiche sulle domande che arrivano prima di costruire un nuovo business.", all: "Tutti gli articoli",
    missing: "Questo articolo non esiste o è stato spostato.",
  },
  es: {
    eyebrow: "Blog", title: "Guías para construir un nuevo negocio",
    sub: "Artículos breves y prácticos sobre venture building, validación, investigación de clientes, MVP y spin-offs corporativos. Cada uno termina con una lista para marcar.",
    read: "Leer el artículo", minutes: "min de lectura", takeaways: "En resumen", toc: "En este artículo",
    checkEyebrow: "Lista interactiva", checkHint: "Marca lo que ya es cierto en tu caso.", checkCount: "{n} de {t}",
    bands: [
      "Estás al principio. Es normal: justo aquí es donde más ayuda una primera conversación.",
      "Una buena base. Los puntos que quedan abiertos son los siguientes a trabajar.",
      "Todo marcado. Estás listo para hablar de la siguiente fase.",
    ],
    checkSend: "Enviar mi resultado a Lorenzo por WhatsApp", faq: "Preguntas frecuentes",
    ctaTitle: "Háblalo con Lorenzo",
    ctaText: "Si este artículo describe tu situación, escribe directamente a Lorenzo. Cuéntale qué quieres construir y te responderá en persona.",
    whatsapp: "Escribir por WhatsApp", linkedin: "Conectar en LinkedIn",
    by: "Por {a}, Cooverly", next: "Sigue leyendo", back: "Todos los artículos",
    homeTitle: "Del blog", homeSub: "Guías prácticas sobre las preguntas que surgen antes de construir un nuevo negocio.", all: "Todos los artículos",
    missing: "Este artículo no existe o se ha movido.",
  },
};

const en: PostText[] = [
  {
    tag: "Venture building",
    title: "What is a venture builder? How venture building works",
    desc: "A venture builder helps create a new business with a method, a team and shared responsibility. How it works, how it differs from a venture studio, an agency or an accelerator, and when it fits.",
    takeaways: [
      "A venture builder helps create a new business from the inside: research, product, launch and first operations.",
      "It is neither an investor nor an agency: it shares the work and answers for what it agreed to deliver.",
      "It fits when you have an opportunity and resources, but not the time or the team to build it.",
    ],
    sections: [
      { h: "What a venture builder does", p: "A venture builder—also called a venture studio or startup studio—works alongside a founder or a company to turn an opportunity into an operating business. Instead of delivering one piece, such as a website or a strategy document, it covers the whole path: understanding the market, testing demand, designing the first product, launching it with real customers and setting up how the business runs." },
      { h: "Venture builder, venture studio, agency, accelerator", p: "The terms overlap, so look at who does the work and who decides. A classic venture studio generates its own ideas and builds companies of its own. A venture builder working for clients builds the client's business. An agency delivers a defined output and stops there. An accelerator coaches teams that already exist. Cooverly works as a venture development partner: the initiative belongs to the client, who keeps the key decisions." },
      { h: "How venture building works, step by step", p: "Good venture building is staged. First validate: who the customer is, what problem they have and whether they would pay. Then build and launch: the smallest product that can be sold, and a pilot with real customers. Then operate and grow: priorities, metrics and budget reviewed regularly. Each stage ends with a decision to proceed, change direction or stop, so money is committed one stage at a time." },
      { h: "When it makes sense, and when it does not", p: "It makes sense when the opportunity is real but the internal team is busy running the existing business, or when a founder knows the market but has not built and launched a product before. It makes less sense if you only need one specific skill, or if nobody on your side can take decisions: a partner can build, but cannot own the business for you." },
    ],
    checkTitle: "Is a venture builder right for you?",
    check: [
      "I can describe the customer and the problem in two sentences.",
      "Someone on my side can take decisions within days, not months.",
      "A budget is set aside for a first validation stage.",
      "I am ready to change or stop the idea if the evidence says so.",
      "I want a business that runs, not only a product that exists.",
    ],
    faq: [
      { q: "Is a venture builder the same as a venture studio?", a: "The terms are often used interchangeably. In practice, “studio” usually means an organisation that builds its own companies, while “builder” also covers partners that build a business for and with a client." },
      { q: "How long does venture building take?", a: "It depends on the initiative. What matters is that the work is split into stages, each with its own scope, budget and decision, so you never commit to the whole path up front." },
    ],
  },
  {
    tag: "Validation",
    title: "How to validate a business idea before you build it",
    desc: "A practical way to validate a business idea: define the customer and the problem, talk to real buyers, test willingness to pay and decide with evidence before investing in a product.",
    takeaways: [
      "Validation answers one question: will a specific customer pay to solve this problem?",
      "Evidence comes from behaviour—interviews, pre-orders, signed pilots—not from opinions.",
      "The outcome can be proceed, change or stop. All three are useful results.",
    ],
    sections: [
      { h: "Start from the customer and the problem, not the product", p: "Write down who the customer is, what they are trying to get done and what it costs them today when it goes wrong. If you cannot name a specific type of buyer, the idea is still too broad to test. A narrow first segment is easier to reach, easier to learn from and easier to sell to." },
      { h: "Research the market you would enter", p: "Look at how the problem is solved today: competitors, substitutes, spreadsheets, doing nothing. Estimate how many buyers of your chosen type exist and how they purchase. The goal is not a large number for a presentation; it is to know where the first ten customers would come from." },
      { h: "Talk to real buyers and test willingness to pay", p: "Interview people who have the problem and ask what they did in the past, not what they might do in the future. Then test commitment: a waiting list, a letter of intent, a paid pilot, a pre-order. A signal that costs the customer something—time, money or reputation—is worth more than any number of compliments." },
      { h: "Check the numbers and decide", p: "Sketch the revenue and cost model: price hypothesis, cost to win a customer, cost to deliver. It does not need to be precise; it needs to show whether the business can work at all. Then decide: proceed to a first product, change the segment or the offer, or stop. Stopping early is the cheapest result validation can give you." },
    ],
    checkTitle: "How validated is your idea?",
    check: [
      "I can name one specific customer segment.",
      "I have spoken about the problem with several people in that segment.",
      "I know how they solve it today and what it costs them.",
      "Someone has committed something: time, a signed intent or money.",
      "I have a simple model of revenue and costs.",
    ],
    faq: [
      { q: "How long does it take to validate a business idea?", a: "It depends on how easy your customers are to reach. Set a fixed window and a clear decision at the end, rather than researching without a deadline." },
      { q: "Can I validate an idea without building anything?", a: "Often, yes. Conversations, a simple page describing the offer or a manual version of the service can test demand before any product exists." },
    ],
  },
  {
    tag: "Customer discovery",
    title: "Customer discovery: how to run interviews that tell you the truth",
    desc: "Customer discovery and customer validation explained: who to interview, which questions to ask, which to avoid and how to turn conversations into a decision.",
    takeaways: [
      "Customer discovery finds out whether the problem is real; customer validation checks whether people will buy your answer to it.",
      "Ask about past behaviour and concrete facts. Do not pitch.",
      "Patterns across interviews matter more than one enthusiastic answer.",
    ],
    sections: [
      { h: "Customer discovery and customer validation: the difference", p: "Customer discovery is the work of understanding a customer's situation: what they are trying to achieve, what gets in the way and how much it matters. Customer validation comes next: you present a specific offer and see whether people commit to it. Skipping discovery usually means validating a solution to a problem nobody ranked as important." },
      { h: "Who to interview", p: "Choose people who match your first segment and who have dealt with the problem recently. Include those who decide on the purchase, not only those who would use the product: in companies they are often different people. Friends and colleagues are easy to reach but tend to be kind; treat their answers with caution." },
      { h: "Customer discovery questions that work", p: "Good questions are about what already happened. When did you last face this? What did you do? What did it cost? What have you already tried or paid for? Who else was involved? Avoid “Would you use…” and “Do you like…”: they invite polite answers. Do not describe your idea until the end, if at all." },
      { h: "From conversations to a decision", p: "After each interview, note facts separately from opinions. Once you have several, look for repetition: the same problem, the same workaround, the same objection. If the pattern is strong, move to validation with a concrete offer. If every conversation tells a different story, narrow the segment and go again." },
    ],
    checkTitle: "Are your interviews giving you evidence?",
    check: [
      "The people I interview match one defined segment.",
      "I ask about past events, not future intentions.",
      "I speak for less than a third of the conversation.",
      "I write down facts and quotes straight after each interview.",
      "I can state the most common problem in the customer's own words.",
    ],
    faq: [
      { q: "How many customer discovery interviews do I need?", a: "There is no fixed number. Continue until new conversations stop telling you new things about the segment; if answers stay scattered, the segment is probably too broad." },
      { q: "Should I show the product during discovery?", a: "Not at first. Showing a solution early turns the conversation into feedback on your idea instead of facts about their problem." },
    ],
  },
  {
    tag: "MVP",
    title: "MVP development: what to build first and what to leave out",
    desc: "MVP development in plain terms: what a minimum viable product is, how it differs from a prototype, how to decide the scope and how to launch a pilot with real customers.",
    takeaways: [
      "An MVP is the smallest product a real customer can use and pay for, not a small version of everything.",
      "Scope follows the evidence from validation: one customer, one problem, one complete path.",
      "A pilot with a few real customers teaches more than a public launch.",
    ],
    sections: [
      { h: "What an MVP is", p: "A minimum viable product is the first version of a product that delivers the core value to a real customer. “Minimum” is about scope, not quality: the one thing it does must work properly. Its purpose is to learn whether customers use it and pay for it, with as little spent as possible." },
      { h: "MVP vs prototype", p: "A prototype shows how something could work; it is used to test understanding and design, and it can be a clickable mock-up. An MVP is used for real, by real customers, with real consequences. Prototypes come before or during design; the MVP is what you launch in a pilot." },
      { h: "How to decide what goes in", p: "List everything the product could do, then keep only what a customer needs to complete one task from start to finish. Everything else moves to a “later” list, with the reason it was left out. Parts customers never see can be done by hand at first. Agree in writing what is in scope before building begins: it protects the budget and the launch date." },
      { h: "Launch as a pilot, then measure", p: "Start with a small group of customers you can speak to directly. Decide beforehand what you will measure—activation, repeat use, payment—and what result would justify the next investment. After the pilot, review the evidence and choose what to improve, what to drop and whether to scale." },
    ],
    checkTitle: "Is your MVP scope under control?",
    check: [
      "The MVP serves one customer segment and one main task.",
      "There is a written list of what is out of scope for now.",
      "I know which parts can be done by hand at first.",
      "Pilot customers are identified before building ends.",
      "The measures of success are agreed before launch.",
    ],
    faq: [
      { q: "How long does MVP development take?", a: "It depends on the scope. A tightly scoped MVP is faster to build and easier to judge; if the timeline keeps growing, the scope is usually the reason." },
      { q: "Do I need an MVP if customers already said they want it?", a: "Yes: stated interest and actual use are different things. The MVP is where interest turns into behaviour you can measure." },
    ],
  },
  {
    tag: "Corporate ventures",
    title: "Corporate venture building: launching a new business line or spin-off",
    desc: "How established companies and family holdings use corporate venture building to launch a new business line or a spin-off: when to keep it inside, when to separate it and how to govern it.",
    takeaways: [
      "Corporate venture building creates a new business that uses the parent company's strengths without being slowed by its routines.",
      "The first decision is structural: a new line inside the company, or a separate entity.",
      "Clear sponsorship, a separate budget and staged decisions matter more than the idea itself.",
    ],
    sections: [
      { h: "What corporate venture building is", p: "Corporate venture building is how an established company creates a new business—a product, a service or a separate company—outside its current operations. The parent brings what a start-up lacks: customers, sector knowledge, credibility, capital. The new venture brings speed and focus on a single opportunity." },
      { h: "New business line or spin-off", p: "A new business line stays inside the company and shares its brand, systems and people. It suits opportunities close to the core business. A spin-off is a separate entity with its own team and accounts. It suits opportunities that serve different customers, need a different pace or could conflict with the existing business. The legal and tax structure should be defined with qualified advisers in the relevant jurisdiction." },
      { h: "Why internal initiatives stall", p: "Most stall for ordinary reasons: the people assigned still have their old jobs, the budget competes with the core business every quarter, and nobody has the authority to decide quickly. None of these is about the idea. They are solved by a named sponsor, a ring-fenced budget for each stage and a small team dedicated to the venture." },
      { h: "How to govern it", p: "Treat the venture as a sequence of funded stages, each with evidence to produce and a decision at the end: validate, build and launch, operate and grow. The sponsor decides whether to proceed; the venture team—internal, external or mixed—answers for the work. A short decision log keeps choices and reasons visible to the board or the family." },
    ],
    checkTitle: "Is your company ready to build a venture?",
    check: [
      "There is a named sponsor with the authority to decide.",
      "The first stage has its own budget, separate from operations.",
      "At least one person is dedicated to the venture, not borrowed part-time.",
      "We know which company assets the venture can use.",
      "We have agreed what evidence would make us stop.",
    ],
    faq: [
      { q: "Should a new venture use the parent company's brand?", a: "Use it when it helps win the first customers and the offer is consistent with what the brand stands for. Use a separate brand when the venture targets different customers or carries a risk you do not want associated with the parent." },
      { q: "Can a family holding use the same approach?", a: "Yes. The logic is the same: a defined opportunity, a sponsor, staged budgets and decisions based on evidence." },
    ],
  },
];

const it: PostText[] = [
  {
    tag: "Venture building",
    title: "Cos'è un venture builder? Come funziona il venture building",
    desc: "Un venture builder aiuta a creare un nuovo business con un metodo, un team e responsabilità condivise. Come funziona, in cosa è diverso da venture studio, agenzia o acceleratore, e quando ha senso.",
    takeaways: [
      "Un venture builder aiuta a creare un nuovo business dall'interno: ricerca, prodotto, lancio e prime operazioni.",
      "Non è un investitore né un'agenzia: condivide il lavoro e risponde di ciò che ha concordato di consegnare.",
      "Ha senso quando hai un'opportunità e le risorse, ma non il tempo o il team per costruirla.",
    ],
    sections: [
      { h: "Cosa fa un venture builder", p: "Un venture builder, chiamato anche venture studio o startup studio, lavora a fianco di un imprenditore o di un'azienda per trasformare un'opportunità in un business operativo. Invece di consegnare un solo pezzo, come un sito o un documento strategico, copre tutto il percorso: capire il mercato, verificare la domanda, progettare il primo prodotto, lanciarlo con clienti reali e impostare il funzionamento dell'attività." },
      { h: "Venture builder, venture studio, agenzia, acceleratore", p: "I termini si sovrappongono, quindi guarda chi fa il lavoro e chi decide. Un venture studio classico genera idee proprie e costruisce aziende proprie. Un venture builder che lavora per clienti costruisce il business del cliente. Un'agenzia consegna un risultato definito e si ferma lì. Un acceleratore affianca team che esistono già. Cooverly lavora come venture development partner: l'iniziativa è del cliente, che mantiene le decisioni chiave." },
      { h: "Come funziona il venture building, passo per passo", p: "Un buon venture building procede per fasi. Prima si valida: chi è il cliente, che problema ha e se pagherebbe. Poi si costruisce e si lancia: il prodotto più piccolo che si può vendere e un pilota con clienti reali. Poi si gestisce e si cresce: priorità, metriche e budget rivisti con regolarità. Ogni fase finisce con una decisione: procedere, cambiare direzione o fermarsi. Così il denaro si impegna una fase alla volta." },
      { h: "Quando ha senso, e quando no", p: "Ha senso quando l'opportunità è reale ma il team interno è impegnato a gestire l'attività esistente, o quando un imprenditore conosce il mercato ma non ha mai costruito e lanciato un prodotto. Ha meno senso se ti serve una sola competenza specifica, o se dalla tua parte nessuno può decidere: un partner può costruire, ma non può essere il proprietario del business al posto tuo." },
    ],
    checkTitle: "Un venture builder fa al caso tuo?",
    check: [
      "So descrivere il cliente e il problema in due frasi.",
      "Dalla mia parte qualcuno può decidere in giorni, non in mesi.",
      "C'è un budget dedicato a una prima fase di validazione.",
      "Sono pronto a cambiare o fermare l'idea se le prove lo dicono.",
      "Voglio un business che funziona, non solo un prodotto che esiste.",
    ],
    faq: [
      { q: "Venture builder e venture studio sono la stessa cosa?", a: "I termini sono spesso usati come sinonimi. In pratica “studio” indica di solito un'organizzazione che costruisce aziende proprie, mentre “builder” comprende anche i partner che costruiscono un business per e con un cliente." },
      { q: "Quanto dura un percorso di venture building?", a: "Dipende dall'iniziativa. Conta che il lavoro sia diviso in fasi, ognuna con il suo perimetro, il suo budget e la sua decisione, così non ti impegni mai sull'intero percorso in anticipo." },
    ],
  },
  {
    tag: "Validazione",
    title: "Come validare un'idea di business prima di costruirla",
    desc: "Un modo pratico per validare un'idea di business: definire cliente e problema, parlare con acquirenti reali, verificare la disponibilità a pagare e decidere con le prove prima di investire in un prodotto.",
    takeaways: [
      "La validazione risponde a una domanda: un cliente preciso pagherà per risolvere questo problema?",
      "Le prove vengono dai comportamenti (interviste, preordini, piloti firmati), non dalle opinioni.",
      "L'esito può essere procedere, cambiare o fermarsi. Sono tutti e tre risultati utili.",
    ],
    sections: [
      { h: "Parti dal cliente e dal problema, non dal prodotto", p: "Scrivi chi è il cliente, cosa sta cercando di ottenere e quanto gli costa oggi quando va male. Se non riesci a indicare un tipo preciso di acquirente, l'idea è ancora troppo ampia per essere verificata. Un primo segmento ristretto è più facile da raggiungere, da capire e da convincere." },
      { h: "Studia il mercato in cui entreresti", p: "Guarda come il problema viene risolto oggi: concorrenti, alternative, fogli di calcolo, non fare nulla. Stima quanti acquirenti del tipo scelto esistono e come comprano. L'obiettivo non è un numero grande per una presentazione: è sapere da dove arriverebbero i primi dieci clienti." },
      { h: "Parla con acquirenti reali e verifica se pagherebbero", p: "Intervista persone che hanno il problema e chiedi cosa hanno fatto in passato, non cosa farebbero in futuro. Poi verifica l'impegno: una lista d'attesa, una lettera d'intenti, un pilota a pagamento, un preordine. Un segnale che al cliente costa qualcosa (tempo, denaro o reputazione) vale più di qualsiasi complimento." },
      { h: "Controlla i numeri e decidi", p: "Abbozza il modello di ricavi e costi: ipotesi di prezzo, costo per acquisire un cliente, costo per servirlo. Non deve essere preciso: deve mostrare se il business può stare in piedi. Poi decidi: procedere verso un primo prodotto, cambiare segmento o offerta, oppure fermarti. Fermarsi presto è il risultato meno costoso che la validazione possa darti." },
    ],
    checkTitle: "Quanto è validata la tua idea?",
    check: [
      "So indicare un segmento di clienti preciso.",
      "Ho parlato del problema con diverse persone di quel segmento.",
      "So come lo risolvono oggi e quanto gli costa.",
      "Qualcuno ha impegnato qualcosa: tempo, un'intenzione firmata o denaro.",
      "Ho un modello semplice di ricavi e costi.",
    ],
    faq: [
      { q: "Quanto tempo serve per validare un'idea di business?", a: "Dipende da quanto è facile raggiungere i tuoi clienti. Fissa una finestra di tempo e una decisione chiara alla fine, invece di fare ricerca senza scadenza." },
      { q: "Posso validare un'idea senza costruire nulla?", a: "Spesso sì. Conversazioni, una pagina semplice che descrive l'offerta o una versione manuale del servizio possono verificare la domanda prima che esista un prodotto." },
    ],
  },
  {
    tag: "Customer discovery",
    title: "Customer discovery: come fare interviste che dicono la verità",
    desc: "Customer discovery e customer validation spiegate: chi intervistare, quali domande fare, quali evitare e come trasformare le conversazioni in una decisione.",
    takeaways: [
      "La customer discovery scopre se il problema è reale; la customer validation verifica se le persone compreranno la tua risposta.",
      "Chiedi di comportamenti passati e fatti concreti. Non vendere.",
      "Gli schemi che si ripetono tra le interviste contano più di una risposta entusiasta.",
    ],
    sections: [
      { h: "Customer discovery e customer validation: la differenza", p: "La customer discovery è il lavoro di capire la situazione di un cliente: cosa vuole ottenere, cosa lo ostacola e quanto conta per lui. La customer validation viene dopo: presenti un'offerta precisa e guardi se le persone si impegnano. Saltare la discovery di solito significa validare una soluzione a un problema che nessuno considerava importante." },
      { h: "Chi intervistare", p: "Scegli persone che corrispondono al tuo primo segmento e che hanno affrontato il problema di recente. Includi chi decide l'acquisto, non solo chi userebbe il prodotto: nelle aziende spesso sono persone diverse. Amici e colleghi sono facili da raggiungere ma tendono a essere gentili: prendi le loro risposte con cautela." },
      { h: "Le domande di customer discovery che funzionano", p: "Le domande buone riguardano ciò che è già successo. Quando ti è capitato l'ultima volta? Cosa hai fatto? Quanto ti è costato? Cosa hai già provato o pagato? Chi altro era coinvolto? Evita “Lo useresti…” e “Ti piace…”: invitano risposte di cortesia. Non descrivere la tua idea fino alla fine, o non farlo affatto." },
      { h: "Dalle conversazioni alla decisione", p: "Dopo ogni intervista, annota i fatti separati dalle opinioni. Quando ne hai diverse, cerca le ripetizioni: lo stesso problema, lo stesso rimedio, la stessa obiezione. Se lo schema è forte, passa alla validazione con un'offerta concreta. Se ogni conversazione racconta una storia diversa, restringi il segmento e riparti." },
    ],
    checkTitle: "Le tue interviste ti danno prove?",
    check: [
      "Le persone che intervisto appartengono a un segmento definito.",
      "Chiedo di fatti passati, non di intenzioni future.",
      "Parlo per meno di un terzo della conversazione.",
      "Scrivo fatti e frasi subito dopo ogni intervista.",
      "So dire il problema più comune con le parole del cliente.",
    ],
    faq: [
      { q: "Quante interviste di customer discovery servono?", a: "Non c'è un numero fisso. Continua finché le nuove conversazioni smettono di dirti cose nuove sul segmento; se le risposte restano sparse, il segmento è probabilmente troppo ampio." },
      { q: "Devo mostrare il prodotto durante la discovery?", a: "Non all'inizio. Mostrare presto una soluzione trasforma la conversazione in un parere sulla tua idea invece che in fatti sul loro problema." },
    ],
  },
  {
    tag: "MVP",
    title: "Sviluppo MVP: cosa costruire per primo e cosa lasciare fuori",
    desc: "Lo sviluppo di un MVP in parole semplici: cos'è un minimum viable product, in cosa è diverso da un prototipo, come decidere il perimetro e come lanciare un pilota con clienti reali.",
    takeaways: [
      "Un MVP è il prodotto più piccolo che un cliente reale può usare e pagare, non una versione ridotta di tutto.",
      "Il perimetro segue le prove della validazione: un cliente, un problema, un percorso completo.",
      "Un pilota con pochi clienti reali insegna più di un lancio pubblico.",
    ],
    sections: [
      { h: "Cos'è un MVP", p: "Un minimum viable product è la prima versione di un prodotto che porta il valore principale a un cliente reale. “Minimo” riguarda il perimetro, non la qualità: l'unica cosa che fa deve funzionare bene. Serve a capire se i clienti lo usano e lo pagano, spendendo il meno possibile." },
      { h: "MVP e prototipo: la differenza", p: "Un prototipo mostra come qualcosa potrebbe funzionare: serve a verificare comprensione e design, e può essere un modello cliccabile. Un MVP viene usato davvero, da clienti reali, con conseguenze reali. I prototipi arrivano prima o durante la progettazione; l'MVP è ciò che lanci in un pilota." },
      { h: "Come decidere cosa entra", p: "Elenca tutto ciò che il prodotto potrebbe fare, poi tieni solo quello che serve a un cliente per completare un compito dall'inizio alla fine. Il resto va in una lista “dopo”, con il motivo dell'esclusione. Le parti che il cliente non vede all'inizio si possono fare a mano. Metti per iscritto cosa è nel perimetro prima di iniziare a costruire: protegge il budget e la data di lancio." },
      { h: "Lancia come pilota, poi misura", p: "Parti con un piccolo gruppo di clienti con cui puoi parlare direttamente. Decidi prima cosa misurerai (attivazione, uso ripetuto, pagamento) e quale risultato giustificherebbe il prossimo investimento. Dopo il pilota, rivedi le prove e scegli cosa migliorare, cosa eliminare e se scalare." },
    ],
    checkTitle: "Il perimetro del tuo MVP è sotto controllo?",
    check: [
      "L'MVP serve un solo segmento di clienti e un compito principale.",
      "Esiste una lista scritta di ciò che per ora resta fuori.",
      "So quali parti all'inizio si possono fare a mano.",
      "I clienti del pilota sono individuati prima della fine della costruzione.",
      "Le misure di successo sono concordate prima del lancio.",
    ],
    faq: [
      { q: "Quanto dura lo sviluppo di un MVP?", a: "Dipende dal perimetro. Un MVP con un perimetro stretto si costruisce prima e si giudica meglio; se i tempi continuano ad allungarsi, di solito la causa è il perimetro." },
      { q: "Serve un MVP se i clienti hanno già detto che lo vogliono?", a: "Sì: l'interesse dichiarato e l'uso reale sono cose diverse. L'MVP è il punto in cui l'interesse diventa un comportamento misurabile." },
    ],
  },
  {
    tag: "Venture aziendali",
    title: "Corporate venture building: lanciare una nuova linea di business o uno spin-off",
    desc: "Come aziende consolidate e holding familiari usano il corporate venture building per lanciare una nuova linea di business o uno spin-off: quando tenerlo dentro, quando separarlo e come governarlo.",
    takeaways: [
      "Il corporate venture building crea un nuovo business che usa i punti di forza dell'azienda madre senza essere rallentato dalle sue abitudini.",
      "La prima decisione è di struttura: una nuova linea dentro l'azienda o un'entità separata.",
      "Uno sponsor chiaro, un budget separato e decisioni per fasi contano più dell'idea stessa.",
    ],
    sections: [
      { h: "Cos'è il corporate venture building", p: "Il corporate venture building è il modo in cui un'azienda consolidata crea un nuovo business (un prodotto, un servizio o una società separata) fuori dalle sue attività correnti. L'azienda madre porta ciò che a una start-up manca: clienti, conoscenza del settore, credibilità, capitale. La nuova iniziativa porta velocità e attenzione su una sola opportunità." },
      { h: "Nuova linea di business o spin-off", p: "Una nuova linea di business resta dentro l'azienda e ne condivide marchio, sistemi e persone. È adatta a opportunità vicine all'attività principale. Uno spin-off è un'entità separata, con il suo team e i suoi conti. È adatto a opportunità che servono clienti diversi, richiedono un ritmo diverso o potrebbero entrare in conflitto con l'attività esistente. La struttura legale e fiscale va definita con consulenti qualificati nella giurisdizione interessata." },
      { h: "Perché le iniziative interne si fermano", p: "La maggior parte si ferma per motivi ordinari: le persone assegnate hanno ancora il vecchio lavoro, il budget compete ogni trimestre con l'attività principale e nessuno ha l'autorità per decidere in fretta. Nessuno di questi motivi riguarda l'idea. Si risolvono con uno sponsor con nome e cognome, un budget riservato a ogni fase e un piccolo team dedicato all'iniziativa." },
      { h: "Come governarlo", p: "Tratta l'iniziativa come una sequenza di fasi finanziate, ognuna con prove da produrre e una decisione alla fine: validare, costruire e lanciare, gestire e crescere. Lo sponsor decide se procedere; il team dell'iniziativa (interno, esterno o misto) risponde del lavoro. Un breve registro delle decisioni tiene visibili scelte e motivi al consiglio o alla famiglia." },
    ],
    checkTitle: "La tua azienda è pronta a costruire una nuova iniziativa?",
    check: [
      "C'è uno sponsor con nome e cognome e l'autorità per decidere.",
      "La prima fase ha un budget proprio, separato dall'operatività.",
      "Almeno una persona è dedicata all'iniziativa, non prestata part-time.",
      "Sappiamo quali risorse dell'azienda l'iniziativa può usare.",
      "Abbiamo concordato quali prove ci farebbero fermare.",
    ],
    faq: [
      { q: "Una nuova iniziativa deve usare il marchio dell'azienda madre?", a: "Usalo quando aiuta a conquistare i primi clienti e l'offerta è coerente con ciò che il marchio rappresenta. Usa un marchio separato quando l'iniziativa si rivolge a clienti diversi o comporta un rischio che non vuoi associare all'azienda madre." },
      { q: "Una holding familiare può usare lo stesso approccio?", a: "Sì. La logica è la stessa: un'opportunità definita, uno sponsor, budget per fasi e decisioni basate sulle prove." },
    ],
  },
];

const es: PostText[] = [
  {
    tag: "Venture building",
    title: "¿Qué es un venture builder? Cómo funciona el venture building",
    desc: "Un venture builder ayuda a crear un nuevo negocio con un método, un equipo y responsabilidad compartida. Cómo funciona, en qué se diferencia de un venture studio, una agencia o una aceleradora, y cuándo encaja.",
    takeaways: [
      "Un venture builder ayuda a crear un nuevo negocio desde dentro: investigación, producto, lanzamiento y primeras operaciones.",
      "No es un inversor ni una agencia: comparte el trabajo y responde de lo que acordó entregar.",
      "Encaja cuando tienes una oportunidad y recursos, pero no el tiempo o el equipo para construirla.",
    ],
    sections: [
      { h: "Qué hace un venture builder", p: "Un venture builder, también llamado venture studio o startup studio, trabaja junto a un emprendedor o una empresa para convertir una oportunidad en un negocio en funcionamiento. En lugar de entregar una sola pieza, como una web o un documento de estrategia, cubre todo el recorrido: entender el mercado, comprobar la demanda, diseñar el primer producto, lanzarlo con clientes reales y organizar cómo opera el negocio." },
      { h: "Venture builder, venture studio, agencia, aceleradora", p: "Los términos se solapan, así que fíjate en quién hace el trabajo y quién decide. Un venture studio clásico genera sus propias ideas y construye empresas propias. Un venture builder que trabaja para clientes construye el negocio del cliente. Una agencia entrega un resultado definido y se detiene ahí. Una aceleradora acompaña a equipos que ya existen. Cooverly trabaja como venture development partner: la iniciativa es del cliente, que conserva las decisiones clave." },
      { h: "Cómo funciona el venture building, paso a paso", p: "Un buen venture building avanza por fases. Primero se valida: quién es el cliente, qué problema tiene y si pagaría. Después se construye y se lanza: el producto más pequeño que se puede vender y un piloto con clientes reales. Luego se opera y se crece: prioridades, métricas y presupuesto revisados con regularidad. Cada fase termina con una decisión: seguir, cambiar de dirección o parar. Así el dinero se compromete fase a fase." },
      { h: "Cuándo tiene sentido, y cuándo no", p: "Tiene sentido cuando la oportunidad es real pero el equipo interno está ocupado con el negocio actual, o cuando un emprendedor conoce el mercado pero nunca ha construido y lanzado un producto. Tiene menos sentido si solo necesitas una habilidad concreta, o si nadie de tu lado puede decidir: un socio puede construir, pero no puede ser el dueño del negocio por ti." },
    ],
    checkTitle: "¿Un venture builder es para ti?",
    check: [
      "Puedo describir al cliente y el problema en dos frases.",
      "Alguien de mi lado puede decidir en días, no en meses.",
      "Hay un presupuesto reservado para una primera fase de validación.",
      "Estoy dispuesto a cambiar o parar la idea si las pruebas lo indican.",
      "Quiero un negocio que funcione, no solo un producto que exista.",
    ],
    faq: [
      { q: "¿Venture builder y venture studio son lo mismo?", a: "Los términos se usan a menudo como sinónimos. En la práctica, “studio” suele referirse a una organización que construye sus propias empresas, mientras que “builder” también incluye a los socios que construyen un negocio para y con un cliente." },
      { q: "¿Cuánto dura un proceso de venture building?", a: "Depende de la iniciativa. Lo importante es que el trabajo se divida en fases, cada una con su alcance, su presupuesto y su decisión, para que nunca te comprometas con todo el recorrido por adelantado." },
    ],
  },
  {
    tag: "Validación",
    title: "Cómo validar una idea de negocio antes de construirla",
    desc: "Una forma práctica de validar una idea de negocio: definir el cliente y el problema, hablar con compradores reales, comprobar la disposición a pagar y decidir con pruebas antes de invertir en un producto.",
    takeaways: [
      "La validación responde a una pregunta: ¿pagará un cliente concreto por resolver este problema?",
      "Las pruebas vienen del comportamiento (entrevistas, reservas, pilotos firmados), no de las opiniones.",
      "El resultado puede ser seguir, cambiar o parar. Los tres son resultados útiles.",
    ],
    sections: [
      { h: "Empieza por el cliente y el problema, no por el producto", p: "Escribe quién es el cliente, qué intenta conseguir y cuánto le cuesta hoy cuando sale mal. Si no puedes nombrar un tipo concreto de comprador, la idea aún es demasiado amplia para comprobarla. Un primer segmento estrecho es más fácil de alcanzar, de entender y de convencer." },
      { h: "Investiga el mercado en el que entrarías", p: "Mira cómo se resuelve hoy el problema: competidores, alternativas, hojas de cálculo, no hacer nada. Estima cuántos compradores del tipo elegido existen y cómo compran. El objetivo no es una cifra grande para una presentación: es saber de dónde vendrían los diez primeros clientes." },
      { h: "Habla con compradores reales y comprueba si pagarían", p: "Entrevista a personas que tienen el problema y pregunta qué hicieron en el pasado, no qué harían en el futuro. Luego comprueba el compromiso: una lista de espera, una carta de intención, un piloto de pago, una reserva. Una señal que al cliente le cuesta algo (tiempo, dinero o reputación) vale más que cualquier cumplido." },
      { h: "Revisa los números y decide", p: "Esboza el modelo de ingresos y costes: hipótesis de precio, coste de conseguir un cliente, coste de atenderlo. No tiene que ser preciso: tiene que mostrar si el negocio puede sostenerse. Después decide: avanzar hacia un primer producto, cambiar el segmento o la oferta, o parar. Parar pronto es el resultado más barato que puede darte la validación." },
    ],
    checkTitle: "¿Cuánto has validado tu idea?",
    check: [
      "Puedo nombrar un segmento de clientes concreto.",
      "He hablado del problema con varias personas de ese segmento.",
      "Sé cómo lo resuelven hoy y cuánto les cuesta.",
      "Alguien ha comprometido algo: tiempo, una intención firmada o dinero.",
      "Tengo un modelo sencillo de ingresos y costes.",
    ],
    faq: [
      { q: "¿Cuánto se tarda en validar una idea de negocio?", a: "Depende de lo fácil que sea llegar a tus clientes. Fija un plazo y una decisión clara al final, en lugar de investigar sin fecha límite." },
      { q: "¿Puedo validar una idea sin construir nada?", a: "A menudo, sí. Conversaciones, una página sencilla que describa la oferta o una versión manual del servicio pueden comprobar la demanda antes de que exista un producto." },
    ],
  },
  {
    tag: "Customer discovery",
    title: "Customer discovery: cómo hacer entrevistas que te digan la verdad",
    desc: "Customer discovery y customer validation explicadas: a quién entrevistar, qué preguntas hacer, cuáles evitar y cómo convertir las conversaciones en una decisión.",
    takeaways: [
      "El customer discovery averigua si el problema es real; la customer validation comprueba si la gente comprará tu respuesta.",
      "Pregunta por comportamientos pasados y hechos concretos. No vendas.",
      "Los patrones que se repiten entre entrevistas importan más que una respuesta entusiasta.",
    ],
    sections: [
      { h: "Customer discovery y customer validation: la diferencia", p: "El customer discovery es el trabajo de entender la situación de un cliente: qué quiere conseguir, qué se lo impide y cuánto le importa. La customer validation viene después: presentas una oferta concreta y ves si la gente se compromete. Saltarse el discovery suele significar validar una solución a un problema que nadie consideraba importante." },
      { h: "A quién entrevistar", p: "Elige personas que encajen con tu primer segmento y que hayan tenido el problema hace poco. Incluye a quien decide la compra, no solo a quien usaría el producto: en las empresas suelen ser personas distintas. Amigos y colegas son fáciles de alcanzar pero tienden a ser amables: toma sus respuestas con cautela." },
      { h: "Preguntas de customer discovery que funcionan", p: "Las buenas preguntas tratan de lo que ya ocurrió. ¿Cuándo te pasó por última vez? ¿Qué hiciste? ¿Cuánto te costó? ¿Qué has probado o pagado ya? ¿Quién más participó? Evita “¿Lo usarías…?” y “¿Te gusta…?”: invitan a respuestas de cortesía. No describas tu idea hasta el final, o no lo hagas." },
      { h: "De las conversaciones a la decisión", p: "Después de cada entrevista, anota los hechos separados de las opiniones. Cuando tengas varias, busca repeticiones: el mismo problema, el mismo apaño, la misma objeción. Si el patrón es fuerte, pasa a la validación con una oferta concreta. Si cada conversación cuenta una historia distinta, estrecha el segmento y vuelve a empezar." },
    ],
    checkTitle: "¿Tus entrevistas te dan pruebas?",
    check: [
      "Las personas que entrevisto pertenecen a un segmento definido.",
      "Pregunto por hechos pasados, no por intenciones futuras.",
      "Hablo menos de un tercio de la conversación.",
      "Anoto hechos y frases justo después de cada entrevista.",
      "Puedo decir el problema más común con las palabras del cliente.",
    ],
    faq: [
      { q: "¿Cuántas entrevistas de customer discovery necesito?", a: "No hay un número fijo. Continúa hasta que las conversaciones nuevas dejen de contarte cosas nuevas sobre el segmento; si las respuestas siguen dispersas, el segmento probablemente es demasiado amplio." },
      { q: "¿Debo enseñar el producto durante el discovery?", a: "Al principio no. Enseñar pronto una solución convierte la conversación en una opinión sobre tu idea en lugar de hechos sobre su problema." },
    ],
  },
  {
    tag: "MVP",
    title: "Desarrollo de MVP: qué construir primero y qué dejar fuera",
    desc: "El desarrollo de un MVP en palabras claras: qué es un producto mínimo viable, en qué se diferencia de un prototipo, cómo decidir el alcance y cómo lanzar un piloto con clientes reales.",
    takeaways: [
      "Un MVP es el producto más pequeño que un cliente real puede usar y pagar, no una versión reducida de todo.",
      "El alcance sigue las pruebas de la validación: un cliente, un problema, un recorrido completo.",
      "Un piloto con pocos clientes reales enseña más que un lanzamiento público.",
    ],
    sections: [
      { h: "Qué es un MVP", p: "Un producto mínimo viable es la primera versión de un producto que entrega el valor principal a un cliente real. “Mínimo” se refiere al alcance, no a la calidad: lo único que hace debe funcionar bien. Sirve para saber si los clientes lo usan y lo pagan, gastando lo menos posible." },
      { h: "MVP y prototipo: la diferencia", p: "Un prototipo muestra cómo podría funcionar algo: sirve para comprobar la comprensión y el diseño, y puede ser una maqueta en la que se hace clic. Un MVP se usa de verdad, por clientes reales, con consecuencias reales. Los prototipos llegan antes o durante el diseño; el MVP es lo que lanzas en un piloto." },
      { h: "Cómo decidir qué entra", p: "Enumera todo lo que el producto podría hacer y quédate solo con lo que un cliente necesita para completar una tarea de principio a fin. Lo demás pasa a una lista de “después”, con el motivo por el que quedó fuera. Las partes que el cliente no ve pueden hacerse a mano al principio. Deja por escrito qué entra en el alcance antes de empezar a construir: protege el presupuesto y la fecha de lanzamiento." },
      { h: "Lanza como piloto y luego mide", p: "Empieza con un grupo pequeño de clientes con los que puedas hablar directamente. Decide antes qué vas a medir (activación, uso repetido, pago) y qué resultado justificaría la siguiente inversión. Después del piloto, revisa las pruebas y elige qué mejorar, qué eliminar y si escalar." },
    ],
    checkTitle: "¿El alcance de tu MVP está bajo control?",
    check: [
      "El MVP atiende a un solo segmento de clientes y una tarea principal.",
      "Existe una lista escrita de lo que por ahora queda fuera.",
      "Sé qué partes pueden hacerse a mano al principio.",
      "Los clientes del piloto están identificados antes de terminar la construcción.",
      "Las medidas de éxito están acordadas antes del lanzamiento.",
    ],
    faq: [
      { q: "¿Cuánto dura el desarrollo de un MVP?", a: "Depende del alcance. Un MVP con un alcance ajustado se construye antes y se juzga mejor; si los plazos no dejan de crecer, la causa suele ser el alcance." },
      { q: "¿Necesito un MVP si los clientes ya dijeron que lo quieren?", a: "Sí: el interés declarado y el uso real son cosas distintas. El MVP es donde el interés se convierte en un comportamiento que puedes medir." },
    ],
  },
  {
    tag: "Ventures corporativos",
    title: "Corporate venture building: lanzar una nueva línea de negocio o un spin-off",
    desc: "Cómo las empresas consolidadas y los holdings familiares usan el corporate venture building para lanzar una nueva línea de negocio o un spin-off: cuándo mantenerlo dentro, cuándo separarlo y cómo gobernarlo.",
    takeaways: [
      "El corporate venture building crea un nuevo negocio que aprovecha las fortalezas de la empresa matriz sin que sus rutinas lo frenen.",
      "La primera decisión es de estructura: una nueva línea dentro de la empresa o una entidad separada.",
      "Un patrocinador claro, un presupuesto separado y decisiones por fases importan más que la idea en sí.",
    ],
    sections: [
      { h: "Qué es el corporate venture building", p: "El corporate venture building es la forma en que una empresa consolidada crea un nuevo negocio (un producto, un servicio o una sociedad separada) fuera de sus operaciones actuales. La matriz aporta lo que a una start-up le falta: clientes, conocimiento del sector, credibilidad, capital. La nueva iniciativa aporta velocidad y foco en una sola oportunidad." },
      { h: "Nueva línea de negocio o spin-off", p: "Una nueva línea de negocio se queda dentro de la empresa y comparte su marca, sistemas y personas. Encaja con oportunidades cercanas al negocio principal. Un spin-off es una entidad separada, con su equipo y sus cuentas. Encaja con oportunidades que atienden a clientes distintos, necesitan otro ritmo o podrían entrar en conflicto con el negocio actual. La estructura legal y fiscal debe definirse con asesores cualificados en la jurisdicción correspondiente." },
      { h: "Por qué se frenan las iniciativas internas", p: "La mayoría se frena por motivos corrientes: las personas asignadas siguen con su antiguo trabajo, el presupuesto compite cada trimestre con el negocio principal y nadie tiene autoridad para decidir rápido. Ninguno de estos motivos tiene que ver con la idea. Se resuelven con un patrocinador con nombre y apellidos, un presupuesto reservado para cada fase y un equipo pequeño dedicado a la iniciativa." },
      { h: "Cómo gobernarlo", p: "Trata la iniciativa como una secuencia de fases financiadas, cada una con pruebas que producir y una decisión al final: validar, construir y lanzar, operar y crecer. El patrocinador decide si se sigue; el equipo de la iniciativa (interno, externo o mixto) responde del trabajo. Un breve registro de decisiones mantiene visibles las elecciones y sus motivos para el consejo o la familia." },
    ],
    checkTitle: "¿Tu empresa está lista para construir una nueva iniciativa?",
    check: [
      "Hay un patrocinador con nombre y apellidos y autoridad para decidir.",
      "La primera fase tiene su propio presupuesto, separado de la operación.",
      "Al menos una persona está dedicada a la iniciativa, no prestada a tiempo parcial.",
      "Sabemos qué recursos de la empresa puede usar la iniciativa.",
      "Hemos acordado qué pruebas nos harían parar.",
    ],
    faq: [
      { q: "¿Una nueva iniciativa debe usar la marca de la empresa matriz?", a: "Úsala cuando ayude a conseguir los primeros clientes y la oferta sea coherente con lo que la marca representa. Usa una marca separada cuando la iniciativa se dirija a clientes distintos o implique un riesgo que no quieres asociar a la matriz." },
      { q: "¿Un holding familiar puede usar el mismo enfoque?", a: "Sí. La lógica es la misma: una oportunidad definida, un patrocinador, presupuestos por fases y decisiones basadas en pruebas." },
    ],
  },
];

const text: Record<Lang, PostText[]> = { en, it, es };

export type BlogPost = PostText & { slug: string; date: string; minutes: number };

export function blogUi(lang: Lang): BlogUi { return ui[lang]; }

export function getPosts(lang: Lang): BlogPost[] {
  return POSTS.flatMap((m, i) => {
    const t = text[lang][i];
    return t ? [{ ...m, ...t }] : [];
  });
}

export function getPost(lang: Lang, slug: string): BlogPost | undefined {
  return getPosts(lang).find((p) => p.slug === slug);
}

/** Which of the three result messages a checklist score earns: 0 early, 1 partial, 2 complete. */
export function checkBand(done: number, total: number): 0 | 1 | 2 {
  if (total > 0 && done >= total) return 2;
  return done * 2 >= total ? 1 : 0;
}

/** WhatsApp first message from an article: always English, names the article and the score. */
export function blogWhatsappText(enTitle: string, done: number, total: number): string {
  const score = done > 0 ? ` and ticked ${done}/${total} on its checklist` : "";
  return `Hi Lorenzo, I read "${enTitle}" on the Cooverly blog${score}. I'd like to talk about my project.`;
}
