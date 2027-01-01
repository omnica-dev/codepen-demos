// Department catalog ported from departments/*/index.html (44 built · 29 roadmap, honest labels).
export const DEPARTMENTS = [
  {
    "slug": "omnimed",
    "name": "OmniMed",
    "freq": 88.7,
    "icon": "\u271a",
    "category": "Healthcare & clinical systems",
    "mission": "Clinical systems and care operations that keep patients, caregivers, and records in sync.",
    "tagline": "Software for care \u2014 clinics, home health, and appointments that do not fall through the cracks.",
    "examples": [
      "Secure visit & telehealth tools",
      "Appointment reminders that actually land",
      "Care-team scheduling & visit proof"
    ],
    "built": [
      {
        "status": "Prototype",
        "name": "Kept",
        "desc": "Smart appointment reminders for overloaded schedules: when too much is going on, appointments and their details get forgotten. Kept makes sure they don't \u2014 for individuals and for businesses whose clients no-show."
      },
      {
        "status": "Demo",
        "name": "Home Care Agency Site + Caregiver Hiring Funnel",
        "desc": "Agency website with a caregiver hiring funnel built in \u2014 clear services for families, a straight application path for caregivers."
      },
      {
        "status": "Prototype",
        "name": "Home Care Ops",
        "desc": "Day-to-day operations tooling for home care \u2014 the scheduling and follow-up glue agencies run on."
      },
      {
        "status": "Prototype",
        "name": "ShiftBridge",
        "desc": "Caregiver handoff helper \u2014 structured shift notes so nothing important gets lost between caregivers. AI behavior is simulated in this prototype."
      },
      {
        "status": "Prototype",
        "name": "EHR Prototype",
        "desc": "Electronic health records prototype: patient records, scheduling, vitals dashboard, and analytics \u2014 a Python/PyQt6 app alongside a Go microservices backend (patient service implemented, 21 more services scaffolded), a React/TypeScript patient portal, and a data-quality CLI, packaged with Docker. Mock data only. Long-term plan: migrate to Java as an enterprise app."
      },
      {
        "status": "Prototype",
        "name": "SecureRX",
        "desc": "Blockchain-based prescription management prototype: immutable, signed prescriptions verified across multiple nodes, with a REST API and CLI, Prometheus/Grafana monitoring, and Docker packaging. Rust core with a TypeScript front end. No compliance certification is claimed."
      },
      {
        "status": "Prototype",
        "name": "OmniVisit Clinic",
        "desc": "Secure video visits for small clinics and telehealth practices \u2014 a waiting room, single-use invite links, and a telehealth consent gate before anyone joins. No recording and no PHI stored by default. Rust core with a JavaScript front end. HIPAA-aligned and compliance-ready by design; no certification is claimed."
      },
      {
        "status": "Prototype",
        "name": "OmniVisit Home Care",
        "desc": "Secure video for home-care agencies \u2014 client check-ins, family conferences, and caregiver supervision, with a waiting room, single-use invite links, and a consent gate before anyone joins. Rust core with a JavaScript front end. HIPAA-aligned and compliance-ready by design; no certification is claimed."
      },
      {
        "status": "Prototype",
        "name": "VisitProof",
        "desc": "Caregiver visit verification \u2014 check-in and check-out, late and missed visit detection, a supervisor dashboard, and credential expiry alerts. Runs on demo data in this prototype; EVV is on the roadmap and not claimed today. Free 14-day pilot, then $49/month per location."
      }
    ],
    "roadmap": [
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Virtual Patient Assistant",
        "desc": "Planned OmniMed concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Predictive Risk Analytics",
        "desc": "Planned OmniMed concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Post-Discharge Monitoring",
        "desc": "Planned OmniMed concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "TeleProcedure Support",
        "desc": "Planned OmniMed concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      }
    ]
  },
  {
    "slug": "omnimanu",
    "name": "OmniManu",
    "freq": 91.3,
    "icon": "\u2699",
    "category": "Manufacturing & industrial",
    "mission": "Industrial systems for making, inspecting, and moving physical work with less waste.",
    "tagline": "For makers and manufacturers: quote faster, track jobs, ditch the spreadsheet pile.",
    "examples": [
      "Instant quote calculators",
      "Job & work-order tracking",
      "Inventory & asset checklists"
    ],
    "built": [
      {
        "status": "Demo",
        "name": "Local Trades Booked-Jobs Site",
        "desc": "A booked-jobs website for local trades \u2014 services, proof of work, and a straight line to requesting a job."
      },
      {
        "status": "Prototype",
        "name": "SmartFactory",
        "desc": "Manufacturing defect tracking and smart production adjustments \u2014 defect logging with images, a supervisor dashboard with charts and metrics, and role-based access for Admin, Operator, and Supervisor. React, TypeScript, Tailwind, and Vite on the front end; Node, Express, and PostgreSQL behind it, packaged with Docker."
      }
    ],
    "roadmap": [
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "MedFabric",
        "desc": "Planned OmniManu concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "AI QC Inspector",
        "desc": "Planned OmniManu concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "NanoTrack",
        "desc": "Planned OmniManu concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Sustainable Supply Analytics",
        "desc": "Planned OmniManu concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Automated Compliance Auditing",
        "desc": "Planned OmniManu concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      }
    ]
  },
  {
    "slug": "omnitrack",
    "name": "OmniTrack",
    "freq": 94.1,
    "icon": "\u25c9",
    "category": "Asset, logistics & visibility",
    "mission": "Knowing where things are, what condition they're in, and what needs attention next.",
    "tagline": "Assets, vendors, invoices and obligations \u2014 tracked before they bite.",
    "examples": [
      "Asset & equipment tracking",
      "Vendor & agreement trackers",
      "Invoice follow-up that chases itself"
    ],
    "built": [
      {
        "status": "Prototype",
        "name": "AssetCheck",
        "desc": "QR-label asset checkout for tools and equipment \u2014 scan to check out, scan to return, with printable labels, overdue and maintenance alerts, and a full audit history. OmniTrack's first built product. Free 14-day pilot, then $49/month per location."
      }
    ],
    "roadmap": [
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "IoT Asset Tracker",
        "desc": "Planned OmniTrack concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "OmniSim",
        "desc": "Planned OmniTrack concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Interoperability Hub",
        "desc": "Planned OmniTrack concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Cold Chain Optimizer",
        "desc": "Planned OmniTrack concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Outcome Analytics Platform",
        "desc": "Planned OmniTrack concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      }
    ]
  },
  {
    "slug": "omnisafe",
    "name": "OmniSafe",
    "freq": 96.5,
    "icon": "\u26e8",
    "category": "Safety, security & compliance",
    "mission": "Safety, security, and compliance tooling with a human approving consequential actions.",
    "tagline": "Security for small teams: see your exposure, fix what matters first. Authorized-scope only.",
    "examples": [
      "Exposure & vulnerability reporting",
      "Hardening checklists, human-approved",
      "Audit-ready activity logs"
    ],
    "built": [
      {
        "status": "In development",
        "name": "Loopwarden",
        "desc": "Modular red/blue team security tooling: find it, approve the fix, prove it's closed \u2014 with a human confirming every action. Guided edition (GUI) for non-CLI users, Core edition (CLI) for technical teams."
      },
      {
        "status": "Prototype",
        "name": "RobustAI",
        "desc": "Machine-learning robustness evaluation \u2014 how models hold up under noise and adversarial perturbations, with tests, Docker, CI, and a dashboard."
      },
      {
        "status": "Prototype",
        "name": "SafeGuardAI",
        "desc": "AI safety and alignment evaluation with a Streamlit dashboard \u2014 checking model behavior against safety expectations before it ships."
      },
      {
        "status": "Prototype",
        "name": "SecureML",
        "desc": "ML security and privacy evaluation against adversarial attacks \u2014 where a model leaks, and where it can be pushed around."
      },
      {
        "status": "Prototype",
        "name": "Vendor & BAA Compliance Tracker",
        "desc": "BAA status for every vendor that touches PHI \u2014 30/60/90-day expiry alerts and red flags where a BAA is missing entirely. Stores links only, not documents, and does not certify compliance. Free 14-day pilot, then $49/month per location."
      },
      {
        "status": "Prototype",
        "name": "VerifyFirst",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): impersonation, payment, and reset verification before money or access moves \u2014 a human confirms, every time. Defensive, authorized use only; Python prototype, Rust migration planned. Free 14-day pilot, then $49/month per location."
      },
      {
        "status": "Prototype",
        "name": "Shadow AI Inventory",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): inventory the unapproved AI tools your team is already using and surface the data-leak risk that comes with them. Defensive, authorized use only; Python prototype, Rust migration planned. Free 14-day pilot, then $49/month per location."
      },
      {
        "status": "Prototype",
        "name": "PromptShield for Bots",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): prompt-injection, PII, and tool-permission guardrails for your own bots, so a clever prompt can't talk them out of their rules. Defensive, authorized use only; Python prototype, Rust migration planned. Free 14-day pilot, then $49/month per location."
      },
      {
        "status": "Prototype",
        "name": "Loopwarden AI-Speed Patch Watch",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): known-exploited vulnerability urgency from a local feed, so patching order follows what attackers are actually exploiting. Defensive, authorized use only; Python prototype, Rust migration planned. Free 14-day pilot, then $79/month per location (pilot pricing hypothesis)."
      },
      {
        "status": "Prototype",
        "name": "Vendor & AI BAA Tracker+",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): an AI vendor registry with BAA status and renewal tracking, extending the Vendor & BAA Compliance Tracker to AI services. Defensive, authorized use only; Python prototype, Rust migration planned. Free 14-day pilot, then $49/month per location."
      },
      {
        "status": "Prototype",
        "name": "Fake Document Triage",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): consistency flags on documents that deserve a second look. It flags \u2014 it never certifies authenticity, and a human makes the call. Defensive, authorized use only; Python prototype, Rust migration planned. Free 14-day pilot, then $49/month per location."
      },
      {
        "status": "Prototype",
        "name": "Help-Desk Reset Guard",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): identity proofing and manager-approved resets, so the help desk stops being the easiest way into your systems. Defensive, authorized use only; Python prototype, Rust migration planned. Free 14-day pilot, then $79/month per location (pilot pricing hypothesis)."
      },
      {
        "status": "Prototype",
        "name": "Phish Drill: AI Edition",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): authorized, clearly labeled training for AI-era phishing \u2014 cloned voices, forged threads, too-perfect lures. No credential harvesting, ever. Defensive, authorized use only; Python prototype, Rust migration planned. $249 one-time, plus $49/month refresh."
      },
      {
        "status": "Prototype",
        "name": "Bot & Credential Watch",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): login-log anomaly spotting with concrete rate-limit advice, so credential attacks surface before they succeed. Defensive, authorized use only; Python prototype, Rust migration planned. Free 14-day pilot, then $49/month per location."
      },
      {
        "status": "Prototype",
        "name": "AI Incident Playbook Kit",
        "desc": "OmniWarden AI-defense suite (OmniSafe \u00d7 OmniAI): incident playbooks, communications templates, and evidence checklists ready before the bad day \u2014 for impersonation, forged documents, and AI-assisted attacks. Defensive, authorized use only; Python prototype, Rust migration planned. $249 one-time."
      }
    ],
    "roadmap": [
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "SterileAI",
        "desc": "Planned OmniSafe concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Patient Safety Leaderboard",
        "desc": "Planned OmniSafe concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Smart PPE Monitoring",
        "desc": "Planned OmniSafe concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Mental Load & Fatigue Tracker",
        "desc": "Planned OmniSafe concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Procedure Risk Analytics",
        "desc": "Planned OmniSafe concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      }
    ]
  },
  {
    "slug": "omniai",
    "name": "OmniAI",
    "freq": 99.3,
    "icon": "\u25ce",
    "category": "AI & cognitive systems",
    "mission": "AI that sorts, drafts, and supports decisions \u2014 with its limits labeled, not hidden.",
    "tagline": "Practical AI that answers, drafts, sorts and summarizes \u2014 a human approves what sends.",
    "examples": [
      "Support & sales assistant clusters",
      "Lead triage & follow-up drafts",
      "Inbox & document summarizers"
    ],
    "built": [
      {
        "status": "Prototype",
        "name": "LeadLift",
        "desc": "An AI assistant concept for local businesses \u2014 turning inquiries into booked work instead of a pile of messages. AI behavior is simulated in this prototype."
      },
      {
        "status": "Prototype",
        "name": "ClearPile",
        "desc": "An overload inbox that sorts the pile \u2014 what's urgent, what can wait, what can go. AI behavior is simulated in this prototype."
      },
      {
        "status": "Prototype",
        "name": "SavePoint",
        "desc": "A game-review companion for writers \u2014 notes, structure, and drafts kept in one place. AI behavior is simulated in this prototype."
      },
      {
        "status": "Prototype",
        "name": "AI App Suite",
        "desc": "Four AI app prototypes \u2014 LeadLift, ShiftBridge, ClearPile, and SavePoint \u2014 with simulated in-browser AI showing each workflow end to end."
      },
      {
        "status": "Prototype",
        "name": "AI Chatbot",
        "desc": "Context-aware chatbot built on embeddings with a FastAPI backend and Docker packaging \u2014 answers grounded in your own material."
      },
      {
        "status": "Prototype",
        "name": "Support & Sales Cluster",
        "desc": "Six supervised bots \u2014 intake, support, sales qualification, claims critic, memory-keeper, and follow-up drafter \u2014 that answer only from your knowledge base at your exact published prices and escalate anything they don't know. Nothing sends without passing an approval queue. Offline local pilot; sending is simulated in this prototype. Free 14-day pilot, then $49/month per location."
      },
      {
        "status": "Prototype",
        "name": "Build Team Cluster",
        "desc": "Seven supervised bots \u2014 planner, architect, builder, reviewer, tester, memory-keeper, and release drafter \u2014 building small software in a sandbox behind approval gates with a full audit trail. Offline pilot today; live model and git integration are roadmap. Free 14-day pilot, then $49/month per location."
      }
    ],
    "roadmap": [
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Smart Policy Engine",
        "desc": "Planned OmniAI concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Predictive Workload Optimizer",
        "desc": "Planned OmniAI concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Clinical Decision Support AI",
        "desc": "Planned OmniAI concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "AI Training Simulator",
        "desc": "Planned OmniAI concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Cross-Domain Insight Engine",
        "desc": "Planned OmniAI concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      }
    ]
  },
  {
    "slug": "omniflow",
    "name": "OmniFlow",
    "freq": 101.7,
    "icon": "\u224b",
    "category": "Data systems & intelligence",
    "mission": "Data systems led by flagship OmniData, turning scattered records into operational flow.",
    "tagline": "Workflow and data plumbing (flagship OmniData) so your tools stop fighting.",
    "examples": [
      "Booking & intake flows",
      "Dashboards that stay current",
      "Automations between apps you own"
    ],
    "built": [
      {
        "status": "Demo",
        "name": "Cleaning Instant-Quote Site",
        "desc": "Visitors price their own cleaning in under a minute and hand over their details to book."
      },
      {
        "status": "Prototype",
        "name": "Home Services Quote",
        "desc": "Fast, structured quoting for home-service businesses \u2014 consistent prices, professional presentation."
      },
      {
        "status": "Prototype",
        "name": "Document Chase",
        "desc": "Automated, polite chasing for the documents clients owe you \u2014 so staff stop being the reminder system."
      },
      {
        "status": "Prototype",
        "name": "Practical Software Suite",
        "desc": "Nine single-file practical-tool prototypes for service businesses \u2014 quoting, care operations, document follow-up, and more \u2014 with a showcase hub. Home Services Quote, Home Care Ops, and Document Chase lead the pitch order."
      },
      {
        "status": "Demo",
        "name": "Landing Pages",
        "desc": "Two landing page builds \u2014 focused, single-message pages that turn a click into a call, signup, or quote request. This is the proof behind our Campaign Landing Page service: $249 standalone, $149 added to any site build."
      },
      {
        "status": "Prototype",
        "name": "InvoiceChase",
        "desc": "Invoice follow-up that escalates politely \u2014 aging at a glance, a friendly-to-firm reminder sequence, partial-payment tracking, and promise holds when a client commits to a date. Sending is simulated in this prototype; reminders export as .eml drafts. Free 14-day pilot, then $49/month per location."
      }
    ],
    "roadmap": []
  },
  {
    "slug": "rnd",
    "name": "R&D",
    "freq": 104.9,
    "icon": "\u2697",
    "category": "Research & experimental",
    "mission": "Research, labs, and original games \u2014 ideas being proven before they become products.",
    "tagline": "The lab: tomorrow's Omnica products with pilot partners \u2014 29 on the roadmap.",
    "examples": [
      "Pilot programs for upcoming tools",
      "Roadmap previews, early pricing",
      "Help shape what ships next"
    ],
    "built": [
      {
        "status": "In development",
        "name": "Grail Game",
        "desc": "An old-school ASCII-art text adventure with a typed parser and a silliness score \u2014 original parody writing, playable in the browser with a Python edition alongside."
      },
      {
        "status": "In development",
        "name": "Chronicles of Ethiria",
        "desc": "An original RPG / trading-card game world in design \u2014 cards, characters, and systems built from scratch."
      },
      {
        "status": "Prototype",
        "name": "Family MMO Lab",
        "desc": "A family MMO lab running as Docker Compose microservices \u2014 launcher, BrowserQuest world, auth, and admin as separate services."
      }
    ],
    "roadmap": [
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Next-Gen Drug Discovery AI",
        "desc": "Planned R&D concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "BioSensor Prototypes",
        "desc": "Planned R&D concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Autonomous Surgical Robotics",
        "desc": "Planned R&D concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Synthetic Tissue & Material Research",
        "desc": "Planned R&D concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      },
      {
        "status": "Roadmap \u2014 not yet built",
        "name": "Human-Machine Workflow Studies",
        "desc": "Planned R&D concept. Listed to show direction, not as a current offering. Ask if it matches a problem you have \u2014 pilot partners shape what ships."
      }
    ]
  }
];
