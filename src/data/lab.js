export const identity = {
  name: "MRUDULA",
  handle: "mrudula.exe",
  roles: ["computer vision", "adversarial ML", "compilers", "software"],
  subtext:
    "AI Engineering at Amrita · IEEE Access first author · INIT Club co-founder. I build research tools, spatial software and products. Open to research and engineering internships.",
  links: {
    github: "https://github.com/Mrudula-itsjuzme",
    linkedin: "https://www.linkedin.com/in/pedamallusaimrudula/",
    orcid: "https://orcid.org/0009-0006-4134-4450",
    portfolio: "https://mrudula.tech/",
    email: "mailto:mrudulasankar2007@gmail.com",
    location: "Coimbatore, IN",
  },
};

export const currentStatuses = [
  "exploration app · release verification",
  "mocap studio · research release",
  "cyberbio · paused / oracle-ready",
  "cloud / graphrag · integration",
  "forge · v3 LLVM research toolkit",
  "archis · architect workflow validation",
  "INIT · Hacktoberfest Hack Day organized",
];

export const heroSticky = [
  "Exploration app: verify the release",
  "gait validity > pretty skeleton",
  "CyberBio: parked until real oracle compute",
  "write something not for linkedin",
];

export const currentWorks = [
  {
    id: "now-quests",
    name: "Wild Realm",
    status: "v1.2.8 · release refinement",
    note: "Built a mobile-first exploration platform with evidence-backed captures, server-authoritative rewards, maps, community discovery and a field journal. The documented v1.2.8 release refines the visual system, navigation and account-scoped onboarding.",
    next: "next → native acceptance + release hardening",
    href: "https://github.com/Mrudula-itsjuzme/quests",
    tone: "butter",
  },
  {
    id: "now-mocap",
    name: "MoCap Studio",
    status: "conditional research acceptance",
    note: "MoCap Studio is a local-first two-camera gait research application with explicit metric validity, evidence-conditioned exports and Windows/Linux installation. Software acceptance is conditional; prospective gait accuracy remains unestablished.",
    next: "next → supervised two-camera laboratory validation",
    href: "https://github.com/Mrudula-itsjuzme/Motion-capture",
    tone: "sage",
  },
  {
    id: "now-cyberbio",
    name: "CyberBio",
    status: "paused cleanly",
    note: "The evidence pass is done: representation sensitivity is measured, negative results are preserved, the physical-oracle shortlist is frozen, and cheap extra experiments are no longer the useful next move.",
    next: "next → multi-seed retraining or independent physical oracle",
    href: "https://github.com/Mrudula-itsjuzme/cyberbio",
    tone: "pink",
  },
  {
    id: "now-cloud",
    name: "Cloud / GraphRAG",
    status: "integration",
    note: "A cloud-native research platform joining object, relational, vector, and graph storage with queued jobs, retrieval, APIs, and deployment plumbing.",
    next: "next → wire the full service path",
    href: "https://github.com/Noha-JM/Semantic_Workspace",
    tone: "paper",
  },
  {
    id: "now-archis",
    name: "Archis",
    status: "workflow validation",
    note: "Developing an architect-controlled workspace for semantic design revisions, calibrated plan reconstruction, linked 2D/3D, versioned decisions and CAD handoff. Desktop-first authoring and selective browser review guide the product direction.",
    next: "next → real architect revision trials + interoperability",
    href: "https://github.com/Mrudula-itsjuzme/Archis",
    tone: "sage",
  },
  {
    id: "now-forge",
    name: "Forge",
    status: "v3 · research toolkit",
    note: "Three conservative LLVM 18 optimization passes, with 13 documented passing CTest groups and two dependency skips. The benchmark campaign found mixed performance results rather than universal speedups.",
    next: "next → reproducible release and independent correctness checks",
    href: "https://github.com/Mrudula-itsjuzme/forge-llvm",
    tone: "paper",
  },
  {
    id: "now-init",
    name: "INIT Club",
    status: "co-founder",
    note: "Building the club itself alongside the events: collaborations, workshops, hackathons, sponsor conversations, and the systems that keep the community moving.",
    next: "next → ship the next thing worth showing up for",
    href: "https://initclub.vercel.app/",
    tone: "butter",
  },
];

export const contributions = [
  {
    project: "NVIDIA DALI",
    title: "docs: fix minor typos in documentation",
    status: "merged",
    href: "https://github.com/NVIDIA/DALI/pull/6459",
    when: "Aug 2026",
  },
  {
    project: "NVIDIA NeMo Speech",
    title: "docs: fix minor typos in documentation",
    status: "merged",
    href: "https://github.com/NVIDIA-NeMo/Speech/pull/16130",
    when: "Aug 2026",
  },
  {
    project: "Hugging Face LeRobot",
    title: "fix(eval): avoid recording directory collisions across batches",
    status: "open",
    href: "https://github.com/huggingface/lerobot/pull/4622",
    when: "Sep 2026",
  },
  {
    project: "Sports2D",
    title: "handle temporal lower-limb L/R swaps",
    status: "open",
    href: "https://github.com/davidpagnon/Sports2D/pull/41",
    when: "Sep 2026",
  },
  {
    project: "NVIDIA CUTLASS",
    title: "docs: fix minor typos in documentation",
    status: "open",
    href: "https://github.com/NVIDIA/cutlass/pull/3530",
    when: "Sep 2026",
  },
  {
    project: "NVIDIA-AI-IOT trt_pose",
    title: "fix: use ONNX backend for torch2trt conversion in notebooks",
    status: "open",
    href: "https://github.com/NVIDIA-AI-IOT/trt_pose/pull/188",
    when: "Sep 2026",
  },
];

export const featuredProjects = [
  {
    id: "mocap",
    name: "MoCap Studio",
    title: "Local-First Markerless Gait Research Studio",
    tagline: "Markerless. Two cameras. Real movement.",
    year: "2026",
    github: "https://github.com/Mrudula-itsjuzme/Motion-capture",
    repoPrivate: true,
    tags: ["computer vision", "biomechanics", "gait analysis"],
    blurb:
      "Markerless dual-camera gait analysis built around a stricter question than “does the skeleton look right?” — every exported metric carries validity checks, provenance, and explicit abstention when the evidence is not good enough.",
    annotations: [
      "tracking movement without markers.",
      "two cameras → one skeleton.",
      "evidence before export",
    ],
    facts: [
      ["trust model", "metric-specific validity + fail-closed export gating"],
      ["pipeline", "dual-camera 3D + gait features + provenance"],
      ["release", "v1.0.1 · conditional software acceptance"],
      ["next evidence", "prospective gait accuracy + clinical validity unestablished"],
    ],
    variant: "mocap",
  },
  {
    id: "quests",
    name: "Wild Realm",
    title: "Wild Realm · Real-World Exploration",
    tagline: "Turn real life into a game.",
    year: "2026",
    github: "https://github.com/Mrudula-itsjuzme/quests",
    tags: ["react", "mobile", "gamification"],
    blurb:
      "A mobile-first exploration platform where real discoveries become quests, verified captures, XP, rewards and a personal field journal. React and Capacitor clients connect to an Express API, PostgreSQL progression and Supabase authentication.",
    annotations: ["small steps, wilder days", "XP ledger + streaks", "prod mode rejects shortcuts"],
    facts: [
      ["release", "v1.2.8 · documented release"],
      ["progression", "server-authoritative + idempotent rewards"],
      ["world layer", "maps, capture clusters, community, field journal"],
      ["status", "release refinement · native acceptance ongoing"],
    ],
    variant: "quests",
  },
  {
    id: "cyberbio",
    name: "CyberBio",
    title: "Adversarial Attacks & Defenses in Sequence Models",
    tagline: "Learning to attack and defend.",
    year: "2026",
    github: "https://github.com/Mrudula-itsjuzme/cyberbio",
    tags: ["deep learning", "materials", "adversarial ml"],
    blurb:
      "A leakage-audited adversarial robustness study for polymer sequence models, now paused at the point where the next defensible evidence requires either frozen multi-seed retraining or an independent physical oracle.",
    annotations: ["attack →", "defend →", "understand →"],
    facts: [
      ["validation", "631 molecules · 16 equivalent views requested"],
      ["ordinary Transformer", "multi-view mean worsened MAE by +0.0418 eV"],
      ["augmented Transformer", "multi-view mean improved MAE by −0.0165 eV"],
      ["next evidence", "physical-oracle bundle prepared · no QM result claimed yet"],
    ],
    variant: "cyberbio",
  },
  {
    id: "archis",
    name: "Archis",
    title: "Intent-Preserving Architecture Workspace",
    tagline: "From blueprints to real spaces.",
    year: "2026",
    github: "https://github.com/Mrudula-itsjuzme/Archis",
    demo: "https://archis-xi.vercel.app",
    tags: ["design", "3d", "spatial ai"],
    blurb:
      "An architect-controlled semantic design workspace for revising existing plans without losing their design intent. The prototype supports calibrated plan reconstruction, linked 2D/3D, reviewable changes, deterministic constraints and CAD handoff. Desktop-first authoring is the product direction.",
    annotations: ["from blueprints to real spaces", "intent hypotheses, not facts", "smallest useful change"],
    facts: [
      ["thesis", "intent-preserving transformation, not generation"],
      ["implemented", "calibrated reconstruction · linked 2D/3D · versioned edits"],
      ["handoff", "reviewable changes · SVG/DXF/GLTF exports"],
      ["next evidence", "architect trials · interoperability · intent validation"],
    ],
    variant: "archis",
  },
];


export const productProjects = [
  {
    name: "MisSpoke",
    category: "01 / VOICE + LEARNING",
    headline: "A language partner that actually listens.",
    repoName: "speak134",
    href: "https://github.com/Mrudula-itsjuzme/speak134",
    demo: "https://misspoke1.vercel.app",
    note: "Voice-first language learning with adaptive AI tutors, multilingual practice, local learning memory, and session analytics.",
    proofLines: ["ElevenLabs voice", "adaptive tutor", "IndexedDB memory", "Supabase"],
    meta: "built with Meghana Kotharu",
    variant: "voice",
    visual: "voice",
  },
  {
    name: "Semantic Workspace",
    category: "02 / RESEARCH + SYSTEMS",
    headline: "Research, connected beyond folders.",
    href: "https://github.com/Noha-JM/Semantic_Workspace",
    note: "A cloud-native semantic research workspace connecting document storage, structured metadata, embeddings, graphs and retrieval workflows.",
    proofLines: ["vector retrieval", "knowledge graph", "cloud services", "GraphRAG"],
    meta: "collaborative build · architecture + infrastructure",
    variant: "workspace",
    visual: "nodes",
  },
  {
    name: "Sticky",
    category: "03 / DESKTOP + RUST",
    headline: "Notes that stay out of your way.",
    href: "https://github.com/Mrudula-itsjuzme/Sticky",
    note: "A released experimental desktop productivity app with floating notes, an infinite whiteboard, block editing, timers and local backup/restore. Native window behavior varies across Linux compositors.",
    proofLines: ["Rust + GTK4", "SQLite", "Markdown export", "Linux release"],
    meta: "v0.1.2 release · experimental",
    variant: "desktop",
    visual: "notes",
  },
  {
    name: "CampusCue",
    category: "04 / FULL-STACK + RAG",
    headline: "Plan campus events without the spreadsheet maze.",
    href: "https://github.com/Mrudula-itsjuzme/Genesis-womm",
    note: "A university event-operations prototype linking scheduling conflicts, approvals, document-grounded answers and student registration. Academic risk checks use mock attendance data; a campus deployment is not claimed.",
    proofLines: ["Next.js + FastAPI", "PostgreSQL", "RAG + citations", "role-based approval"],
    meta: "working prototype · institutional integration pending",
    variant: "workspace",
    visual: "nodes",
  },
];


export const researchRows = [
  {
    name: "Smart Grid Intrusion Detection",
    label: "FIRST AUTHOR · IEEE ACCESS",
    note: "IEC 60870-5-104 intrusion detection for critical power-grid communications.",
    metrics: ["99.29% accuracy", "94.8% recall", "4.1% FPR"],
    primaryHref: "https://ieeexplore.ieee.org/document/11083563",
    primaryLabel: "paper",
    secondaryHref: "https://github.com/Mrudula-itsjuzme/cyberattack-on-smart-grids",
    secondaryLabel: "related repo",
  },
  {
    name: "PV Fault Detection",
    label: "CO-AUTHOR · ENERGY CONVERSION & MANAGEMENT: X",
    note: "Lightweight hierarchical spatial feature extraction with sequential GRU modeling for PV fault diagnosis.",
    metrics: ["96% binary", "91% across 12 faults", "PyramidNet + GRU"],
    primaryHref: "https://doi.org/10.1016/j.ecmx.2025.101293",
    primaryLabel: "paper",
  },
  {
    name: "Intelligent Data Communication Technologies & IoT",
    label: "ACCEPTED · IDCIoT 2027",
    note: "Edge acoustic anomaly detection using ONNX deployment on Raspberry Pi 5, accepted for presentation at IDCIoT 2027 (January 21–23, 2027). Not yet published.",
    metrics: ["accepted September 2026", "conference January 2027", "publication pending"],
  },
  {
    name: "EEG Reconstruction",
    label: "TEAM PROJECT",
    note: "Time-varying EEG reconstruction using local graph structure and ADMM optimization.",
    metrics: ["ADMM", "local graph methods", "signal reconstruction"],
    primaryHref: "https://github.com/Mrudula-itsjuzme/MFC3_D3_EEG_Recon_ADMM",
    primaryLabel: "repo",
  },
];

export const otherBuilds = [
  { name: "Forge v3 · LLVM 18 CPU optimization toolkit", href: "https://github.com/Mrudula-itsjuzme/forge-llvm" },
  { name: "Razorpay controller · evidence-backed reconciliation", href: "https://github.com/Mrudula-itsjuzme/razor-pay" },
  { name: "Northlight · D2C analytics prototype", href: "https://github.com/Mrudula-itsjuzme/northlight" },
  { name: "AnswerBubble · paused", href: "https://github.com/Mrudula-itsjuzme/Answer_bubble" },
  { name: "PROMUSE · cross-domain speech emotion research", href: "https://github.com/Mrudula-itsjuzme" },
  { name: "Sentinel · incident policy simulator", href: "https://github.com/Mrudula-itsjuzme/sentinel" },
  { name: "Habbit", href: "https://github.com/Mrudula-itsjuzme/mind" },
];

export const researchPapers = [
  {
    title: "IEEE Access 2025 — Smart Grid Intrusion Detection",
    detail: "Smart Grid Intrusion Detection for IEC 60870-5-104",
    meta: "first author · IEEE Access 2025 · 99.29% accuracy · 94.8% recall",
    href: "https://ieeexplore.ieee.org/document/11083563",
    tag: "published",
  },
  {
    title: "Energy Conversion & Management: X",
    detail: "PV Fault Detection using PyramidNet + GRU",
    meta: "96% binary · 91% across 12 fault classes",
    href: "https://doi.org/10.1016/j.ecmx.2025.101293",
    tag: "published",
  },
  {
    title: "IDCIoT 2027 — Accepted Paper",
    detail: "Edge acoustic anomaly detection with ONNX and Raspberry Pi 5",
    meta: "accepted September 2026 · conference January 21–23, 2027 · not yet published",
    href: "https://github.com/Mrudula-itsjuzme",
    tag: "accepted",
  },
  {
    title: "EEG Reconstruction (ADMM)",
    detail: "Time-Varying EEG Signal Reconstruction using ADMM & Graph Methods",
    meta: "Iterative graph optimization · artifact removal & reconstruction",
    href: "https://github.com/Mrudula-itsjuzme/MFC3_D3_EEG_Recon_ADMM",
    tag: "project",
  },
  {
    title: "CyberBio (in progress)",
    detail: "Adversarial attacks & defenses in materials sequence models",
    meta: "MCMC attacks, defensive training, forensic audits",
    href: "https://github.com/Mrudula-itsjuzme/cyberbio",
    tag: "working",
  },
];

export const community = [
  {
    name: "INIT Club",
    role: "Co-founder · VP, Non-Tech",
    blurb: "Co-founded the student open-source club; lead community operations, partnerships, and events, including the October 2026 Hacktoberfest Hack Day with iDEA Club and MLH.",
    href: "https://initclub.vercel.app/",
    linkLabel: "official site",
  },
  {
    name: "iDEA Club",
    role: "Ideator · Member",
    blurb: "Part of Amrita's iDEA Club as an Ideator, exploring ideas, collaborating with builders, and helping bring concepts into working projects.",
    href: "https://www.linkedin.com/in/pedamallusaimrudula/",
    linkLabel: "profile",
  },
  {
    name: "IETE Amrita",
    role: "AI/ML vertical member",
    blurb: "Part of the AI/ML vertical in IETE Student Forum, Amrita Coimbatore.",
    href: "https://avvsf.ietecbe.org/",
    linkLabel: "official site",
  },
  {
    name: "Poetry Club",
    role: "Member",
    blurb: "Weekly poetry community at campus.",
    href: "https://www.linkedin.com/in/pedamallusaimrudula/",
    linkLabel: "profile",
  },
  {
    name: "Hacktoberfest Hack Day · Coimbatore 2026",
    role: "Organizer · October 8, 2026",
    blurb: "Co-organized the October 8 Open Source × AI Hack Day at Amrita with INIT Club × iDEA Club, in collaboration with Major League Hacking and sponsored by SkySync. Coordinated event planning, participant experience, volunteers, and judging operations.",
    href: "https://events.mlh.com/events/15020-hacktoberfest-hack-day-coimbatore-x-init-club-idea-club",
    linkLabel: "event page",
  },
];

export const selectionTrail = [
  {
    name: "Arc180 Fellows",
    stage: "interview / product-pitch stage",
    note: "Reached the interview stage for the 2026 founder fellowship.",
    href: "https://www.arc180fellows.com/",
  },
  {
    name: "Polaris Fellowship",
    stage: "Round 2 screening",
    note: "Advanced past Round 1 into the 2026 screening/build stage.",
    href: "https://fellowship.polariscampus.com/",
  },
];

export const recentThoughts = [
  "gait validity ≠ a pretty skeleton",
  "what counts as evidence after an attack works?",
  "what makes a product survive after the fun prototype bit?",
  "can a portfolio be a tool instead of a brochure?",
];

export const publishedWriting = [
  {
    id: "daffodils-ai-poetry",
    kind: "literary journal",
    title: "On Artificial Intelligence, Poetry, and Human Creativity",
    venue: "The Daffodils",
    year: "2025",
    detail: "Essay on AI, poetry, authorship, originality, literary labor, and human experience.",
    status: "published",
    href: "https://www.linkedin.com/in/pedamallusaimrudula/",
  },
  {
    id: "xx-anthology",
    kind: "anthology",
    title: "XX: Story from Foetus to Foeticide",
    venue: "Spectrum of Thoughts Publication",
    year: "2023",
    detail: "Co-author contribution in the published anthology · ISBN 978-93-5605-245-1.",
    status: "published",
    href: "https://www.linkedin.com/in/pedamallusaimrudula/",
  },
];


export const writings = [
  {
    id: "stories",
    title: "The Stories That Don't Exist Yet",
    date: "Sep 2026",
    status: "Essay",
    readTime: "3 min read",
    href: "https://www.linkedin.com/in/pedamallusaimrudula/recent-activity/all/",
    content: `There are companies that don't exist yet.
Products that haven't been built yet.
Problems that haven't been properly defined yet.

And the companies built around those things don't exist yet.
Neither do many of the jobs inside them.

That's a strange thing to realize when you're sitting in college trying to plan a career.
We're preparing for a job market that is still being written.

And maybe that's not something we should be afraid of.
Maybe it's an invitation.

Second and third year feels like a particularly good time to take that invitation seriously. You're far enough into college to have actual skills, enough exposure to know what you like and don't like, enough people around you to find collaborators. But you're also early enough that failure isn't the end of the road.

If something I build completely fails, I still have time.
I can apply for a job. I can do an internship. I can go back to research. I can build something else. I can change my mind.

I'm not late.

I think we sometimes spend college optimizing ourselves to fit into jobs that already exist. Which is useful, obviously. I do it too. But I don't want these years to only be about becoming employable.

I want some of them to be about finding out what I'm capable of building.

Because there are companies that haven't been started yet. Products that haven't been built yet. Problems that haven't been properly defined yet.

And someone has to start.

I don't think everyone needs to become a founder. Startups can be chaotic, uncertain and occasionally held together by caffeine and questionable decisions.

But I do think more people should experience building something from a point where the answer isn't already known.

Especially while they're young enough to fail without the failure becoming a life sentence.

I've always loved stories, but I think I've realized that the ones I'm most drawn to are the ones that are still being written. The ones where nobody knows the ending yet.

Not just businesses.
Stories that don't exist yet.`,
  },
  {
    id: "literature",
    title: "I Thought I'd Be a Literature Girl",
    date: "Jun 2026",
    status: "LinkedIn",
    readTime: "2 min read",
    href: "https://www.linkedin.com/in/pedamallusaimrudula/recent-activity/all/",
    content: `I thought I'd be a literature girl.

Then I got pushed into AI because apparently it was "the trend" and well, I'm from an Indian household, so obviously there was pressure to get into engineering.

Either that or be a doctor.
And well, I can't sit still enough to be a doc. So I tried engineering.

AND I LOVE IT. And I don't regret not joining literature either.
I'm basically still using English every day. Just in a .....slightly different way.

Half the time I'm yapping to AI agents so they can help me build apps, automate things, or figure out whatever weird idea I'm chasing that week. Turns out understanding language, structure, and how to communicate clearly is surprisingly useful when your coworkers are increasingly made of code.

I'm still getting on stages. Still writing. Not books, but articles/journals here. Still telling stories, just about different things now.
Somehow I ended up with both things I love instead of having to choose one.

Then I got curious.
Then I started building.
Then it got slightly out of hand.

Now I'm working on motion capture, cybersecurity research, EEG reconstruction, AI products, startups, and 2am GitHub commits.
Still obsessed with stories.
Just writing some of them in code now.`,
  },
  {
    id: "constraints",
    title: "Content From Constraints, Not Vibes",
    date: "Jun 2026",
    status: "Note",
    readTime: "2 min read",
    href: "https://www.linkedin.com/in/pedamallusaimrudula/recent-activity/all/",
    content: `i am learning that good brand content is not just "writing better captions."

it is constraint work.

what can the brand say?
what should it never say?
which words sound cheap?
which claims are too big?
which examples are real enough to use?
where does the tone become too loud?
where does it become too vague?

that has been the most useful shift for me.

content is not decoration.
it is a system for making the brand easier to understand without making it sound desperate.

the hard part is not filling a calendar.
anyone can do that.

the hard part is making sure every post has a reason to exist.

one post should clarify.
one should teach.
one should show judgment.
one should make the offer easier to believe.

less noise.
more signal.

small lesson for the week: constraints make the writing sharper.`,
  },
  {
    id: "leads",
    title: "Not Every Lead Is a Client",
    date: "Jun 2026",
    status: "Field Note",
    readTime: "2 min read",
    href: "https://www.linkedin.com/in/pedamallusaimrudula/recent-activity/all/",
    content: `one thing i am learning from outreach work:

not every lead is a client.

that sounds obvious until you actually start looking at prospects.

some people have urgency but no budget.
some have budget but no clear owner.
some want speed because they skipped thinking.
some want a vendor when the work needs a partner.
some want a guarantee for outcomes nobody can fully control.

the tempting thing is to treat every lead as an opportunity.
but that makes the pipeline noisy.

the better question is:
is this person ready for the kind of work being offered?

that changes how i look at outreach.
it is not just finding more people.
it is finding the right people, with the right problem, at the right stage.

less chasing.
more filtering.`,
  },
  {
    id: "marketing",
    title: "Marketing Is Also a Decision System",
    date: "Jun 2026",
    status: "Field Note",
    readTime: "2 min read",
    href: "https://www.linkedin.com/in/pedamallusaimrudula/recent-activity/all/",
    content: `i am learning that performance marketing is not just "make ads and run them."

that version sounds simple.
maybe too simple.

the harder part is knowing what the numbers are actually saying.

which ad created attention?
which page lost trust?
which audience was wrong?
which offer did not land?
which result was real and which one was just noise?

without tracking, everyone can have an opinion.
with tracking, the campaign has a memory.

that is the part i did not fully appreciate before.

good marketing is not only creative.
it is also a decision system.

note to self: numbers are not boring when they stop people from guessing.`,
  },
];

export const currentExperiments = [
  { label: "Quests", note: "core build complete" },
  { label: "mocap pipeline", note: "fixing (again)" },
  { label: "CyberBio validation", note: "tightening evidence" },
  { label: "PROMUSE speech emotion", note: "cross-domain evaluation" },
];

export const unfinishedIdeas = [
  "Northlight · validate one live analytics workflow",
  "MisSpoke · verify voice sessions",
  "CampusCue · test with a real club",
  "a poetry archive that annotates itself",
  "markerless mocap on a single phone camera",
];

export const currentlyBoard = [
  "Iterating on Quests (beta)",
  "Fixing mocap pipeline (again)",
  "CyberBio v2 ideas",
  "Planning what to break next",
];

export const sideRepos = [
  { name: "eeg-svd", href: "https://github.com/Mrudula-itsjuzme/EEG-signal-reconstruction-using-SVD", note: "SVD-based artifact removal" },
  { name: "aircraft-yolo", href: "https://github.com/Mrudula-itsjuzme/aircraft-data-training", note: "YOLOv8 aircraft detection pipeline" },
  { name: "ai-greenhouse", href: "https://github.com/Mrudula-itsjuzme/ai_greenhouse", note: "Arduino smart greenhouse" },
  { name: "noise-regulation", href: "https://github.com/Mrudula-itsjuzme/noise-regulation", note: "ESP32 acoustic monitoring" },
  { name: "cancer-genes", href: "https://github.com/Mrudula-itsjuzme/cancer-driver-gene-classification-ml", note: "bioinformatics ML pipeline" },
  { name: "dqn-tictactoe", href: "https://github.com/Mrudula-itsjuzme/tic-tac-toe-double-dqn", note: "double DQN reinforcement learning" },
  { name: "recipes-bot", href: "https://github.com/Mrudula-itsjuzme/recipes-chatbot-image", note: "multimodal recipe assistant" },
  { name: "osi-sim", href: "https://github.com/Mrudula-itsjuzme/osi-model-simulation-python", note: "layer-wise OSI simulation" },
  { name: "rasa-bot", href: "https://github.com/Mrudula-itsjuzme/Rasa-bot", note: "intent-classified chatbot framework" },
  { name: "microservices", href: "https://github.com/Mrudula-itsjuzme/microservices", note: "distributed architecture prototype" },
  { name: "c-syscalls", href: "https://github.com/Mrudula-itsjuzme/file-management-system-c-syscalls", note: "unix file management in C" },
];

export const quote =
  "\u201cYou don't have to have it all figured out. You just have to be curious enough to keep building.\u201d";
