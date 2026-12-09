import type { EventConfig } from "./types";

const organizingInstitution = "SWAN Lab, IIT Kharagpur";

/**
 * Swasthya4All — single source of truth for public event content.
 *
 * Sources: "Plan.docx" (Event Concept + Execution Playbook v1.0) and
 * "Planning.pptx" (internal organising meeting deck), both 27 Oct 2026.
 * See docs/CONTENT-SOURCES.md for how each fact was verified and which
 * conflicts were resolved.
 *
 * Rules for editors:
 * - Anything not yet approved for publication stays `pending`; pending
 *   values and their internal notes are never rendered.
 * - Registration links and the contact address come from environment
 *   variables (see .env.example), not from this file.
 * - Do not add prize amounts, sponsor logos or IEEE/ComSoc branding until
 *   coordination has approved them.
 */
export const event: EventConfig = {
  identity: {
    name: "Swasthya4All",
    organizingInstitution,
    shortName: "Swasthya4All",
    theme: "IoT & AI for Rural and Tribal Healthcare",
    format: "Lectures and Tutorials, Research Collaboration, and Startup Showcase",
    description:
      "A two-day workshop on improving healthcare access for tribal and underserved rural communities through the Internet of Things (IoT) and Artificial Intelligence (AI).",
  },

  dates: {
    status: "confirmed",
    value: { start: "2026-12-15", end: "2026-12-16", timeZone: "Asia/Kolkata" },
  },

  venue: {
    status: "confirmed",
    value: {
      name: "Nazrul Kalakshetra",
      city: "Agartala",
      address: "Nazrul Kalakshetra, Agartala, Tripura",
    },
  },

  tracks: [
    {
      id: "rural-comm",
      number: "01",
      title: "Rural Communications",
      summary: "Bridging connectivity gaps for a stronger India.",
      description:
        "Design communication solutions that bridge the connectivity gap in rural India — from community wireless and mesh networks to affordable last-mile backhaul and emergency links.",
      focus: ["Wireless communication", "Community networks", "Last-mile connectivity"],
      glyph: "mesh",
    },
    {
      id: "ai-ml",
      number: "02",
      title: "AI/ML for Rural India",
      summary: "Innovative solutions for real-world impact.",
      description:
        "Apply artificial intelligence and machine learning to solve real connectivity and networking challenges in rural India — from intelligent routing and spectrum management to predictive maintenance.",
      focus: ["Artificial intelligence", "Machine learning", "Network optimisation"],
      glyph: "optimise",
    },
  ],

  ideathon: {
    maxTeamSize: 2,
    shortlistedTeams: 20,
    reserveTeams: "3–5",
    pitch: { presentationMinutes: 5, questionMinutes: 2 },
    applicationIncludes: [
      "A 300–500 word abstract of your idea",
      "A summary of the networking architecture",
      "The challenge track you are entering",
      "An optional architecture diagram",
      "A declaration that the work is original",
    ],
    rules: [
      "Every idea needs a clear communications or networking component. Generic AI solutions without rural network innovation are out of scope.",
      "Hardware prototypes are not required.",
      "Prior work is allowed only if it is declared, and it is treated the same way for every team.",
      "All teams receive the same rules, time allotment, format and scoring categories.",
      "Judges disclose conflicts of interest, and tie-breaks are fixed in advance.",
    ],
    process: [
      { title: "Apply", detail: "Submit your idea and rural network concept." },
      { title: "Review", detail: "At least three reviewers score every application." },
      { title: "Shortlist", detail: "20 teams are invited on site, with 3⁠–⁠5 reserves." },
      { title: "Build", detail: "Develop the idea with on-site mentor support." },
      { title: "Pitch", detail: "Five minutes to present, two for questions." },
      { title: "Recognition", detail: "The top three solutions are recognised." },
    ],
    shortlistingRubric: [
      { criterion: "Relevance", weight: 40 },
      { criterion: "Novelty", weight: 25 },
      { criterion: "Feasibility", weight: 20 },
      { criterion: "Impact", weight: 15 },
    ],
    finalRubric: [
      { criterion: "Communication innovation", weight: 30 },
      { criterion: "Rural relevance", weight: 20 },
      { criterion: "Feasibility", weight: 20 },
      { criterion: "Cost and energy", weight: 15 },
      { criterion: "Impact", weight: 10 },
      { criterion: "Pitch", weight: 5 },
    ],
    recognition: "The top three teams are recognised at the closing session.",
    applicationDeadline: {
      status: "confirmed",
      value: "2026-11-05",
      previousValue: "2026-11-02",
    },
    shortlistAnnouncement: {
      status: "pending",
      internalNote:
        "Playbook: '7 Nov: 20-team shortlist'. Publish once the intake deadline is fixed.",
    },
  },

  registration: {
    ideathon: {
      kind: "ideathon",
      title: "Ideathon application",
      audience: "For BTech, MTech and PhD scholars with a rural networking idea.",
      summary:
        "Apply with an idea in one of the three tracks. Shortlisted teams develop and pitch it on site across both days.",
      steps: [
        "Choose a challenge track and write your abstract.",
        "Submit the application as a team leader, with an optional second member.",
        "Reviewers shortlist 20 teams; you will hear back by email.",
        "Shortlisted teams confirm their place and attend both days.",
      ],
      conditions: [
        "Up to two people per team.",
        "A clear communications or networking component is required.",
        "Submitting does not guarantee selection.",
      ],
      closed: false,
    },
  },

  programme: {
    status: "provisional",
    days: [
      {
        id: "day-1",
        label: "Day 1",
        theme: "Connected care and IoT",
        date: "2026-12-15",
        sessions: [
          { start: "09:00", end: "09:30", title: "Registration and welcome", kind: "ceremony" },
          { start: "09:30", end: "10:00", title: "Inaugural session", kind: "ceremony" },
          {
            start: "10:00",
            end: "11:20",
            title: "Invited lectures: government and industry",
            kind: "lecture",
          },
          { start: "11:20", end: "11:35", title: "Break", kind: "break" },
          {
            start: "11:35",
            end: "12:30",
            title: "Tutorial 1: Rural wireless, LPWAN and IoT for connected care",
            kind: "tutorial",
          },
          { start: "13:15", end: "14:00", title: "Lunch", kind: "break" },
          { start: "16:00", end: "16:15", title: "Break", kind: "break" },
          { start: "16:15", end: "17:00", title: "Invited lecture: industry", kind: "lecture" },
        ],
      },
      {
        id: "day-2",
        label: "Day 2",
        theme: "AI for rural healthcare",
        date: "2026-12-16",
        sessions: [
          { start: "09:00", end: "09:30", title: "Check-in", kind: "ceremony" },
          {
            start: "09:30",
            end: "10:20",
            title: "Tutorial 2: AI and connected devices for rural healthcare",
            kind: "tutorial",
          },
          { start: "10:20", end: "11:00", title: "Invited lecture: government", kind: "lecture" },
          { start: "11:00", end: "11:15", title: "Break", kind: "break" },
          { start: "12:30", end: "13:15", title: "Lunch", kind: "break" },
          {
            start: "16:15",
            end: "17:00",
            title: "Closing ceremony",
            kind: "ceremony",
          },
        ],
      },
    ],
  },

  organizers: [
    {
      name: "Prof. Sudip Misra",
      role: "Organizing Chair",
      affiliation: {
        status: "pending",
        internalNote: "Institution not stated in planning documents.",
      },
    },
    {
      name: "Dr. Joy Lal Sarkar",
      role: "Co-organizer",
      affiliation: {
        status: "confirmed",
        value: "Techno India Group",
      },
    },
    {
      name: "Dr. Arijit Roy",
      role: "Co-organizer",
      affiliation: {
        status: "pending",
        internalNote: "Institution not stated in planning documents.",
      },
    },
    {
      name: "Dr. Ayan Mondal",
      role: "Co-organizer",
      affiliation: {
        status: "pending",
        internalNote: "Institution not stated in planning documents.",
      },
    },
    {
      name: "Kumarjit Ray",
      role: "Event coordination",
      affiliation: {
        status: "pending",
        internalNote: "Institution not stated in planning documents.",
      },
    },
    {
      name: "Rajdeep Ghosh",
      role: "Event coordination",
      affiliation: {
        status: "pending",
        internalNote: "Institution not stated in planning documents.",
      },
    },
    {
      name: "Prolay Mallick",
      role: "Event coordination",
      affiliation: {
        status: "pending",
        internalNote: "Institution not stated in planning documents.",
      },
    },
    {
      name: "Arindom Aich",
      role: "Event coordination",
      affiliation: {
        status: "pending",
        internalNote: "Institution not stated in planning documents.",
      },
    },
  ],

  // C3 adds speakers here with `publication: "confirmed"` only after written acceptance.
  speakers: [],

  faq: [
    {
      id: "workshop-focus",
      question: "What is the workshop about?",
      answer: [
        "Swasthya4All focuses on healthcare access in tribal and underserved rural communities. It explores how connected devices and AI can help community health workers and rural clinics monitor patients remotely and follow up where connectivity is limited.",
      ],
    },
    {
      id: "programme-speakers",
      question: "Where can I find venue and speaker details?",
      answer: [
        `The workshop is organized by ${organizingInstitution} and takes place in Agartala, Tripura, India. Confirmed speakers will be listed on this page.`,
      ],
    },
  ],

  social: [],
};
