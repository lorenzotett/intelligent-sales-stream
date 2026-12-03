export type Lang = "en" | "es" | "it";

export const CONTACT = {
  email: "lorenzo.tttine@gmail.com",
  phoneDisplay: "+39 378 405 7222",
  phoneHref: "tel:+393784057222",
  whatsapp: "https://wa.me/393784057222",
  whatsappText: "Hi Cooverly, I'd like to talk about a new business project.",
  vat: "10904471215",
} as const;

// Lorenzo's LinkedIn profile, without tracking parameters.
export const LINKEDIN_URL: string = "https://www.linkedin.com/in/lorenzo-tettine";

// WhatsApp opens with an automatic English first message, in every language.
export const WHATSAPP_HREF = `${CONTACT.whatsapp}?text=${encodeURIComponent(CONTACT.whatsappText)}`;

const en = {
  nav: { methodNav: "Method", what: "What we do", how: "How we work", about: "About", quiz: "Quick check", cta: "Tell us about your project", blog: "Blog", menu: "Menu", close: "Close menu", home: "Cooverly home" },
  quiz: {
    eyebrow: "Quick check",
    title: "Is your project ready for its first build?",
    sub: "Five short questions. The result comes straight away—no account, no email, nothing is stored.",
    qLabel: "Question", of: "of",
    back: "Back",
    restart: "Start again",
    questions: [
      { q: "Where is the idea today?", options: [
        { t: "Still just a thought", s: 0 },
        { t: "Talked about with a few people", s: 1 },
        { t: "Researched or tested in some way", s: 2 },
      ]},
      { q: "Do you know who would pay for it?", options: [
        { t: "Not yet", s: 0 },
        { t: "A general sense of it", s: 1 },
        { t: "Yes—I can describe them", s: 2 },
      ]},
      { q: "Has anyone outside your team seen it?", options: [
        { t: "No", s: 0 },
        { t: "Informally, in conversation", s: 1 },
        { t: "Yes, and they gave feedback", s: 2 },
      ]},
      { q: "What would it take to start?", options: [
        { t: "Still unclear", s: 0 },
        { t: "A rough idea of the first step", s: 1 },
        { t: "A defined first scope", s: 2 },
      ]},
      { q: "How do you want to move?", options: [
        { t: "Still deciding", s: 0 },
        { t: "Part-time, alongside what I already have", s: 1 },
        { t: "Ready to commit time and budget", s: 2 },
      ]},
    ],
    resultTitle: "Your result",
    scoreLabel: "Score",
    bands: {
      early: { t: "Early stage", d: "The idea is still forming. The useful next step is validation: who the customer is, which problem is worth paying for, and what the smallest honest test looks like." },
      shaping: { t: "Taking shape", d: "You have real signals. The useful next step is turning them into a working plan: offer, first scope, costs and a route to the first customers." },
      ready: { t: "Ready to move", d: "You know the customer, the offer and the first scope. The useful next step is building and launching, with clear ownership and a review cadence." },
    },
    nextLabel: "Suggested next step",
    next: {
      early: "Talk about validation",
      shaping: "Ask for a working plan",
      ready: "Tell us about your project",
    },
    disclaimer: "This check is a starting point, not a commitment and not a promise about results.",
  },
  descriptor: "Venture Development Partner",
  seo: {"home": {"title": "Cooverly — Venture Building for New Businesses & Spin-offs", "desc": "Venture development partner for founders and companies in Dubai, Switzerland, the US and Europe: we validate, build and launch new businesses and spin-offs."}, "method": {"title": "Our method: market research, validation & MVP — Cooverly", "desc": "Cooverly's seven-step venture method: discovery, market research, customer validation, business model, MVP design, MVP build and pilot launch, then measure and scale."}, "blog": {"title": "Blog: venture building, validation & MVP guides — Cooverly", "desc": "Practical guides from Cooverly on venture building, how to validate a business idea, customer discovery, MVP development and corporate spin-offs."}},
  hero: {
    eyebrow: "New businesses & corporate spin-offs",
    h1a: "Your next business.",
    h1b: "Built with you.",
    sub: "We help entrepreneurs and companies validate, build and launch new businesses—and stay on after launch.",
    cta: "Tell us about your project",
    cta2: "Explore our approach",
    micro: "A first conversation about your idea, priorities and next steps.",
    dossierLabel: "Illustrative project framework",
    dossierTitle: "New venture — working map",
    stages: [
      { k: "Opportunity", d: "Customer, problem, alternatives" },
      { k: "Business model", d: "Offer, pricing, costs" },
      { k: "Product", d: "First scope and roadmap" },
      { k: "Launch", d: "Pilot, channels, tracking" },
      { k: "Growth", d: "Feedback, priorities, reviews" },
    ],
    decision: "Decision point after each stage",
  },
  when: {
    eyebrow: 'When it fits',
    title: "A new opportunity deserves a clear path.",
    intro: "An idea, an existing business or a spin-off: we define what to test, what to build and how to move forward.",
    items: [
      { t: "A new venture", d: "Develop a new business alongside your existing activities." },
      { t: "A new revenue stream", d: "Turn your expertise, customers or distribution into a new offer." },
      { t: "A corporate spin-off", d: "Give a promising initiative its own product, operating model and route to market." },
    ],
    note: "Situations where a collaboration can make sense—not past case studies.",
  },
  caps: {
    eyebrow: "What we do",
    title: "Business, product and market. Working together.",
    outputLabel: "Output",
    rows: [
      { t: "Opportunity & validation", d: "Customer research, market alternatives and commercial experiments.", o: "An evidence-based decision on the opportunity." },
      { t: "Business model & offer", d: "Value proposition, pricing, revenue model and cost assumptions.", o: "A business model to test." },
      { t: "Product & experience", d: "Product scope, customer journeys, prototypes and roadmap.", o: "A clear first product." },
      { t: "Development & delivery", d: "Technical planning, scoped development, integrations and delivery coordination.", o: "A product ready for the agreed launch stage." },
      { t: "Go-to-market & marketing", d: "Positioning, messaging, launch channels, sales materials and acquisition experiments.", o: "A practical route to customers." },
      { t: "Ongoing development", d: "Customer feedback, product priorities, commercial testing and operating reviews.", o: "The next set of decisions and improvements." },
    ],
    footnote: "Development, campaigns and specialist work are scoped and budgeted per project—not included without limits.",
  },
  method: {
    eyebrow: "How we work",
    title: "A clear process. Decisions at every stage.",
    qLabel: "Question", actLabel: "Activities", outLabel: "Deliverable", nextLabel: "Next decision",
    phases: [
      { n: "01", t: "Validate", q: "Is this opportunity worth investing in—and in what form?", a: ["Customer and problem definition", "Interviews and analysis of alternatives", "Pricing and revenue hypotheses"], o: "Opportunity brief with evidence, open assumptions and a first product proposal.", next: "Proceed, adjust or stop." },
      { n: "02", t: "Build & Launch", q: "What is the smallest product that tests what matters?", a: ["Requirements, UX and prototype", "Scoped development and quality checks", "Offer, messaging and pilot launch"], o: "Initial product, essential sales materials and measurement in place.", next: "Expand, refine or rethink the pilot." },
      { n: "03", t: "Operate & Grow", q: "What should we improve, expand, simplify or stop?", a: ["Feedback and metrics review", "Commercial experiments and pricing review", "Budget control and quarterly plan"], o: "Updated roadmap, decision log and operating report.", next: "Set the next quarter's priorities." },
    ],
    cta: "See how we work",
    disclaimer: "Each phase ends with a decision. Launch and growth are goals of the work, not guaranteed outcomes.",
  },
  deliver: {
    eyebrow: "What you receive",
    title: "Clarity you can work with.",
    sub: "Working documents your team can use. This is a typical project brief.",
    label: "Illustrative example — not a client document",
    docTitle: "Project brief · Draft v0.3",
    rows: [
      { k: "Opportunity & target customer", v: "Who has the problem, how they solve it today, why change now." },
      { k: "Assumptions to test", v: "Willingness to pay, channel reach, operational feasibility." },
      { k: "Product scope", v: "What the first version includes—and what it deliberately leaves out." },
      { k: "Responsibilities", v: "Client sponsor, Cooverly role, specialists involved." },
      { k: "Budget categories", v: "Partner fee · development · marketing · tools and infrastructure." },
      { k: "Decision points", v: "What evidence is needed before the next commitment." },
    ],
  },
  after: {
    eyebrow: 'After launch',
    title: "The work continues after launch.",
    text: "Launch is one milestone. We can stay involved to set priorities, test the offer and help your team move forward.",
    items: [
      { t: "Weekly priorities", d: "Align on work, decisions and blockers." },
      { t: "Monthly reviews", d: "Review progress, budget and the metrics that matter." },
      { t: "Quarterly planning", d: "Decide what to improve, expand, simplify or stop." },
    ],
    note: "Scope, team and budget are agreed in a proposal before each engagement.",
  },
  faq: {
    eyebrow: 'FAQ',
    title: "Questions we are often asked",
    items: [
      { q: "Do I need a fully developed idea?", a: "No. An early idea or an observed opportunity is enough to start a conversation. Validation exists to give it shape." },
      { q: "Can you work with our existing team?", a: "Yes. We often work alongside internal people. Who does what is agreed at the start of each phase." },
      { q: "Do you cover the business side as well as product development?", a: "Yes. Business model, offer, product, development coordination and go-to-market are handled in one process." },
      { q: "What happens after launch?", a: "We can continue with weekly priorities, monthly reviews and quarterly planning, within an agreed scope. We can also prepare a handover to your team." },
      { q: "How is the engagement priced?", a: "Cooverly works on a fee basis, defined in a proposal for an explicit scope. Validation can be a first paid engagement on its own." },
      { q: "Who funds development and marketing?", a: "The client. Development, campaigns, infrastructure and specialists have their own budget, kept separate from the partner fee." },
      { q: "Is Cooverly an investor?", a: "No. We do not invest capital or promise funding. Any equity arrangement would be a separate, explicit agreement." },
      { q: "How are ownership and responsibilities defined?", a: "In the applicable agreements: ownership of IP, decision rights and responsibilities are written down before work begins." },
      { q: "Is Cooverly a venture builder or a startup studio?", a: "We do the same building work—validation, business model, product and launch—but as a fee-based partner. We do not invest or take equity by default; ownership is set out in the agreement before work begins." },
    ],
  },
  methodPage: {
    "eyebrow": "The Cooverly method",
    "title": "From idea to market, one evidence-based step at a time.",
    "sub": "Seven steps, three phases. Each step has a clear goal, a defined set of activities, a written deliverable and a decision before money moves to the next one.",
    "phaseNames": [
      "Validate",
      "Build & Launch",
      "Operate & Grow"
    ],
    "stepLabel": "Step",
    "goalLabel": "Goal",
    "doLabel": "What we do",
    "toolsLabel": "Methods & tools",
    "outLabel": "Deliverable",
    "gateLabel": "Decision gate",
    "timeLabel": "Indicative duration",
    "steps": [
      {
        "phase": 0,
        "t": "Discovery & framing",
        "time": "1–2 weeks",
        "goal": "Agree on the problem, the ambition and the constraints before anything is built.",
        "do": [
          "Stakeholder workshop and goals",
          "Map of existing assets: customers, data, distribution, team",
          "List of key assumptions to test",
          "Success criteria and budget envelope"
        ],
        "tools": [
          "Opportunity canvas",
          "Assumption map",
          "Risk register"
        ],
        "out": "Venture brief: problem, target, assumptions, success criteria.",
        "gate": "Is the opportunity worth researching?"
      },
      {
        "phase": 0,
        "t": "Market research",
        "time": "2–3 weeks",
        "goal": "Understand the market, its size and the alternatives customers use today.",
        "do": [
          "Market sizing (TAM / SAM / SOM)",
          "Competitor and substitute analysis",
          "Pricing benchmarks",
          "Trends, regulation and entry barriers"
        ],
        "tools": [
          "Desk research",
          "Competitive matrix",
          "Search and demand data"
        ],
        "out": "Market report with sizing, positioning map and pricing range.",
        "gate": "Is there room for a differentiated offer?"
      },
      {
        "phase": 0,
        "t": "Customer validation",
        "time": "2–4 weeks",
        "goal": "Test the problem and willingness to pay directly with target customers.",
        "do": [
          "15–30 structured customer interviews",
          "Segment and persona definition",
          "Landing page or offer test",
          "Pre-orders, letters of intent or pilot requests"
        ],
        "tools": [
          "Interview script",
          "Jobs-to-be-done",
          "Smoke tests"
        ],
        "out": "Validation report: evidence per assumption, validated segment.",
        "gate": "Proceed, adjust or stop."
      },
      {
        "phase": 1,
        "t": "Business model & offer",
        "time": "1–2 weeks",
        "goal": "Design how the venture creates, delivers and captures value.",
        "do": [
          "Value proposition and offer packaging",
          "Pricing and revenue model",
          "Unit economics and cost assumptions",
          "Channel and partnership plan"
        ],
        "tools": [
          "Business model canvas",
          "Unit economics model",
          "Pricing scenarios"
        ],
        "out": "Business model and 12-month financial assumptions.",
        "gate": "Do the numbers justify an MVP?"
      },
      {
        "phase": 1,
        "t": "MVP design",
        "time": "2–3 weeks",
        "goal": "Define the smallest product that tests the core value with real users.",
        "do": [
          "Feature prioritisation (Must / Should / Later)",
          "User journeys and wireframes",
          "Clickable prototype and usability tests",
          "Technical architecture and build plan"
        ],
        "tools": [
          "MoSCoW",
          "User story map",
          "Prototype testing"
        ],
        "out": "MVP specification, prototype and scoped build plan.",
        "gate": "Is the scope small enough and clear enough to build?"
      },
      {
        "phase": 1,
        "t": "MVP build & pilot launch",
        "time": "6–10 weeks",
        "goal": "Build the MVP, launch it to a first group of customers and start measuring.",
        "do": [
          "Scoped development in short sprints",
          "Quality checks and analytics setup",
          "Launch messaging, sales materials and channels",
          "Pilot with first customers"
        ],
        "tools": [
          "Agile sprints",
          "Product analytics",
          "Launch checklist"
        ],
        "out": "Live MVP, pilot customers and a metrics dashboard.",
        "gate": "Are users getting value? What do the numbers say?"
      },
      {
        "phase": 2,
        "t": "Measure, iterate & scale",
        "time": "Ongoing",
        "goal": "Use real data to improve the product, the offer and the growth channels.",
        "do": [
          "Weekly priorities and monthly metric reviews",
          "Acquisition and conversion experiments",
          "Product iterations based on feedback",
          "Quarterly roadmap and scaling decisions"
        ],
        "tools": [
          "Build–Measure–Learn loop",
          "Cohort and funnel analysis",
          "OKRs"
        ],
        "out": "Updated roadmap, decision log and quarterly report.",
        "gate": "Improve, expand, simplify or stop."
      }
    ],
    "g": {
      "eyebrow": "Visual examples",
      "title": "How the method looks in practice.",
      "note": "Illustrative examples, not data from a real client.",
      "funnelTitle": "Validation funnel",
      "funnelSub": "Assumptions are filtered by evidence before anything is built.",
      "funnel": [
        [
          "Assumptions listed",
          "24"
        ],
        [
          "Tested with customers",
          "14"
        ],
        [
          "Validated",
          "6"
        ],
        [
          "Built into the MVP",
          "4"
        ]
      ],
      "mvpTitle": "MVP scope",
      "mvpSub": "Only what tests the core value goes into the first version.",
      "mvp": [
        [
          "Must have",
          "Core flow, payment, onboarding"
        ],
        [
          "Should have",
          "Notifications, basic reports"
        ],
        [
          "Later",
          "Integrations, advanced settings, mobile app"
        ]
      ],
      "loopTitle": "Build – Measure – Learn",
      "loopSub": "After launch, every cycle ends with a decision.",
      "loop": [
        "Build",
        "Measure",
        "Learn",
        "Decide"
      ],
      "dashTitle": "Pilot dashboard",
      "dashSub": "The few metrics that decide the next step.",
      "dash": [
        [
          "Activation",
          "Week 1 → 8"
        ],
        [
          "Retention",
          "Cohort view"
        ],
        [
          "Conversion",
          "Trial → paid"
        ]
      ]
    },
    "pr": {
      "title": "The principles behind every step",
      "items": [
        [
          "Evidence before investment",
          "No step is funded on opinion alone."
        ],
        [
          "Small, testable scope",
          "We build the minimum needed to learn."
        ],
        [
          "Written decisions",
          "Every gate ends with a documented go, adjust or stop."
        ]
      ]
    },
    "cta": {
      "title": "Want to see where your idea stands?",
      "text": "Tell us about your project and we will tell you which step to start from.",
      "btn": "Tell us about your project"
    }
  },
  guide: {"label": "Jerry", "open": "Open Jerry's menu", "close": "Close", "dismiss": "Hide this tip", "menu": "Where shall I take you?", "mute": "Stop the tips", "unmute": "Show the tips again", "links": {"quiz": "Take the 2-minute check", "method": "See the method, step by step", "contact": "Tell us about your project", "whatsapp": "Write to Lorenzo on WhatsApp"}, "pokes": ["Wheee! Put me anywhere, I always come back.", "Careful, I'm ticklish.", "Nice throw. Now back to your project."], "tips": {"hero": "Hi, I'm Jerry. Scroll down and I'll point out what matters in each part.", "who": "Start here: see if one of these three situations is yours.", "capabilities": "Six services. Look at the last line of each card: that is what you actually receive.", "quiz": "Five questions, two minutes. I will tell you how ready your project is.", "film": "Keep scrolling, the next part is the important one.", "method": "Three phases. Each one ends with a clear decision, so you never pay for the next step blind.", "investment": "An example of the working brief you receive: this is its structure, not a client document.", "after": "Launch is not the end: here is what we keep doing afterwards.", "faq": "Short answers to the questions we hear most. Tap one to open it.", "closing": "That's the tour. If it sounds like your case, tell us about your project.", "approach": "This page shows how the work is organised, phase by phase.", "methodPage": "Seven steps in three phases. Click a number at the top to jump straight to that step.", "about": "Who is behind Cooverly and the rules we work by.", "contact": "Two short steps and your message is ready. You can also write on WhatsApp.", "privacy": "How your data is handled, in plain words.", "blog": "Short guides on how a new business gets built. Tick the checklist in each one and see where you stand."}},
  films: {
    a: { k: 'Validate', t: 'Every piece in place before you build.' },
    b: { k: 'Build & grow', t: 'One step at a time, each one a decision.' },
  },
  markets: {
    label: 'Working remotely with clients in',
    list: ["Dubai & UAE", "Cayman Islands", "Switzerland", "Singapore", "Luxembourg", "Monaco", "United States", "United Kingdom", "Europe"],
  },
  closing: {
    title: "What would you like to build next?",
    text: "Tell us what you have in mind. We will explore the opportunity, the resources it may need and whether Cooverly is the right partner.",
    cta: "Tell us about your project",
  },
  approach: {
    metaTitle: "How we work: validate, build, launch — Cooverly",
    metaDesc: "Cooverly's approach: three phases, clear decisions, separated budgets and defined responsibilities for new businesses and spin-offs.",
    eyebrow: "Approach",
    title: "How we work with you",
    sub: "A structured way to move a new opportunity from first idea to an operating business—with decisions, budgets and responsibilities that are clear from the start.",
    phasesTitle: "What each phase delivers",
    decideTitle: "Who decides",
    decide: "The client sponsor owns the key decisions: whether to proceed, what to fund and when to launch. Cooverly prepares the evidence, the options and a recommendation, and is accountable for the work it has agreed to do.",
    coordTitle: "How work is coordinated",
    coord: ["A shared plan with owners and deadlines for each workstream.", "One point of contact on each side.", "A decision log so choices and reasons stay visible.", "Specialists brought in only where the project needs them, with agreed scope."],
    agendaTitle: "Example monthly agenda",
    agendaLabel: "Illustrative — adapted to each project",
    agenda: [
      { w: "Week 1", t: "Monthly review: progress, metrics, budget against plan." },
      { w: "Week 2", t: "Customer feedback session and product priorities." },
      { w: "Week 3", t: "Commercial experiment review and offer adjustments." },
      { w: "Week 4", t: "Supplier coordination and next-month plan." },
    ],
    budgetTitle: "Separate budgets",
    budgetIntro: "Every proposal distinguishes three things:",
    budget: [
      { t: "Direction & coordination", d: "Cooverly's fee for leading the process, decisions and coordination." },
      { t: "Direct execution (if included)", d: "Specific work Cooverly performs itself, listed explicitly in the proposal." },
      { t: "Separately funded delivery", d: "Development, campaigns, infrastructure, staff and specialists, budgeted on their own." },
    ],
    respTitle: "Responsibilities",
    respCoolabel: "Cooverly",
    respClientLabel: "Client",
    respCoo: ["Structure the process and the plan", "Prepare evidence and recommendations", "Coordinate agreed work and specialists", "Report on progress, budget and risks"],
    respClient: ["Appoint a sponsor with decision rights", "Approve scope and budgets", "Provide access to customers, data and team", "Own the business and its results"],
    afterTitle: "After launch",
    after: "The partnership can continue on an agreed cadence, be resized as the business matures, or move to a documented handover to your team. Timelines depend on the project, resources and constraints, so we do not publish universal durations.",
  },
  about: {
    metaTitle: "About Cooverly — Venture Development Partner",
    metaDesc: "Cooverly brings business planning, product development and go-to-market work into one coordinated process for new businesses.",
    eyebrow: "About",
    title: "One process for business, product and market.",
    p1: "Cooverly brings business planning, product development and go-to-market work into one coordinated process. We work with entrepreneurs and established companies that want to turn a new opportunity into a business they can test, launch and develop.",
    p2: "Our initial focus is on initiatives that are digital or have a significant digital component: software, platforms, new services and new business lines.",
    p3: "We pick the tools the project needs—business, product and market work first, technology where it earns its place.",
    contactLabel: "Your point of contact",
    name: "Lorenzo",
    quote: "I enjoy working with entrepreneurs who have something new in mind—helping them give the idea a clear shape and move it forward.",
    principlesTitle: "How we approach the work",
    principles: [
      { t: "Evidence before commitment", d: "Each phase earns the next. Stopping or changing direction is a valid outcome." },
      { t: "Explicit roles", d: "What we do directly, what we coordinate and which specialists are involved is stated per project." },
      { t: "Honest scope", d: "No unlimited packages. Capacity and budgets are agreed in writing." },
    ],
  },
  contact: {
    metaTitle: "Tell us about your project — Cooverly",
    metaDesc: "Share a short overview of the new business, product or spin-off you would like to build with Cooverly.",
    eyebrow: "Contact",
    title: "Tell us about your project",
    sub: "Share a short overview of what you would like to build. It can be an early idea or a project already under way.",
    otherTitle: "Other ways to reach us",
    emailLabel: "Email", phoneLabel: "Phone", waLabel: "WhatsApp", waAction: "Message on WhatsApp",
    waText: "Hi Cooverly, I'd like to talk about a new business project.",
    emailSubject: "New project overview",
    intl: "Working internationally, remotely and in person where the project requires.",
  },
  form: {
    step: "Step", of: "of",
    s1: "The project", s2: "About you",
    typeLabel: "Type of initiative",
    types: { new_business: "New business", new_product: "New product or service", spin_off: "Corporate spin-off", existing: "Existing project to develop" },
    stageLabel: "Current stage",
    stages: { exploring: "Exploring", validating: "Validating", preparing: "Preparing to build", launched: "Already launched" },
    descLabel: "Short description",
    descHelp: "In a few sentences: what you want to build, for whom, and where you are today. 30–1500 characters.",
    nameLabel: "Name", emailLabel: "Email", companyLabel: "Company or website", optional: "optional",
    timingLabel: "Timing",
    timings: { "": "Select…", now: "Within 3 months", soon: "3–6 months", later: "Later this year", unsure: "Not sure yet" },
    budgetLabel: "Indicative total budget, next 12 months",
    budgetHelp: "The overall budget for the initiative, including partner fee and delivery costs. It helps us understand the project—it is not a Cooverly price list.",
    budgets: { "": "Select…", tbd: "To be defined", lt100: "Under €100k", "100-250": "€100k–€250k", "250-500": "€250k–€500k", "500plus": "€500k+" },
    micro: "A short overview is enough. Please avoid sharing confidential information at this stage.",
    privacyPre: "We use these details only to reply to you. See our", privacyLink: "privacy policy",
    next: "Continue", back: "Back",
    submit: "Email us about your project",
    submitHelp: "This opens your email app with the overview ready to send to lorenzo.tttine@gmail.com.",
    sentTitle: "Your email is ready",
    sentBody: "Your email app should have opened with your overview. Once you press send there, we will receive it and get back to you.",
    sentFallback: "If nothing opened, write to us directly at",
    edit: "Edit overview",
    errors: { type: "Choose the type of initiative.", stage: "Choose the current stage.", descShort: "Please write at least 30 characters.", descLong: "Please keep it under 1500 characters.", name: "Please enter your name.", email: "Please enter a valid email address." },
    errorSummary: "Please check the highlighted fields.",
  },
  footer: {
    tagline: "Validating, building and launching new businesses with entrepreneurs and established companies.",
    pages: "Pages", contact: "Contact", legal: "Legal", privacy: "Privacy policy", vat: "VAT", rights: "All rights reserved.",
  },
  cookies: {
    title: "Cookies on this site",
    body: "We use only technical storage needed for the site to work and to remember your language. No advertising trackers.",
    accept: "Accept", reject: "Only essential", manage: "Privacy policy",
  },
  privacy: {
    metaTitle: "Privacy policy — Cooverly",
    metaDesc: "How Cooverly handles personal data shared through cooverly.com and project enquiries.",
    title: "Privacy policy", back: "Back to home", updated: "Last updated",
    intro: "This policy explains how Cooverly handles the information you share through cooverly.com.",
    sections: [
      { h: "Data controller", p: "Cooverly, VAT 10904471215. Contact: lorenzo.tttine@gmail.com." },
      { h: "What we collect", p: "Only what you choose to send us by email, phone or WhatsApp—typically your name, email, company and a short project overview. The project form on this site does not store data: it prepares an email that you send from your own email app." },
      { h: "Why we use it", p: "To reply to your enquiry and, if you wish, to discuss a possible collaboration (pre-contractual steps and legitimate interest). We do not use it for marketing without separate consent." },
      { h: "Retention", p: "Enquiries are kept for as long as needed to handle the conversation and any resulting agreement, then deleted or anonymised." },
      { h: "Cookies and storage", p: "The site uses browser storage to remember your language and your cookie choice. We do not use advertising or third-party tracking cookies." },
      { h: "Your rights", p: "Under the GDPR you can request access, correction, deletion, restriction or portability of your data and object to its processing by writing to lorenzo.tttine@gmail.com. You may also complain to your data protection authority." },
    ],
  },
  notFound: { title: "Page not found", body: "The page you are looking for does not exist or has moved.", cta: "Go to homepage" },
};

export type SiteCopy = typeof en;

const it: SiteCopy = {
  nav: { methodNav: "Metodo", what: "Cosa facciamo", how: "Come lavoriamo", about: "Chi siamo", quiz: "Verifica rapida", cta: "Parliamo del tuo progetto", blog: "Blog", menu: "Menu", close: "Chiudi menu", home: "Home Cooverly" },
  quiz: {
    eyebrow: "Verifica rapida",
    title: "Il tuo progetto è pronto per il primo build?",
    sub: "Cinque domande brevi. Il risultato arriva subito—nessun account, nessuna email, niente viene salvato.",
    qLabel: "Domanda", of: "di",
    back: "Indietro",
    restart: "Ricomincia",
    questions: [
      { q: "Dov'è l'idea oggi?", options: [
        { t: "Ancora solo un'ipotesi", s: 0 },
        { t: "Ne ho parlato con alcune persone", s: 1 },
        { t: "L'ho già studiata o testata", s: 2 },
      ]},
      { q: "Sai chi pagherebbe?", options: [
        { t: "Non ancora", s: 0 },
        { t: "Ho un'idea generale", s: 1 },
        { t: "Sì, so descriverli", s: 2 },
      ]},
      { q: "L'ha vista qualcuno fuori dal tuo team?", options: [
        { t: "No", s: 0 },
        { t: "Sì, ma in modo informale", s: 1 },
        { t: "Sì, e ha dato un feedback", s: 2 },
      ]},
      { q: "Cosa servirebbe per iniziare?", options: [
        { t: "Non è ancora chiaro", s: 0 },
        { t: "Ho un'idea del primo passo", s: 1 },
        { t: "Ho già un primo ambito definito", s: 2 },
      ]},
      { q: "Come vuoi muoverti?", options: [
        { t: "Devo ancora decidere", s: 0 },
        { t: "Part-time, insieme a quello che ho", s: 1 },
        { t: "Pronto a dedicarci tempo e budget", s: 2 },
      ]},
    ],
    resultTitle: "Il tuo risultato",
    scoreLabel: "Punteggio",
    bands: {
      early: { t: "Fase iniziale", d: "L'idea è ancora in formazione. Il passo utile è la validazione: chi è il cliente, quale problema vale la pena far pagare e qual è il test più onesto e piccolo." },
      shaping: { t: "Prende forma", d: "Hai segnali reali. Il passo utile è trasformarli in un piano di lavoro: offerta, primo ambito, costi e una strada verso i primi clienti." },
      ready: { t: "Pronto a partire", d: "Conosci cliente, offerta e primo ambito. Il passo utile è costruire e lanciare, con ruoli chiari e un ritmo di verifica." },
    },
    nextLabel: "Prossimo passo suggerito",
    next: {
      early: "Parliamo di una validazione",
      shaping: "Chiedi un piano di lavoro",
      ready: "Raccontaci il tuo progetto",
    },
    disclaimer: "Questa verifica è un punto di partenza, non un impegno e non una promessa di risultati.",
  },
  descriptor: "Venture Development Partner",
  seo: {"home": {"title": "Cooverly — Venture building per nuove imprese e spin-off aziendali", "desc": "Partner di sviluppo per imprenditori e aziende: validiamo, costruiamo e lanciamo nuove attività, prodotti digitali e spin-off aziendali, lavorando da remoto."}, "method": {"title": "Il nostro metodo: ricerca di mercato, validazione e MVP — Cooverly", "desc": "Sette passaggi in tre fasi: dalla ricerca di mercato alla validazione con i clienti, dal modello di business all’MVP, fino al lancio pilota e alla crescita."}, "blog": {"title": "Blog: guide su venture building, validazione e MVP — Cooverly", "desc": "Guide pratiche di Cooverly su venture building, come validare un’idea di business, customer discovery, sviluppo di un MVP e spin-off aziendali."}},
  hero: {
    eyebrow: "Nuovi business e spin-off aziendali",
    h1a: "Diamo forma al tuo",
    h1b: "prossimo business.",
    sub: "Aiutiamo imprenditori e aziende a validare, costruire e lanciare nuove attività, e restiamo anche dopo il lancio.",
    cta: "Parliamo del tuo progetto",
    cta2: "Scopri come lavoriamo",
    micro: "Una prima conversazione su idea, priorità e prossimi passi.",
    dossierLabel: "Schema di progetto illustrativo",
    dossierTitle: "Nuova iniziativa — mappa di lavoro",
    stages: [
      { k: "Opportunità", d: "Cliente, problema, alternative" },
      { k: "Modello di business", d: "Offerta, prezzi, costi" },
      { k: "Prodotto", d: "Primo perimetro e roadmap" },
      { k: "Lancio", d: "Pilota, canali, misurazione" },
      { k: "Crescita", d: "Feedback, priorità, revisioni" },
    ],
    decision: "Punto di decisione dopo ogni fase",
  },
  when: {
    eyebrow: 'Quando ha senso',
    title: "Una nuova opportunità merita un percorso chiaro.",
    intro: "Un’idea, un’attività esistente o uno spin-off: definiamo cosa verificare, cosa costruire e come andare avanti.",
    items: [
      { t: "Una nuova attività", d: "Sviluppare un nuovo business accanto a quello che già fai." },
      { t: "Una nuova fonte di ricavi", d: "Trasformare competenze, clienti o distribuzione in una nuova offerta." },
      { t: "Uno spin-off aziendale", d: "Dare a un’iniziativa promettente prodotto, modello operativo e accesso al mercato propri." },
    ],
    note: "Situazioni in cui una collaborazione può avere senso—non casi già realizzati.",
  },
  caps: {
    eyebrow: "Cosa facciamo",
    title: "Business, prodotto e mercato. Insieme.",
    outputLabel: "Output",
    rows: [
      { t: "Opportunità e validazione", d: "Ricerca sui clienti, alternative di mercato ed esperimenti commerciali.", o: "Una decisione sull’opportunità basata su evidenze." },
      { t: "Modello di business e offerta", d: "Proposta di valore, prezzi, modello di ricavi e ipotesi di costo.", o: "Un modello di business da verificare." },
      { t: "Prodotto ed esperienza", d: "Perimetro del prodotto, percorsi del cliente, prototipi e roadmap.", o: "Un primo prodotto ben definito." },
      { t: "Sviluppo e realizzazione", d: "Pianificazione tecnica, sviluppo concordato, integrazioni e coordinamento.", o: "Un prodotto pronto per la fase di lancio concordata." },
      { t: "Lancio sul mercato e marketing", d: "Posizionamento, messaggi, canali di lancio, materiali di vendita ed esperimenti di acquisizione.", o: "Una strada concreta verso i clienti." },
      { t: "Sviluppo continuativo", d: "Feedback dei clienti, priorità di prodotto, test commerciali e revisioni operative.", o: "Le prossime decisioni e i miglioramenti da fare." },
    ],
    footnote: "Sviluppo, campagne e lavoro specialistico sono definiti e budgettati per progetto—mai inclusi senza limiti.",
  },
  method: {
    eyebrow: "Come lavoriamo",
    title: "Un processo chiaro. Una decisione a ogni fase.",
    qLabel: "Domanda", actLabel: "Attività", outLabel: "Deliverable", nextLabel: "Decisione successiva",
    phases: [
      { n: "01", t: "Validate", q: "Vale la pena investire in questa opportunità, e in quale forma?", a: ["Definizione di cliente e problema", "Interviste e analisi delle alternative", "Ipotesi di prezzo e di ricavi"], o: "Brief dell’opportunità con evidenze, ipotesi aperte e prima proposta di prodotto.", next: "Proseguire, modificare o fermarsi." },
      { n: "02", t: "Build & Launch", q: "Qual è il prodotto minimo che verifica ciò che conta?", a: ["Requisiti, UX e prototipo", "Sviluppo concordato e controlli di qualità", "Offerta, messaggi e lancio pilota"], o: "Prodotto iniziale, materiali commerciali essenziali e misurazione attiva.", next: "Estendere, rifinire o ripensare il pilota." },
      { n: "03", t: "Operate & Grow", q: "Cosa migliorare, ampliare, semplificare o fermare?", a: ["Lettura di feedback e metriche", "Esperimenti commerciali e revisione prezzi", "Controllo del budget e piano trimestrale"], o: "Roadmap aggiornata, registro delle decisioni e report operativo.", next: "Fissare le priorità del trimestre successivo." },
    ],
    cta: "Scopri come lavoriamo",
    disclaimer: "Ogni fase si chiude con una decisione. Lancio e crescita sono obiettivi del lavoro, non risultati garantiti.",
  },
  deliver: {
    eyebrow: "Cosa ricevi",
    title: "Chiarezza su cui lavorare.",
    sub: "Documenti operativi che il tuo team può usare. Ecco un tipico brief di progetto.",
    label: "Esempio illustrativo — non è un documento di un cliente",
    docTitle: "Brief di progetto · Bozza v0.3",
    rows: [
      { k: "Opportunità e cliente target", v: "Chi ha il problema, come lo risolve oggi, perché cambiare ora." },
      { k: "Ipotesi da verificare", v: "Disponibilità a pagare, raggiungibilità dei canali, fattibilità operativa." },
      { k: "Perimetro del prodotto", v: "Cosa include la prima versione—e cosa lascia fuori di proposito." },
      { k: "Responsabilità", v: "Sponsor del cliente, ruolo di Cooverly, specialisti coinvolti." },
      { k: "Categorie di budget", v: "Compenso partner · sviluppo · marketing · strumenti e infrastruttura." },
      { k: "Punti di decisione", v: "Quali evidenze servono prima del prossimo impegno." },
    ],
  },
  after: {
    eyebrow: 'Dopo il lancio',
    title: "Il lavoro continua dopo il lancio.",
    text: "Il lancio è una tappa. Possiamo restare al tuo fianco per definire le priorità, verificare l’offerta e aiutare il tuo team ad andare avanti.",
    items: [
      { t: "Priorità settimanali", d: "Allineamento su lavoro, decisioni e ostacoli." },
      { t: "Revisioni mensili", d: "Avanzamento, budget e metriche che contano." },
      { t: "Pianificazione trimestrale", d: "Decidere cosa migliorare, ampliare, semplificare o fermare." },
    ],
    note: "Perimetro, team e budget sono concordati in una proposta prima di ogni incarico.",
  },
  faq: {
    eyebrow: 'Domande frequenti',
    title: "Domande frequenti",
    items: [
      { q: "Serve un’idea già completa?", a: "No. Un’idea iniziale o un’opportunità osservata bastano per iniziare a parlarne. La validazione serve proprio a darle forma." },
      { q: "Potete lavorare con il nostro team?", a: "Sì. Lavoriamo spesso accanto a persone interne. Chi fa cosa viene concordato all’inizio di ogni fase." },
      { q: "Vi occupate anche della parte di business, oltre allo sviluppo del prodotto?", a: "Sì. Modello di business, offerta, prodotto, coordinamento dello sviluppo e lancio sul mercato sono gestiti in un unico processo." },
      { q: "Cosa succede dopo il lancio?", a: "Possiamo proseguire con priorità settimanali, revisioni mensili e pianificazione trimestrale, entro un perimetro concordato. Oppure preparare il passaggio di consegne al tuo team." },
      { q: "Come viene definito il compenso?", a: "Cooverly lavora a fee, definita in una proposta per un perimetro esplicito. La validazione può essere un primo incarico a pagamento a sé stante." },
      { q: "Chi finanzia sviluppo e marketing?", a: "Il cliente. Sviluppo, campagne, infrastruttura e specialisti hanno un budget proprio, separato dal compenso del partner." },
      { q: "Cooverly è un investitore?", a: "No. Non investiamo capitale né promettiamo finanziamenti. Eventuali accordi di equity sarebbero un accordo separato ed esplicito." },
      { q: "Come si definiscono proprietà e responsabilità?", a: "Negli accordi applicabili: proprietà intellettuale, diritti decisionali e responsabilità sono messi per iscritto prima di iniziare." },
      { q: "Cooverly è un venture builder o uno startup studio?", a: "Facciamo lo stesso lavoro di costruzione—validazione, modello di business, prodotto e lancio—ma come partner a compenso. Non investiamo e non prendiamo quote di default; la proprietà è definita nell’accordo prima di iniziare." },
    ],
  },
  methodPage: {
    "eyebrow": "Il metodo Cooverly",
    "title": "Dall'idea al mercato, un passo verificato alla volta.",
    "sub": "Sette step, tre fasi. Ogni step ha un obiettivo chiaro, attività definite, un documento consegnato e una decisione prima di investire nello step successivo.",
    "phaseNames": [
      "Validare",
      "Costruire e lanciare",
      "Gestire e crescere"
    ],
    "stepLabel": "Step",
    "goalLabel": "Obiettivo",
    "doLabel": "Cosa facciamo",
    "toolsLabel": "Metodi e strumenti",
    "outLabel": "Consegna",
    "gateLabel": "Punto di decisione",
    "timeLabel": "Durata indicativa",
    "steps": [
      {
        "phase": 0,
        "t": "Discovery e inquadramento",
        "time": "1–2 settimane",
        "goal": "Allinearsi su problema, ambizione e vincoli prima di costruire qualsiasi cosa.",
        "do": [
          "Workshop con i referenti e obiettivi",
          "Mappa degli asset esistenti: clienti, dati, distribuzione, team",
          "Elenco delle ipotesi chiave da testare",
          "Criteri di successo e budget di riferimento"
        ],
        "tools": [
          "Opportunity canvas",
          "Mappa delle ipotesi",
          "Registro dei rischi"
        ],
        "out": "Venture brief: problema, target, ipotesi, criteri di successo.",
        "gate": "Vale la pena studiare l'opportunità?"
      },
      {
        "phase": 0,
        "t": "Ricerca di mercato",
        "time": "2–3 settimane",
        "goal": "Capire il mercato, le sue dimensioni e le alternative che i clienti usano oggi.",
        "do": [
          "Dimensionamento del mercato (TAM / SAM / SOM)",
          "Analisi di concorrenti e sostituti",
          "Benchmark di prezzo",
          "Trend, normative e barriere d'ingresso"
        ],
        "tools": [
          "Desk research",
          "Matrice competitiva",
          "Dati di ricerca e domanda"
        ],
        "out": "Report di mercato con dimensionamento, mappa di posizionamento e range di prezzo.",
        "gate": "C'è spazio per un'offerta differenziata?"
      },
      {
        "phase": 0,
        "t": "Validazione con i clienti",
        "time": "2–4 settimane",
        "goal": "Testare il problema e la disponibilità a pagare direttamente con i clienti target.",
        "do": [
          "15–30 interviste strutturate",
          "Definizione di segmenti e persona",
          "Test con landing page o offerta",
          "Preordini, lettere d'intenti o richieste di pilota"
        ],
        "tools": [
          "Traccia di intervista",
          "Jobs-to-be-done",
          "Smoke test"
        ],
        "out": "Report di validazione: evidenze per ogni ipotesi, segmento validato.",
        "gate": "Procedere, correggere o fermarsi."
      },
      {
        "phase": 1,
        "t": "Modello di business e offerta",
        "time": "1–2 settimane",
        "goal": "Progettare come il business crea, consegna e cattura valore.",
        "do": [
          "Proposta di valore e struttura dell'offerta",
          "Prezzi e modello di ricavo",
          "Unit economics e ipotesi di costo",
          "Piano di canali e partnership"
        ],
        "tools": [
          "Business model canvas",
          "Modello di unit economics",
          "Scenari di prezzo"
        ],
        "out": "Modello di business e ipotesi finanziarie a 12 mesi.",
        "gate": "I numeri giustificano un MVP?"
      },
      {
        "phase": 1,
        "t": "Progettazione MVP",
        "time": "2–3 settimane",
        "goal": "Definire il prodotto minimo che testa il valore centrale con utenti reali.",
        "do": [
          "Priorità delle funzioni (Must / Should / Later)",
          "Percorsi utente e wireframe",
          "Prototipo cliccabile e test di usabilità",
          "Architettura tecnica e piano di sviluppo"
        ],
        "tools": [
          "MoSCoW",
          "User story map",
          "Test del prototipo"
        ],
        "out": "Specifica MVP, prototipo e piano di sviluppo con perimetro definito.",
        "gate": "Il perimetro è abbastanza piccolo e chiaro da costruire?"
      },
      {
        "phase": 1,
        "t": "Sviluppo MVP e lancio pilota",
        "time": "6–10 settimane",
        "goal": "Costruire l'MVP, lanciarlo a un primo gruppo di clienti e iniziare a misurare.",
        "do": [
          "Sviluppo in sprint brevi",
          "Controlli di qualità e analytics",
          "Messaggi di lancio, materiali di vendita e canali",
          "Pilota con i primi clienti"
        ],
        "tools": [
          "Sprint agili",
          "Product analytics",
          "Checklist di lancio"
        ],
        "out": "MVP online, primi clienti pilota e dashboard delle metriche.",
        "gate": "Gli utenti trovano valore? Cosa dicono i numeri?"
      },
      {
        "phase": 2,
        "t": "Misurare, iterare e scalare",
        "time": "Continuativo",
        "goal": "Usare dati reali per migliorare prodotto, offerta e canali di crescita.",
        "do": [
          "Priorità settimanali e revisione mensile delle metriche",
          "Esperimenti di acquisizione e conversione",
          "Iterazioni di prodotto dai feedback",
          "Roadmap trimestrale e decisioni di crescita"
        ],
        "tools": [
          "Ciclo Build–Measure–Learn",
          "Analisi di coorti e funnel",
          "OKR"
        ],
        "out": "Roadmap aggiornata, registro delle decisioni e report trimestrale.",
        "gate": "Migliorare, espandere, semplificare o fermarsi."
      }
    ],
    "g": {
      "eyebrow": "Esempi visivi",
      "title": "Come appare il metodo nella pratica.",
      "note": "Esempi illustrativi, non dati di un cliente reale.",
      "funnelTitle": "Funnel di validazione",
      "funnelSub": "Le ipotesi vengono filtrate dalle evidenze prima di costruire.",
      "funnel": [
        [
          "Ipotesi elencate",
          "24"
        ],
        [
          "Testate con i clienti",
          "14"
        ],
        [
          "Validate",
          "6"
        ],
        [
          "Incluse nell'MVP",
          "4"
        ]
      ],
      "mvpTitle": "Perimetro dell'MVP",
      "mvpSub": "Nella prima versione entra solo ciò che testa il valore centrale.",
      "mvp": [
        [
          "Indispensabile",
          "Flusso principale, pagamento, onboarding"
        ],
        [
          "Utile",
          "Notifiche, report di base"
        ],
        [
          "Dopo",
          "Integrazioni, impostazioni avanzate, app mobile"
        ]
      ],
      "loopTitle": "Costruire – Misurare – Imparare",
      "loopSub": "Dopo il lancio, ogni ciclo termina con una decisione.",
      "loop": [
        "Costruire",
        "Misurare",
        "Imparare",
        "Decidere"
      ],
      "dashTitle": "Dashboard del pilota",
      "dashSub": "Le poche metriche che decidono il passo successivo.",
      "dash": [
        [
          "Attivazione",
          "Settimana 1 → 8"
        ],
        [
          "Retention",
          "Vista per coorti"
        ],
        [
          "Conversione",
          "Prova → pagamento"
        ]
      ]
    },
    "pr": {
      "title": "I principi dietro ogni step",
      "items": [
        [
          "Evidenze prima degli investimenti",
          "Nessuno step viene finanziato solo su opinioni."
        ],
        [
          "Perimetro piccolo e testabile",
          "Costruiamo il minimo necessario per imparare."
        ],
        [
          "Decisioni scritte",
          "Ogni punto di decisione termina con un procedere, correggere o fermarsi documentato."
        ]
      ]
    },
    "cta": {
      "title": "Vuoi capire a che punto è la tua idea?",
      "text": "Raccontaci il progetto e ti diremo da quale step partire.",
      "btn": "Parliamo del tuo progetto"
    }
  },
  guide: {"label": "Jerry", "open": "Apri il menu di Jerry", "close": "Chiudi", "dismiss": "Nascondi questo suggerimento", "menu": "Dove ti porto?", "mute": "Ferma i suggerimenti", "unmute": "Mostra di nuovo i suggerimenti", "links": {"quiz": "Fai la verifica di 2 minuti", "method": "Guarda il metodo, passo per passo", "contact": "Raccontaci il tuo progetto", "whatsapp": "Scrivi a Lorenzo su WhatsApp"}, "pokes": ["Uiii! Mettimi dove vuoi, torno sempre qui.", "Piano, soffro il solletico.", "Bel lancio. Ora torniamo al tuo progetto."], "tips": {"hero": "Ciao, sono Jerry. Scorri e ti indico cosa conta in ogni parte.", "who": "Parti da qui: guarda se una di queste tre situazioni è la tua.", "capabilities": "Sei servizi. Guarda l'ultima riga di ogni scheda: è quello che ricevi davvero.", "quiz": "Cinque domande, due minuti. Ti dico quanto è pronto il tuo progetto.", "film": "Continua a scorrere, la prossima parte è quella importante.", "method": "Tre fasi. Ognuna finisce con una decisione chiara, così non paghi mai il passo dopo alla cieca.", "investment": "Un esempio del documento di lavoro che ricevi: è la struttura, non un documento di un cliente.", "after": "Il lancio non è la fine: ecco cosa continuiamo a fare dopo.", "faq": "Risposte brevi alle domande più frequenti. Tocca una domanda per aprirla.", "closing": "Il giro è finito. Se ti ci ritrovi, raccontaci il tuo progetto.", "approach": "Qui vedi come è organizzato il lavoro, fase per fase.", "methodPage": "Sette passi in tre fasi. Clicca un numero in alto per andare subito a quel passo.", "about": "Chi c'è dietro Cooverly e le regole con cui lavoriamo.", "contact": "Due passaggi brevi e il messaggio è pronto. Puoi anche scrivere su WhatsApp.", "privacy": "Come trattiamo i tuoi dati, in parole semplici.", "blog": "Guide brevi su come si costruisce un nuovo business. Spunta la checklist in ognuna e guarda a che punto sei."}},
  films: {
    a: { k: 'Validare', t: 'Ogni pezzo al suo posto prima di costruire.' },
    b: { k: 'Costruire e crescere', t: 'Un passo alla volta, ognuno una decisione.' },
  },
  markets: {
    label: 'Lavoriamo da remoto con clienti in',
    list: ["Dubai & UAE", "Cayman Islands", "Switzerland", "Singapore", "Luxembourg", "Monaco", "United States", "United Kingdom", "Europe"],
  },
  closing: {
    title: "Cosa vorresti costruire adesso?",
    text: "Raccontaci cosa hai in mente. Esploreremo l’opportunità, le risorse che potrebbe richiedere e se Cooverly è il partner giusto.",
    cta: "Parliamo del tuo progetto",
  },
  approach: {
    metaTitle: "Come lavoriamo — Cooverly",
    metaDesc: "L’approccio di Cooverly: tre fasi, decisioni chiare, budget separati e responsabilità definite per nuovi business e spin-off.",
    eyebrow: "Metodo",
    title: "Come lavoriamo con te",
    sub: "Un modo strutturato per portare una nuova opportunità dalla prima idea a un business operativo—con decisioni, budget e responsabilità chiari fin dall’inizio.",
    phasesTitle: "Cosa produce ogni fase",
    decideTitle: "Chi decide",
    decide: "Lo sponsor del cliente prende le decisioni chiave: se proseguire, cosa finanziare e quando lanciare. Cooverly prepara evidenze, opzioni e una raccomandazione, ed è responsabile del lavoro che si è impegnata a svolgere.",
    coordTitle: "Come si coordina il lavoro",
    coord: ["Un piano condiviso con responsabili e scadenze per ogni attività.", "Un referente per parte.", "Un registro delle decisioni, così scelte e motivazioni restano visibili.", "Specialisti coinvolti solo dove serve, con perimetro concordato."],
    agendaTitle: "Esempio di agenda mensile",
    agendaLabel: "Illustrativo — adattato a ogni progetto",
    agenda: [
      { w: "Settimana 1", t: "Revisione mensile: avanzamento, metriche, budget rispetto al piano." },
      { w: "Settimana 2", t: "Sessione sul feedback dei clienti e priorità di prodotto." },
      { w: "Settimana 3", t: "Revisione degli esperimenti commerciali e aggiustamenti dell’offerta." },
      { w: "Settimana 4", t: "Coordinamento fornitori e piano del mese successivo." },
    ],
    budgetTitle: "Budget separati",
    budgetIntro: "Ogni proposta distingue tre voci:",
    budget: [
      { t: "Direzione e coordinamento", d: "Il compenso Cooverly per guidare processo, decisioni e coordinamento." },
      { t: "Esecuzione diretta (se inclusa)", d: "Attività specifiche svolte da Cooverly, elencate esplicitamente nella proposta." },
      { t: "Esecuzioni finanziate separatamente", d: "Sviluppo, campagne, infrastruttura, personale e specialisti, con budget dedicato." },
    ],
    respTitle: "Responsabilità",
    respCoolabel: "Cooverly",
    respClientLabel: "Cliente",
    respCoo: ["Strutturare processo e piano", "Preparare evidenze e raccomandazioni", "Coordinare il lavoro concordato e gli specialisti", "Riferire su avanzamento, budget e rischi"],
    respClient: ["Nominare uno sponsor con potere decisionale", "Approvare perimetro e budget", "Garantire accesso a clienti, dati e team", "Essere titolare del business e dei suoi risultati"],
    afterTitle: "Dopo il lancio",
    after: "La collaborazione può continuare con una cadenza concordata, essere ridimensionata man mano che il business matura, oppure passare a un trasferimento documentato al tuo team. I tempi dipendono da progetto, risorse e vincoli: per questo non pubblichiamo durate universali.",
  },
  about: {
    metaTitle: "Chi siamo — Cooverly, Venture Development Partner",
    metaDesc: "Cooverly unisce pianificazione del business, sviluppo del prodotto e lancio sul mercato in un unico processo coordinato.",
    eyebrow: "Chi siamo",
    title: "Un unico processo per business, prodotto e mercato.",
    p1: "Cooverly unisce pianificazione del business, sviluppo del prodotto e lancio sul mercato in un unico processo coordinato. Lavoriamo con imprenditori e aziende che vogliono trasformare una nuova opportunità in un business da verificare, lanciare e sviluppare.",
    p2: "Il nostro focus iniziale riguarda iniziative digitali o con una componente digitale significativa: software, piattaforme, nuovi servizi e nuove linee di business.",
    p3: "Scegliamo gli strumenti che il progetto richiede—prima business, prodotto e mercato, la tecnologia dove serve davvero.",
    contactLabel: "Il tuo referente",
    name: "Lorenzo",
    quote: "Mi piace lavorare con imprenditori che hanno in mente qualcosa di nuovo: aiutarli a dare all’idea una forma chiara e a portarla avanti.",
    principlesTitle: "Come affrontiamo il lavoro",
    principles: [
      { t: "Evidenze prima degli impegni", d: "Ogni fase si guadagna la successiva. Fermarsi o cambiare direzione è un risultato valido." },
      { t: "Ruoli espliciti", d: "Cosa facciamo direttamente, cosa coordiniamo e quali specialisti coinvolgiamo è indicato per ogni progetto." },
      { t: "Perimetro onesto", d: "Nessun pacchetto illimitato. Capacità e budget sono concordati per iscritto." },
    ],
  },
  contact: {
    metaTitle: "Parliamo del tuo progetto — Cooverly",
    metaDesc: "Condividi una breve panoramica del nuovo business, prodotto o spin-off che vorresti costruire con Cooverly.",
    eyebrow: "Contatti",
    title: "Parliamo del tuo progetto",
    sub: "Condividi una breve panoramica di ciò che vorresti costruire. Può essere un’idea iniziale o un progetto già avviato.",
    otherTitle: "Altri modi per contattarci",
    emailLabel: "Email", phoneLabel: "Telefono", waLabel: "WhatsApp", waAction: "Scrivici su WhatsApp",
    waText: "Ciao Cooverly, vorrei parlarvi di un nuovo progetto di business.",
    emailSubject: "Panoramica nuovo progetto",
    intl: "Lavoriamo a livello internazionale, da remoto e in presenza quando il progetto lo richiede.",
  },
  form: {
    step: "Passaggio", of: "di",
    s1: "Il progetto", s2: "Su di te",
    typeLabel: "Tipo di iniziativa",
    types: { new_business: "Nuovo business", new_product: "Nuovo prodotto o servizio", spin_off: "Spin-off aziendale", existing: "Progetto esistente da sviluppare" },
    stageLabel: "Fase attuale",
    stages: { exploring: "In esplorazione", validating: "In validazione", preparing: "Pronti a costruire", launched: "Già lanciato" },
    descLabel: "Breve descrizione",
    descHelp: "In poche frasi: cosa vuoi costruire, per chi e a che punto sei. 30–1500 caratteri.",
    nameLabel: "Nome", emailLabel: "Email", companyLabel: "Azienda o sito web", optional: "facoltativo",
    timingLabel: "Tempistica",
    timings: { "": "Seleziona…", now: "Entro 3 mesi", soon: "3–6 mesi", later: "Entro l’anno", unsure: "Non ancora definita" },
    budgetLabel: "Budget complessivo indicativo, prossimi 12 mesi",
    budgetHelp: "Il budget complessivo dell’iniziativa, comprensivo di compenso del partner e costi di realizzazione. Ci aiuta a capire il progetto—non è un listino Cooverly.",
    budgets: { "": "Seleziona…", tbd: "Da definire", lt100: "Meno di 100k €", "100-250": "100k–250k €", "250-500": "250k–500k €", "500plus": "Oltre 500k €" },
    micro: "Basta una breve panoramica. Evita di condividere informazioni riservate in questa fase.",
    privacyPre: "Usiamo questi dati solo per risponderti. Leggi la nostra", privacyLink: "privacy policy",
    next: "Continua", back: "Indietro",
    submit: "Scrivici del tuo progetto via email",
    submitHelp: "Si apre la tua app email con la panoramica pronta da inviare a lorenzo.tttine@gmail.com.",
    sentTitle: "La tua email è pronta",
    sentBody: "La tua app email dovrebbe essersi aperta con la panoramica. Quando premi invia, la riceveremo e ti risponderemo.",
    sentFallback: "Se non si è aperto nulla, scrivici direttamente a",
    edit: "Modifica la panoramica",
    errors: { type: "Scegli il tipo di iniziativa.", stage: "Scegli la fase attuale.", descShort: "Scrivi almeno 30 caratteri.", descLong: "Resta sotto i 1500 caratteri.", name: "Inserisci il tuo nome.", email: "Inserisci un indirizzo email valido." },
    errorSummary: "Controlla i campi evidenziati.",
  },
  footer: {
    tagline: "Validiamo, costruiamo e lanciamo nuovi business con imprenditori e aziende.",
    pages: "Pagine", contact: "Contatti", legal: "Note legali", privacy: "Privacy policy", vat: "P.IVA", rights: "Tutti i diritti riservati.",
  },
  cookies: {
    title: "Cookie su questo sito",
    body: "Usiamo solo l’archiviazione tecnica necessaria al funzionamento del sito e a ricordare la lingua. Nessun tracker pubblicitario.",
    accept: "Accetta", reject: "Solo essenziali", manage: "Privacy policy",
  },
  privacy: {
    metaTitle: "Privacy policy — Cooverly",
    metaDesc: "Come Cooverly tratta i dati personali condivisi tramite cooverly.com e le richieste di progetto.",
    title: "Privacy policy", back: "Torna alla home", updated: "Ultimo aggiornamento",
    intro: "Questa informativa spiega come Cooverly tratta le informazioni che condividi tramite cooverly.com.",
    sections: [
      { h: "Titolare del trattamento", p: "Cooverly, P.IVA 10904471215. Contatto: lorenzo.tttine@gmail.com." },
      { h: "Dati raccolti", p: "Solo ciò che scegli di inviarci via email, telefono o WhatsApp—di solito nome, email, azienda e una breve panoramica del progetto. Il modulo di progetto del sito non memorizza dati: prepara un’email che invii dalla tua app di posta." },
      { h: "Finalità", p: "Rispondere alla tua richiesta e, se lo desideri, discutere una possibile collaborazione (misure precontrattuali e legittimo interesse). Non li usiamo per marketing senza un consenso separato." },
      { h: "Conservazione", p: "Le richieste sono conservate per il tempo necessario a gestire la conversazione ed eventuali accordi, poi cancellate o anonimizzate." },
      { h: "Cookie e archiviazione", p: "Il sito usa l’archiviazione del browser per ricordare la lingua e la tua scelta sui cookie. Non usiamo cookie pubblicitari o di tracciamento di terze parti." },
      { h: "I tuoi diritti", p: "Ai sensi del GDPR puoi chiedere accesso, rettifica, cancellazione, limitazione o portabilità dei dati e opporti al trattamento scrivendo a lorenzo.tttine@gmail.com. Puoi anche presentare reclamo al Garante." },
    ],
  },
  notFound: { title: "Pagina non trovata", body: "La pagina che cerchi non esiste o è stata spostata.", cta: "Vai alla home" },
};

const es: SiteCopy = {
  nav: { methodNav: "Método", what: "Qué hacemos", how: "Cómo trabajamos", about: "Sobre nosotros", quiz: "Chequeo rápido", cta: "Cuéntanos tu proyecto", blog: "Blog", menu: "Menú", close: "Cerrar menú", home: "Inicio Cooverly" },
  quiz: {
    eyebrow: "Chequeo rápido",
    title: "¿Tu proyecto está listo para su primera build?",
    sub: "Cinco preguntas breves. El resultado llega enseguida—sin cuenta, sin email, no se guarda nada.",
    qLabel: "Pregunta", of: "de",
    back: "Atrás",
    restart: "Empezar de nuevo",
    questions: [
      { q: "¿Dónde está la idea hoy?", options: [
        { t: "Todavía es solo una idea", s: 0 },
        { t: "La he comentado con algunas personas", s: 1 },
        { t: "Ya la he investigado o probado", s: 2 },
      ]},
      { q: "¿Sabes quién pagaría?", options: [
        { t: "Todavía no", s: 0 },
        { t: "Tengo una idea general", s: 1 },
        { t: "Sí, puedo describirlos", s: 2 },
      ]},
      { q: "¿Alguien fuera de tu equipo la ha visto?", options: [
        { t: "No", s: 0 },
        { t: "Sí, pero de forma informal", s: 1 },
        { t: "Sí, y dio su opinión", s: 2 },
      ]},
      { q: "¿Qué haría falta para empezar?", options: [
        { t: "Todavía no está claro", s: 0 },
        { t: "Tengo una idea del primer paso", s: 1 },
        { t: "Ya tengo un primer alcance definido", s: 2 },
      ]},
      { q: "¿Cómo quieres moverte?", options: [
        { t: "Aún debo decidir", s: 0 },
        { t: "A tiempo parcial, junto a lo que tengo", s: 1 },
        { t: "Listo para dedicar tiempo y presupuesto", s: 2 },
      ]},
    ],
    resultTitle: "Tu resultado",
    scoreLabel: "Puntuación",
    bands: {
      early: { t: "Fase inicial", d: "La idea aún se está formando. El siguiente paso útil es validar: quién es el cliente, qué problema merece un pago y cuál es la prueba más honesta y pequeña." },
      shaping: { t: "Tomando forma", d: "Tienes señales reales. El siguiente paso útil es convertirlas en un plan de trabajo: oferta, primer alcance, costes y una ruta hacia los primeros clientes." },
      ready: { t: "Listo para avanzar", d: "Conoces cliente, oferta y primer alcance. El siguiente paso útil es construir y lanzar, con roles claros y un ritmo de revisión." },
    },
    nextLabel: "Siguiente paso sugerido",
    next: {
      early: "Hablemos de una validación",
      shaping: "Pide un plan de trabajo",
      ready: "Cuéntanos tu proyecto",
    },
    disclaimer: "Este chequeo es un punto de partida, no un compromiso y no una promesa de resultados.",
  },
  descriptor: "Venture Development Partner",
  seo: {"home": {"title": "Cooverly — Venture building para nuevos negocios y spin-offs", "desc": "Socio de desarrollo para emprendedores y empresas: validamos, construimos y lanzamos nuevos negocios, productos digitales y spin-offs, trabajando en remoto."}, "method": {"title": "Nuestro método: investigación de mercado, validación y MVP — Cooverly", "desc": "Siete pasos en tres fases: de la investigación de mercado a la validación con clientes, del modelo de negocio al MVP, hasta el lanzamiento piloto y el crecimiento."}, "blog": {"title": "Blog: guías de venture building, validación y MVP — Cooverly", "desc": "Guías prácticas de Cooverly sobre venture building, cómo validar una idea de negocio, customer discovery, desarrollo de MVP y spin-offs corporativos."}},
  hero: {
    eyebrow: "Nuevos negocios y spin-offs corporativos",
    h1a: "Damos forma a tu",
    h1b: "próximo negocio.",
    sub: "Ayudamos a emprendedores y empresas a validar, construir y lanzar nuevos negocios, y seguimos después del lanzamiento.",
    cta: "Cuéntanos tu proyecto",
    cta2: "Descubre cómo trabajamos",
    micro: "Una primera conversación sobre tu idea, prioridades y próximos pasos.",
    dossierLabel: "Marco de proyecto ilustrativo",
    dossierTitle: "Nueva iniciativa — mapa de trabajo",
    stages: [
      { k: "Oportunidad", d: "Cliente, problema, alternativas" },
      { k: "Modelo de negocio", d: "Oferta, precios, costes" },
      { k: "Producto", d: "Primer alcance y hoja de ruta" },
      { k: "Lanzamiento", d: "Piloto, canales, medición" },
      { k: "Crecimiento", d: "Feedback, prioridades, revisiones" },
    ],
    decision: "Punto de decisión tras cada etapa",
  },
  when: {
    eyebrow: 'Cuándo encaja',
    title: "Una nueva oportunidad merece un camino claro.",
    intro: "Una idea, un negocio existente o un spin-off: definimos qué validar, qué construir y cómo avanzar.",
    items: [
      { t: "Un nuevo negocio", d: "Desarrollar una nueva actividad junto a la que ya tienes." },
      { t: "Una nueva línea de ingresos", d: "Convertir tu experiencia, clientes o distribución en una nueva oferta." },
      { t: "Un spin-off corporativo", d: "Dar a una iniciativa prometedora su propio producto, modelo operativo y salida al mercado." },
    ],
    note: "Situaciones en las que una colaboración puede tener sentido—no casos ya realizados.",
  },
  caps: {
    eyebrow: "Qué hacemos",
    title: "Negocio, producto y mercado. Trabajando juntos.",
    outputLabel: "Resultado",
    rows: [
      { t: "Oportunidad y validación", d: "Investigación de clientes, alternativas de mercado y experimentos comerciales.", o: "Una decisión sobre la oportunidad basada en evidencias." },
      { t: "Modelo de negocio y oferta", d: "Propuesta de valor, precios, modelo de ingresos e hipótesis de costes.", o: "Un modelo de negocio para validar." },
      { t: "Producto y experiencia", d: "Alcance del producto, recorridos del cliente, prototipos y hoja de ruta.", o: "Un primer producto bien definido." },
      { t: "Desarrollo y entrega", d: "Planificación técnica, desarrollo acotado, integraciones y coordinación de la entrega.", o: "Un producto listo para la fase de lanzamiento acordada." },
      { t: "Salida al mercado y marketing", d: "Posicionamiento, mensajes, canales de lanzamiento, materiales de venta y experimentos de captación.", o: "Un camino práctico hacia los clientes." },
      { t: "Desarrollo continuo", d: "Feedback de clientes, prioridades de producto, pruebas comerciales y revisiones operativas.", o: "Las próximas decisiones y mejoras." },
    ],
    footnote: "El desarrollo, las campañas y el trabajo especializado se definen y presupuestan por proyecto—nunca sin límites.",
  },
  method: {
    eyebrow: "Cómo trabajamos",
    title: "Un proceso claro. Decisiones en cada etapa.",
    qLabel: "Pregunta", actLabel: "Actividades", outLabel: "Entregable", nextLabel: "Siguiente decisión",
    phases: [
      { n: "01", t: "Validate", q: "¿Merece la pena invertir en esta oportunidad, y de qué forma?", a: ["Definición de cliente y problema", "Entrevistas y análisis de alternativas", "Hipótesis de precio e ingresos"], o: "Brief de la oportunidad con evidencias, hipótesis abiertas y una primera propuesta de producto.", next: "Seguir, ajustar o detener." },
      { n: "02", t: "Build & Launch", q: "¿Cuál es el producto mínimo que valida lo importante?", a: ["Requisitos, UX y prototipo", "Desarrollo acotado y control de calidad", "Oferta, mensajes y lanzamiento piloto"], o: "Producto inicial, materiales comerciales esenciales y medición en marcha.", next: "Ampliar, afinar o replantear el piloto." },
      { n: "03", t: "Operate & Grow", q: "¿Qué mejorar, ampliar, simplificar o detener?", a: ["Revisión de feedback y métricas", "Experimentos comerciales y revisión de precios", "Control del presupuesto y plan trimestral"], o: "Hoja de ruta actualizada, registro de decisiones e informe operativo.", next: "Fijar las prioridades del siguiente trimestre." },
    ],
    cta: "Descubre cómo trabajamos",
    disclaimer: "Cada fase termina con una decisión. El lanzamiento y el crecimiento son objetivos del trabajo, no resultados garantizados.",
  },
  deliver: {
    eyebrow: "Qué recibes",
    title: "Claridad con la que trabajar.",
    sub: "Documentos de trabajo que tu equipo puede usar. Este es un brief de proyecto típico.",
    label: "Ejemplo ilustrativo — no es un documento de cliente",
    docTitle: "Brief de proyecto · Borrador v0.3",
    rows: [
      { k: "Oportunidad y cliente objetivo", v: "Quién tiene el problema, cómo lo resuelve hoy, por qué cambiar ahora." },
      { k: "Hipótesis a validar", v: "Disposición a pagar, alcance de los canales, viabilidad operativa." },
      { k: "Alcance del producto", v: "Qué incluye la primera versión—y qué deja fuera a propósito." },
      { k: "Responsabilidades", v: "Sponsor del cliente, papel de Cooverly, especialistas implicados." },
      { k: "Categorías de presupuesto", v: "Honorarios del partner · desarrollo · marketing · herramientas e infraestructura." },
      { k: "Puntos de decisión", v: "Qué evidencias hacen falta antes del siguiente compromiso." },
    ],
  },
  after: {
    eyebrow: 'Tras el lanzamiento',
    title: "El trabajo continúa después del lanzamiento.",
    text: "Lanzar es un hito. Podemos seguir implicados para fijar prioridades, probar la oferta y ayudar a tu equipo a avanzar.",
    items: [
      { t: "Prioridades semanales", d: "Alinear trabajo, decisiones y bloqueos." },
      { t: "Revisiones mensuales", d: "Avance, presupuesto y las métricas que importan." },
      { t: "Planificación trimestral", d: "Decidir qué mejorar, ampliar, simplificar o detener." },
    ],
    note: "El alcance, el equipo y el presupuesto se acuerdan en una propuesta antes de cada encargo.",
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: "Preguntas frecuentes",
    items: [
      { q: "¿Necesito una idea totalmente desarrollada?", a: "No. Una idea inicial o una oportunidad detectada bastan para empezar a hablar. La validación sirve precisamente para darle forma." },
      { q: "¿Podéis trabajar con nuestro equipo actual?", a: "Sí. Solemos trabajar junto a personas internas. Quién hace qué se acuerda al inicio de cada fase." },
      { q: "¿Cubrís la parte de negocio además del desarrollo de producto?", a: "Sí. Modelo de negocio, oferta, producto, coordinación del desarrollo y salida al mercado se gestionan en un solo proceso." },
      { q: "¿Qué pasa después del lanzamiento?", a: "Podemos continuar con prioridades semanales, revisiones mensuales y planificación trimestral, dentro de un alcance acordado. También podemos preparar el traspaso a tu equipo." },
      { q: "¿Cómo se fija el precio del encargo?", a: "Cooverly trabaja por honorarios, definidos en una propuesta con un alcance explícito. La validación puede ser un primer encargo de pago por sí sola." },
      { q: "¿Quién financia el desarrollo y el marketing?", a: "El cliente. Desarrollo, campañas, infraestructura y especialistas tienen su propio presupuesto, separado de los honorarios del partner." },
      { q: "¿Cooverly es un inversor?", a: "No. No invertimos capital ni prometemos financiación. Cualquier acuerdo de participación sería un acuerdo separado y explícito." },
      { q: "¿Cómo se definen la propiedad y las responsabilidades?", a: "En los acuerdos aplicables: propiedad intelectual, derechos de decisión y responsabilidades se ponen por escrito antes de empezar." },
      { q: "¿Cooverly es un venture builder o un startup studio?", a: "Hacemos el mismo trabajo de construcción—validación, modelo de negocio, producto y lanzamiento—pero como socio con honorarios. No invertimos ni tomamos participación por defecto; la propiedad se define en el acuerdo antes de empezar." },
    ],
  },
  methodPage: {
    "eyebrow": "El método Cooverly",
    "title": "De la idea al mercado, un paso validado cada vez.",
    "sub": "Siete pasos, tres fases. Cada paso tiene un objetivo claro, actividades definidas, un entregable escrito y una decisión antes de invertir en el siguiente.",
    "phaseNames": [
      "Validar",
      "Construir y lanzar",
      "Operar y crecer"
    ],
    "stepLabel": "Paso",
    "goalLabel": "Objetivo",
    "doLabel": "Qué hacemos",
    "toolsLabel": "Métodos y herramientas",
    "outLabel": "Entregable",
    "gateLabel": "Punto de decisión",
    "timeLabel": "Duración orientativa",
    "steps": [
      {
        "phase": 0,
        "t": "Descubrimiento y enfoque",
        "time": "1–2 semanas",
        "goal": "Acordar el problema, la ambición y las restricciones antes de construir nada.",
        "do": [
          "Taller con responsables y objetivos",
          "Mapa de activos: clientes, datos, distribución, equipo",
          "Lista de hipótesis clave a probar",
          "Criterios de éxito y presupuesto de referencia"
        ],
        "tools": [
          "Opportunity canvas",
          "Mapa de hipótesis",
          "Registro de riesgos"
        ],
        "out": "Venture brief: problema, público, hipótesis, criterios de éxito.",
        "gate": "¿Merece la pena investigar la oportunidad?"
      },
      {
        "phase": 0,
        "t": "Investigación de mercado",
        "time": "2–3 semanas",
        "goal": "Entender el mercado, su tamaño y las alternativas que usan hoy los clientes.",
        "do": [
          "Tamaño de mercado (TAM / SAM / SOM)",
          "Análisis de competidores y sustitutos",
          "Referencias de precio",
          "Tendencias, regulación y barreras de entrada"
        ],
        "tools": [
          "Desk research",
          "Matriz competitiva",
          "Datos de búsqueda y demanda"
        ],
        "out": "Informe de mercado con tamaño, mapa de posicionamiento y rango de precios.",
        "gate": "¿Hay espacio para una oferta diferenciada?"
      },
      {
        "phase": 0,
        "t": "Validación con clientes",
        "time": "2–4 semanas",
        "goal": "Probar el problema y la disposición a pagar directamente con clientes objetivo.",
        "do": [
          "15–30 entrevistas estructuradas",
          "Definición de segmentos y personas",
          "Test con landing page u oferta",
          "Reservas, cartas de intención o solicitudes de piloto"
        ],
        "tools": [
          "Guion de entrevista",
          "Jobs-to-be-done",
          "Smoke tests"
        ],
        "out": "Informe de validación: evidencia por hipótesis, segmento validado.",
        "gate": "Avanzar, ajustar o parar."
      },
      {
        "phase": 1,
        "t": "Modelo de negocio y oferta",
        "time": "1–2 semanas",
        "goal": "Diseñar cómo el negocio crea, entrega y captura valor.",
        "do": [
          "Propuesta de valor y estructura de la oferta",
          "Precios y modelo de ingresos",
          "Unit economics e hipótesis de coste",
          "Plan de canales y alianzas"
        ],
        "tools": [
          "Business model canvas",
          "Modelo de unit economics",
          "Escenarios de precio"
        ],
        "out": "Modelo de negocio e hipótesis financieras a 12 meses.",
        "gate": "¿Los números justifican un MVP?"
      },
      {
        "phase": 1,
        "t": "Diseño del MVP",
        "time": "2–3 semanas",
        "goal": "Definir el producto mínimo que prueba el valor central con usuarios reales.",
        "do": [
          "Priorización de funciones (Must / Should / Later)",
          "Recorridos de usuario y wireframes",
          "Prototipo navegable y tests de usabilidad",
          "Arquitectura técnica y plan de desarrollo"
        ],
        "tools": [
          "MoSCoW",
          "User story map",
          "Test de prototipo"
        ],
        "out": "Especificación del MVP, prototipo y plan de desarrollo acotado.",
        "gate": "¿El alcance es lo bastante pequeño y claro para construir?"
      },
      {
        "phase": 1,
        "t": "Desarrollo del MVP y lanzamiento piloto",
        "time": "6–10 semanas",
        "goal": "Construir el MVP, lanzarlo a un primer grupo de clientes y empezar a medir.",
        "do": [
          "Desarrollo en sprints cortos",
          "Controles de calidad y analítica",
          "Mensajes de lanzamiento, materiales de venta y canales",
          "Piloto con los primeros clientes"
        ],
        "tools": [
          "Sprints ágiles",
          "Analítica de producto",
          "Checklist de lanzamiento"
        ],
        "out": "MVP en producción, clientes piloto y panel de métricas.",
        "gate": "¿Los usuarios obtienen valor? ¿Qué dicen los números?"
      },
      {
        "phase": 2,
        "t": "Medir, iterar y escalar",
        "time": "Continuo",
        "goal": "Usar datos reales para mejorar el producto, la oferta y los canales de crecimiento.",
        "do": [
          "Prioridades semanales y revisión mensual de métricas",
          "Experimentos de adquisición y conversión",
          "Iteraciones de producto según feedback",
          "Roadmap trimestral y decisiones de escala"
        ],
        "tools": [
          "Ciclo Build–Measure–Learn",
          "Análisis de cohortes y embudos",
          "OKR"
        ],
        "out": "Roadmap actualizado, registro de decisiones e informe trimestral.",
        "gate": "Mejorar, ampliar, simplificar o parar."
      }
    ],
    "g": {
      "eyebrow": "Ejemplos visuales",
      "title": "Cómo se ve el método en la práctica.",
      "note": "Ejemplos ilustrativos, no datos de un cliente real.",
      "funnelTitle": "Embudo de validación",
      "funnelSub": "Las hipótesis se filtran con evidencia antes de construir.",
      "funnel": [
        [
          "Hipótesis listadas",
          "24"
        ],
        [
          "Probadas con clientes",
          "14"
        ],
        [
          "Validadas",
          "6"
        ],
        [
          "Incluidas en el MVP",
          "4"
        ]
      ],
      "mvpTitle": "Alcance del MVP",
      "mvpSub": "En la primera versión entra solo lo que prueba el valor central.",
      "mvp": [
        [
          "Imprescindible",
          "Flujo principal, pago, onboarding"
        ],
        [
          "Deseable",
          "Notificaciones, informes básicos"
        ],
        [
          "Más adelante",
          "Integraciones, ajustes avanzados, app móvil"
        ]
      ],
      "loopTitle": "Construir – Medir – Aprender",
      "loopSub": "Tras el lanzamiento, cada ciclo termina con una decisión.",
      "loop": [
        "Construir",
        "Medir",
        "Aprender",
        "Decidir"
      ],
      "dashTitle": "Panel del piloto",
      "dashSub": "Las pocas métricas que deciden el siguiente paso.",
      "dash": [
        [
          "Activación",
          "Semana 1 → 8"
        ],
        [
          "Retención",
          "Vista por cohortes"
        ],
        [
          "Conversión",
          "Prueba → pago"
        ]
      ]
    },
    "pr": {
      "title": "Los principios detrás de cada paso",
      "items": [
        [
          "Evidencia antes de invertir",
          "Ningún paso se financia solo con opiniones."
        ],
        [
          "Alcance pequeño y comprobable",
          "Construimos lo mínimo necesario para aprender."
        ],
        [
          "Decisiones por escrito",
          "Cada punto de decisión termina con un avanzar, ajustar o parar documentado."
        ]
      ]
    },
    "cta": {
      "title": "¿Quieres saber en qué punto está tu idea?",
      "text": "Cuéntanos tu proyecto y te diremos desde qué paso empezar.",
      "btn": "Cuéntanos tu proyecto"
    }
  },
  guide: {"label": "Jerry", "open": "Abrir el menú de Jerry", "close": "Cerrar", "dismiss": "Ocultar este consejo", "menu": "¿A dónde te llevo?", "mute": "Parar los consejos", "unmute": "Mostrar los consejos otra vez", "links": {"quiz": "Haz la verificación de 2 minutos", "method": "Mira el método, paso a paso", "contact": "Cuéntanos tu proyecto", "whatsapp": "Escribe a Lorenzo por WhatsApp"}, "pokes": ["¡Yuju! Ponme donde quieras, siempre vuelvo.", "Cuidado, tengo cosquillas.", "Buen lanzamiento. Ahora volvamos a tu proyecto."], "tips": {"hero": "Hola, soy Jerry. Baja y te señalo lo importante de cada parte.", "who": "Empieza aquí: mira si una de estas tres situaciones es la tuya.", "capabilities": "Seis servicios. Mira la última línea de cada tarjeta: es lo que recibes de verdad.", "quiz": "Cinco preguntas, dos minutos. Te digo cómo de listo está tu proyecto.", "film": "Sigue bajando, la siguiente parte es la importante.", "method": "Tres fases. Cada una termina con una decisión clara, así nunca pagas el siguiente paso a ciegas.", "investment": "Un ejemplo del documento de trabajo que recibes: es la estructura, no un documento de un cliente.", "after": "El lanzamiento no es el final: esto es lo que seguimos haciendo después.", "faq": "Respuestas cortas a las preguntas más frecuentes. Toca una para abrirla.", "closing": "Fin del recorrido. Si te suena a tu caso, cuéntanos tu proyecto.", "approach": "Aquí ves cómo se organiza el trabajo, fase por fase.", "methodPage": "Siete pasos en tres fases. Haz clic en un número arriba para ir directo a ese paso.", "about": "Quién está detrás de Cooverly y las reglas con las que trabajamos.", "contact": "Dos pasos cortos y tu mensaje está listo. También puedes escribir por WhatsApp.", "privacy": "Cómo tratamos tus datos, en palabras simples.", "blog": "Guías breves sobre cómo se construye un nuevo negocio. Marca la lista de cada una y mira en qué punto estás."}},
  films: {
    a: { k: 'Validar', t: 'Cada pieza en su sitio antes de construir.' },
    b: { k: 'Construir y crecer', t: 'Paso a paso, cada uno una decisión.' },
  },
  markets: {
    label: 'Trabajamos en remoto con clientes en',
    list: ["Dubai & UAE", "Cayman Islands", "Switzerland", "Singapore", "Luxembourg", "Monaco", "United States", "United Kingdom", "Europe"],
  },
  closing: {
    title: "¿Qué te gustaría construir ahora?",
    text: "Cuéntanos qué tienes en mente. Exploraremos la oportunidad, los recursos que podría necesitar y si Cooverly es el partner adecuado.",
    cta: "Cuéntanos tu proyecto",
  },
  approach: {
    metaTitle: "Cómo trabajamos — Cooverly",
    metaDesc: "El enfoque de Cooverly: tres fases, decisiones claras, presupuestos separados y responsabilidades definidas para nuevos negocios y spin-offs.",
    eyebrow: "Enfoque",
    title: "Cómo trabajamos contigo",
    sub: "Una forma estructurada de llevar una nueva oportunidad de la primera idea a un negocio en marcha—con decisiones, presupuestos y responsabilidades claros desde el principio.",
    phasesTitle: "Qué entrega cada fase",
    decideTitle: "Quién decide",
    decide: "El sponsor del cliente toma las decisiones clave: si seguir, qué financiar y cuándo lanzar. Cooverly prepara las evidencias, las opciones y una recomendación, y responde del trabajo que se ha comprometido a hacer.",
    coordTitle: "Cómo se coordina el trabajo",
    coord: ["Un plan compartido con responsables y plazos para cada línea de trabajo.", "Un interlocutor por cada parte.", "Un registro de decisiones para que elecciones y motivos sigan visibles.", "Especialistas solo donde el proyecto los necesita, con alcance acordado."],
    agendaTitle: "Ejemplo de agenda mensual",
    agendaLabel: "Ilustrativo — adaptado a cada proyecto",
    agenda: [
      { w: "Semana 1", t: "Revisión mensual: avance, métricas, presupuesto frente al plan." },
      { w: "Semana 2", t: "Sesión de feedback de clientes y prioridades de producto." },
      { w: "Semana 3", t: "Revisión de experimentos comerciales y ajustes de la oferta." },
      { w: "Semana 4", t: "Coordinación de proveedores y plan del mes siguiente." },
    ],
    budgetTitle: "Presupuestos separados",
    budgetIntro: "Cada propuesta distingue tres partidas:",
    budget: [
      { t: "Dirección y coordinación", d: "Los honorarios de Cooverly por dirigir el proceso, las decisiones y la coordinación." },
      { t: "Ejecución directa (si se incluye)", d: "Trabajo concreto que realiza Cooverly, indicado de forma explícita en la propuesta." },
      { t: "Ejecución financiada por separado", d: "Desarrollo, campañas, infraestructura, personal y especialistas, con presupuesto propio." },
    ],
    respTitle: "Responsabilidades",
    respCoolabel: "Cooverly",
    respClientLabel: "Cliente",
    respCoo: ["Estructurar el proceso y el plan", "Preparar evidencias y recomendaciones", "Coordinar el trabajo acordado y los especialistas", "Informar de avance, presupuesto y riesgos"],
    respClient: ["Designar un sponsor con capacidad de decisión", "Aprobar alcance y presupuestos", "Facilitar acceso a clientes, datos y equipo", "Ser titular del negocio y de sus resultados"],
    afterTitle: "Después del lanzamiento",
    after: "La colaboración puede continuar con una cadencia acordada, ajustarse a medida que el negocio madura o pasar a un traspaso documentado a tu equipo. Los plazos dependen del proyecto, los recursos y las restricciones, por eso no publicamos duraciones universales.",
  },
  about: {
    metaTitle: "Sobre Cooverly — Venture Development Partner",
    metaDesc: "Cooverly une planificación de negocio, desarrollo de producto y salida al mercado en un único proceso coordinado.",
    eyebrow: "Sobre nosotros",
    title: "Un solo proceso para negocio, producto y mercado.",
    p1: "Cooverly une la planificación del negocio, el desarrollo del producto y la salida al mercado en un único proceso coordinado. Trabajamos con emprendedores y empresas que quieren convertir una nueva oportunidad en un negocio que puedan validar, lanzar y desarrollar.",
    p2: "Nuestro foco inicial son iniciativas digitales o con un componente digital relevante: software, plataformas, nuevos servicios y nuevas líneas de negocio.",
    p3: "Elegimos las herramientas que el proyecto necesita—primero negocio, producto y mercado, la tecnología donde aporta.",
    contactLabel: "Tu persona de contacto",
    name: "Lorenzo",
    quote: "Disfruto trabajando con emprendedores que tienen algo nuevo en mente: ayudarles a dar a la idea una forma clara y hacerla avanzar.",
    principlesTitle: "Cómo abordamos el trabajo",
    principles: [
      { t: "Evidencias antes de comprometerse", d: "Cada fase se gana la siguiente. Parar o cambiar de rumbo es un resultado válido." },
      { t: "Roles explícitos", d: "Qué hacemos directamente, qué coordinamos y qué especialistas participan se indica en cada proyecto." },
      { t: "Alcance honesto", d: "Sin paquetes ilimitados. Capacidad y presupuestos se acuerdan por escrito." },
    ],
  },
  contact: {
    metaTitle: "Cuéntanos tu proyecto — Cooverly",
    metaDesc: "Comparte un breve resumen del nuevo negocio, producto o spin-off que te gustaría construir con Cooverly.",
    eyebrow: "Contacto",
    title: "Cuéntanos tu proyecto",
    sub: "Comparte un breve resumen de lo que te gustaría construir. Puede ser una idea inicial o un proyecto ya en marcha.",
    otherTitle: "Otras formas de contactarnos",
    emailLabel: "Email", phoneLabel: "Teléfono", waLabel: "WhatsApp", waAction: "Escríbenos por WhatsApp",
    waText: "Hola Cooverly, me gustaría hablar sobre un nuevo proyecto de negocio.",
    emailSubject: "Resumen de nuevo proyecto",
    intl: "Trabajamos a nivel internacional, en remoto y en persona cuando el proyecto lo requiere.",
  },
  form: {
    step: "Paso", of: "de",
    s1: "El proyecto", s2: "Sobre ti",
    typeLabel: "Tipo de iniciativa",
    types: { new_business: "Nuevo negocio", new_product: "Nuevo producto o servicio", spin_off: "Spin-off corporativo", existing: "Proyecto existente a desarrollar" },
    stageLabel: "Fase actual",
    stages: { exploring: "Explorando", validating: "Validando", preparing: "Preparando el desarrollo", launched: "Ya lanzado" },
    descLabel: "Descripción breve",
    descHelp: "En pocas frases: qué quieres construir, para quién y en qué punto estás. 30–1500 caracteres.",
    nameLabel: "Nombre", emailLabel: "Email", companyLabel: "Empresa o web", optional: "opcional",
    timingLabel: "Plazo",
    timings: { "": "Selecciona…", now: "En 3 meses", soon: "3–6 meses", later: "Este año", unsure: "Aún no lo sé" },
    budgetLabel: "Presupuesto total orientativo, próximos 12 meses",
    budgetHelp: "El presupuesto global de la iniciativa, incluidos los honorarios del partner y los costes de ejecución. Nos ayuda a entender el proyecto—no es una tarifa de Cooverly.",
    budgets: { "": "Selecciona…", tbd: "Por definir", lt100: "Menos de 100k €", "100-250": "100k–250k €", "250-500": "250k–500k €", "500plus": "Más de 500k €" },
    micro: "Basta con un breve resumen. Evita compartir información confidencial en esta fase.",
    privacyPre: "Usamos estos datos solo para responderte. Consulta nuestra", privacyLink: "política de privacidad",
    next: "Continuar", back: "Atrás",
    submit: "Escríbenos sobre tu proyecto por email",
    submitHelp: "Se abrirá tu app de correo con el resumen listo para enviar a lorenzo.tttine@gmail.com.",
    sentTitle: "Tu email está listo",
    sentBody: "Tu app de correo debería haberse abierto con el resumen. Cuando pulses enviar, lo recibiremos y te responderemos.",
    sentFallback: "Si no se abrió nada, escríbenos directamente a",
    edit: "Editar el resumen",
    errors: { type: "Elige el tipo de iniciativa.", stage: "Elige la fase actual.", descShort: "Escribe al menos 30 caracteres.", descLong: "Mantén el texto por debajo de 1500 caracteres.", name: "Introduce tu nombre.", email: "Introduce un email válido." },
    errorSummary: "Revisa los campos marcados.",
  },
  footer: {
    tagline: "Validamos, construimos y lanzamos nuevos negocios con emprendedores y empresas.",
    pages: "Páginas", contact: "Contacto", legal: "Legal", privacy: "Política de privacidad", vat: "NIF/IVA", rights: "Todos los derechos reservados.",
  },
  cookies: {
    title: "Cookies en este sitio",
    body: "Solo usamos el almacenamiento técnico necesario para que el sitio funcione y recordar tu idioma. Sin rastreadores publicitarios.",
    accept: "Aceptar", reject: "Solo esenciales", manage: "Política de privacidad",
  },
  privacy: {
    metaTitle: "Política de privacidad — Cooverly",
    metaDesc: "Cómo trata Cooverly los datos personales compartidos a través de cooverly.com y las consultas de proyecto.",
    title: "Política de privacidad", back: "Volver al inicio", updated: "Última actualización",
    intro: "Esta política explica cómo trata Cooverly la información que compartes a través de cooverly.com.",
    sections: [
      { h: "Responsable del tratamiento", p: "Cooverly, IVA 10904471215. Contacto: lorenzo.tttine@gmail.com." },
      { h: "Qué datos recogemos", p: "Solo lo que decides enviarnos por email, teléfono o WhatsApp—normalmente nombre, email, empresa y un breve resumen del proyecto. El formulario de proyecto no almacena datos: prepara un email que envías desde tu propia app de correo." },
      { h: "Para qué los usamos", p: "Para responder a tu consulta y, si lo deseas, hablar de una posible colaboración (medidas precontractuales e interés legítimo). No los usamos para marketing sin un consentimiento separado." },
      { h: "Conservación", p: "Las consultas se conservan el tiempo necesario para gestionar la conversación y cualquier acuerdo resultante; después se eliminan o anonimizan." },
      { h: "Cookies y almacenamiento", p: "El sitio usa el almacenamiento del navegador para recordar tu idioma y tu elección sobre cookies. No usamos cookies publicitarias ni de seguimiento de terceros." },
      { h: "Tus derechos", p: "Según el RGPD puedes solicitar acceso, rectificación, supresión, limitación o portabilidad de tus datos y oponerte a su tratamiento escribiendo a lorenzo.tttine@gmail.com. También puedes reclamar ante la autoridad de protección de datos." },
    ],
  },
  notFound: { title: "Página no encontrada", body: "La página que buscas no existe o se ha movido.", cta: "Ir al inicio" },
};

export const copy: Record<Lang, SiteCopy> = { en, it, es };
