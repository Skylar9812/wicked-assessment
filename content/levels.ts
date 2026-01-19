export type LevelChoice = {
  id: string;
  label: string;
  feedbackTitle: string;
  feedbackBody: string;
};

export type LevelContent = {
  level: number;
  title: string;
  scenario: string;
  choices: LevelChoice[];
  takeaway: string;
  researchSnapshots: string[]; // 2 items
  tryTomorrow: string;
};

export const LEVELS: Record<string, LevelContent> = {
  "1": {
    level: 1,
    title: "Level 1 — The Too-Perfect Submission",
    scenario:
      "It’s Monday morning. You open a paper that is clean, confident, and perfectly structured—almost textbook perfect. The student rarely speaks in class and usually writes more simply. Do you act on the vibe, or stick strictly to the product?",
    choices: [
      {
        id: "A",
        label: "Grade it as-is, based on the final product",
        feedbackTitle: "Fast, clean, and low drama",
        feedbackBody:
          "Upside: You avoid false accusations and keep grading efficient.\nTrade-off: You may drift toward assessing polished output over learning evidence; classmates may quietly lose trust.\nResearch lens: Under GenAI uncertainty, grading can lean on implicit value-judgements, increasing inconsistency and perceived unfairness.",
      },
      {
        id: "B",
        label: "Ask the student to explain their process (without mentioning AI)",
        feedbackTitle: "You redirect the conversation to learning evidence",
        feedbackBody:
          "Upside: You can assess reasoning, decisions, verification, and revision.\nTrade-off: The student may feel singled out; workload rises—especially in large classes.\nResearch lens: Process-focused dialogue can reduce adversarial dynamics, but requires careful framing to protect trust.",
      },
      {
        id: "C",
        label: "Run a random author debrief for everyone (short, low-stakes)",
        feedbackTitle: "Verification becomes a normal course routine",
        feedbackBody:
          "Upside: Less targeting; shared expectations become clearer.\nTrade-off: Logistics and time costs; sampling must be justified.\nResearch lens: Mechanism-based, non-punitive verification can be a sustainable way to manage uncertainty.",
      },
    ],
    takeaway:
      "When you don’t have hard proof, your real decision is how to manage uncertainty—not how to ‘catch’ someone.",
    researchSnapshots: [
      "Under GenAI uncertainty, grading can drift toward implicit judgements about effort/intent, increasing inconsistency.",
      "Mechanism-based, normalized verification can protect trust better than ad-hoc suspicion.",
    ],
    tryTomorrow:
      "Use a 3-question Author Debrief: (1) hardest decision + why, (2) how you checked reliability, (3) what you’d revise next and why.",
  },

  "2": {
    level: 2,
    title: "Level 2 — “I Only Used It to Polish My English”",
    scenario:
      "A student says: “I wrote the ideas myself. I only used a tool to make my English clearer. If that’s not allowed, people like me will always be disadvantaged.”",
    choices: [
      {
        id: "A",
        label: "Allow language polishing, but require a simple one-line note",
        feedbackTitle: "Clear boundary, low burden",
        feedbackBody:
          "Upside: Easy to follow and supports language equity.\nTrade-off: A one-liner doesn’t show what changed; ‘polishing’ can slide into rewriting.\nResearch lens: Simple rules can create grey zones and enforcement gaps.",
      },
      {
        id: "B",
        label: "Require a detailed usage note (what, where, how it changed)",
        feedbackTitle: "Transparency increases",
        feedbackBody:
          "Upside: Students see what you value; fewer misunderstandings.\nTrade-off: Paperwork grows; learning can become compliance theatre.\nResearch lens: Transparency helps, but can increase administrative load and performative reporting.",
      },
      {
        id: "C",
        label: "Split the rubric: expression vs academic judgement and evidence",
        feedbackTitle: "You shift the target of assessment",
        feedbackBody:
          "Upside: Reduces punishment for language support; focuses on reasoning and evidence.\nTrade-off: Requires clear rubric explanation; colleagues may worry about outsourcing.\nResearch lens: Clarifying what evidence you assess reduces conflict about tools.",
      },
    ],
    takeaway:
      "You’re not deciding ‘polish or not’; you’re making rules executable without creating new inequities.",
    researchSnapshots: [
      "Narrow ‘original work’ rules can hide inequities and produce enforcement dilemmas.",
      "Re-centering criteria on evidence and judgement reduces grey-zone conflict.",
    ],
    tryTomorrow:
      "Publish a 1-page guide: What’s okay / what needs explanation / what triggers verification—with 3 concrete examples.",
  },

  "3": {
    level: 3,
    title: "Level 3 — The Department Wants One Rule for Everyone",
    scenario:
      "A colleague says: “We need one AI rule across the whole department, otherwise students will complain it’s unfair.” Your courses are wildly different from others.",
    choices: [
      {
        id: "A",
        label: "Standardize to the strictest rule for every course",
        feedbackTitle: "Simple to defend, easy to message",
        feedbackBody:
          "Upside: Looks consistent and reduces short-term arguments.\nTrade-off: Misfit across disciplines leads to workarounds and superficial compliance.\nResearch lens: Oversimplified policy framing can produce strong-looking rules that fail in practice.",
      },
      {
        id: "B",
        label: "Standardize to the loosest rule; let each course decide",
        feedbackTitle: "Maximum flexibility",
        feedbackBody:
          "Upside: Discipline-fit and innovation.\nTrade-off: Students compare courses; staff question standards.\nResearch lens: Differences aren’t automatically unfair—silence about reasons often is.",
      },
      {
        id: "C",
        label: "Standardize principles, not identical rules (publish 3 required items)",
        feedbackTitle: "A shared logic, not forced sameness",
        feedbackBody:
          "Upside: Keeps disciplinary fit while giving students a consistent explanation framework.\nTrade-off: Increases design and writing work; needs templates/examples.\nResearch lens: Transparent rationales reduce friction but cost effort.",
      },
    ],
    takeaway:
      "Students don’t always need identical rules—they need clear reasons for differences.",
    researchSnapshots: [
      "Problem framing in policy shapes which solutions become visible and which stay silent.",
      "Transparency systems can protect trust better than fake uniformity.",
    ],
    tryTomorrow:
      "Create a department template: six sentences each course must fill (purpose, allowed uses, required evidence, verification method, exceptions, appeals).",
  },

  "4": {
    level: 4,
    title: "Level 4 — Can I Use AI to Help Me Mark?",
    scenario:
      "You have 180 submissions. At 2 a.m., you paste one into an AI tool to draft feedback. Then you pause: am I sending student work to a third party? Did students consent? Does the university allow this?",
    choices: [
      {
        id: "A",
        label: "Use AI only for generic feedback phrasing (no student text)",
        feedbackTitle: "Lower risk, partial efficiency",
        feedbackBody:
          "Upside: Time saved with far less privacy/IP risk.\nTrade-off: Generic feedback can become shallow; you must contextualize.\nResearch lens: Risk depends on what data you share, who can access it, and retention/training practices.",
      },
      {
        id: "B",
        label: "Use AI with student text, but disclose it clearly in the course",
        feedbackTitle: "Transparent, but not risk-free",
        feedbackBody:
          "Upside: Fewer trust shocks; students aren’t surprised.\nTrade-off: Transparency doesn’t erase governance risk; consent may be constrained by power.\nResearch lens: Teacher–student power dynamics complicate ‘consent’ and responsibility boundaries.",
      },
      {
        id: "C",
        label: "Don’t use external AI; use approved tools or fully manual marking",
        feedbackTitle: "Lowest governance risk",
        feedbackBody:
          "Upside: Least controversy.\nTrade-off: Workload may become unsustainable; feedback quality can suffer.\nResearch lens: Sustainability is also an ethical value—burnout is a system failure.",
      },
    ],
    takeaway:
      "This isn’t ‘Can I use AI?’—it’s ‘Who carries which risk, and who gets to choose?’",
    researchSnapshots: [
      "Staff use of AI raises privacy, IP, governance, and power-relation questions.",
      "Transparency reduces trust shock, but doesn’t eliminate structural risk.",
    ],
    tryTomorrow:
      "Add a minimal statement: “I may use tools to draft feedback language; I will not upload your full submission; I remain responsible for final grading.”",
  },

  "5": {
    level: 5,
    title: "Level 5 — Oral Check-Ins: Students Say It’s Unfair",
    scenario:
      "You add a 5-minute oral check-in to confirm authorship. Students push back: “I freeze in interviews.” “My English isn’t strong.” “This assumes we cheat.”",
    choices: [
      {
        id: "A",
        label: "Keep it, but offer equivalent formats (live/audio/screen recording/pairs)",
        feedbackTitle: "Verification with flexibility",
        feedbackBody:
          "Upside: Preserves verification while supporting diverse students.\nTrade-off: More logistics; equivalence must be defined.\nResearch lens: Fairness is often equitable opportunity rather than identical form; punitive-feeling checks harm trust.",
      },
      {
        id: "B",
        label: "Remove oral checks; require a process pack (drafts/versions/reflection)",
        feedbackTitle: "More learning evidence, less anxiety",
        feedbackBody:
          "Upside: Reduces stress; shifts focus to learning process.\nTrade-off: Artifacts can be staged; review workload increases.\nResearch lens: Evidence-chain approaches can be robust but can become compliance theatre if poorly designed.",
      },
      {
        id: "C",
        label: "Do random checks; checked students can earn a small bonus (not a penalty)",
        feedbackTitle: "Lower fear, different fairness debate",
        feedbackBody:
          "Upside: Reduces conflict; moves from punishment to reward.\nTrade-off: May feel luck-based; sampling design must be explained.\nResearch lens: Sustainable uncertainty management requires attention to distributional fairness perceptions.",
      },
    ],
    takeaway:
      "You’re not choosing a verification method—you’re choosing a classroom climate.",
    researchSnapshots: [
      "Verification measures strongly shape trust and student experience.",
      "Interrogation-like designs increase concealment and conflict.",
    ],
    tryTomorrow:
      "Rename it ‘Show & Tell’ and publish an example answer card (what it assesses / what it doesn’t).",
  },

  "6": {
    level: 6,
    title: "Level 6 — Output Improved, But Discussion Got Worse",
    scenario:
      "You allow AI openly. Two weeks later, everyone submits something ‘complete,’ but class discussion is thinner and submissions feel strangely similar. Students are optimizing speed, not thinking.",
    choices: [
      {
        id: "A",
        label: "Tighten boundaries in key sections (e.g., conclusions/reasoning must be student-written)",
        feedbackTitle: "Protect core thinking skills",
        feedbackBody:
          "Upside: Reduces sameness and protects key capabilities.\nTrade-off: Boundary disputes return; students may feel rules are shifting.\nResearch lens: Rule changes can affect trust if students don’t understand what capability is being protected.",
      },
      {
        id: "B",
        label: "Keep it open, but add criteria for judgement (uniqueness, trade-offs, verification steps)",
        feedbackTitle: "Shift competition from speed to judgement",
        feedbackBody:
          "Upside: Better alignment with authentic knowledge work.\nTrade-off: Needs exemplars; students may feel uncertain initially.\nResearch lens: Re-centering on judgement and verification supports deeper learning outcomes.",
      },
      {
        id: "C",
        label: "Redesign tasks: generation is step 1; step 2 must critique, refute, or compare failure cases",
        feedbackTitle: "Make AI output a learning object",
        feedbackBody:
          "Upside: Similarity drops; discussion returns.\nTrade-off: Requires onboarding and more prep.\nResearch lens: Treating AI outputs as contestable objects supports learning in complex problem spaces.",
      },
    ],
    takeaway:
      "Openness isn’t ‘anything goes’—you still need a second step that forces thinking.",
    researchSnapshots: [
      "When assessment rewards polished output, learning can be displaced by completion behavior.",
      "Making AI output a target for critique shifts tasks back to thinking and evidence.",
    ],
    tryTomorrow:
      "Add one required section: “Where I disagree with the tool (and why).”",
  },
};
