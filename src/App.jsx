import { useState } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
  Cloud,
  Code2,
  Workflow,
  BrainCircuit,
  Database,
  ShieldCheck,
  Terminal,
  GraduationCap,
  BriefcaseBusiness,
  ExternalLink,
  Play,
  CheckCircle2,
  Layers3,
  Zap,
  BookOpen,
  Lightbulb,
  Target,
  Sparkles,
} from "lucide-react";

const profile = {
  name: "Aditya Khorwal",
  email: "adikhorwal@gmail.com",
  location: "Bengaluru, Karnataka, India",
  github: "https://github.com/Adityakhorwal",
  linkedin: "https://www.linkedin.com/in/aditya-khorwal-a537062b8",
  headline: "Salesforce Developer | Apex · LWC · Flow · Agentforce",
};

// Keep project descriptions aligned with what is actually implemented in each repository.
const projects = [
  {
    number: "01",
    slug: "technova-customer-support",
    featured: true,
    // Replace these image filenames with your own TechNova screenshots if needed.
    thumbnail: "/images/technova/technova-thumbnail.png",
    category: "SALESFORCE · AGENTFORCE · AI",
    title: "AI-Powered Customer Support & Escalation Management System",
    short:
      "A Salesforce customer-support experience that brings AI assistance, case handling, priority governance and SLA escalation into one workflow.",
    story:
      "Customer-support teams need more than a chatbot. They need a connected process that can understand a customer's issue, create and track a case, and help authorized employees investigate what happened.",
    contribution:
      "I designed and built this project in a Salesforce Developer org to explore how Agentforce can work alongside standard Salesforce records, Flows, Prompt Builder and Apex logic.",
    capabilities: [
      "Customer-facing Agentforce support experience",
      "Prompt Builder for complaint classification and case summaries",
      "Flow-based case creation, tracking and escalation",
      "Apex logic for priority governance",
      "SLA due-date and breach-handling automation",
      "Internal case investigation experience",
    ],
    architecture: [
      "Agentforce handles the conversational support experience.",
      "Prompt Builder structures classification and summary outputs.",
      "Flows coordinate case operations, SLA calculations and escalation records.",
      "Apex applies priority validation and business rules.",
    ],
    stack: [
      "Agentforce",
      "Prompt Builder",
      "Apex",
      "Salesforce Flow",
      "Case",
      "Contact",
      "Escalation__c",
    ],
    github:
      "https://github.com/Adityakhorwal/-AI-Powered-Customer-Support-Escalation-Management-System",
    live: "https://orgfarm-34a250e209-dev-ed.develop.my.site.com/technovasupport",
    videos: [
      {
        label: "Project overview",
        src: "/videos/technova-overview.mp4",
        poster: "/images/technova/technova-overview.png",
      },
      {
        label: "Flow walkthrough",
        src: "/videos/technova-flow-demo.mp4",
        poster: "/images/technova/technova-flow-automation.png",
      },
    ],
    screenshots: [
      {
        label: "TechNova project overview",
        src: "/images/technova/technova-thumbnail.png",
      },
      {
        label: "Agentforce customer support experience",
        src: "/images/technova/technova-agentforce-chat.png",
      },
      {
        label: "Case management workspace",
        src: "/images/technova/technova-case-management.png",
      },
      {
        label: "Case management workspace",
        src: "/images/technova/technova-overview.png",
      },
    ],
    icon: BrainCircuit,
    status: "Built in Salesforce Developer org",
    reflection:
      "This project helped me connect declarative automation with code-based business rules and think about the difference between a customer-facing answer and an internal support investigation.",
  },
  {
    number: "03",
    slug: "leave-request-management",
    thumbnail: "/images/leave/my-leaves.png",
    category: "SALESFORCE · LWC · APEX",
    title: "Leave Request Management System",
    short:
      "A Salesforce application focused on employee leave requests and manager review workflows.",
    story:
      "Leave management is a familiar business process, but it still needs clear data handling, validation and a usable experience for employees and managers.",
    contribution:
      "I built this as a hands-on Salesforce project to practise connecting Lightning Web Components with Apex and Salesforce records.",
    capabilities: [
      "Employee leave-request interface",
      "Manager review workflow",
      "Date validation and record handling",
      "LWC-to-Apex interaction patterns",
      "Component data refresh concepts",
    ],
    architecture: [
      "Lightning Web Components provide the user interface.",
      "Apex supports server-side operations.",
      "SOQL retrieves the records required by the application.",
      "The UI uses Salesforce component patterns such as @wire and refreshApex.",
    ],
    stack: ["Lightning Web Components", "Apex", "SOQL", "@wire", "refreshApex"],
    github: "https://github.com/Adityakhorwal/Leave-tracking-system",
    videos: [],
    screenshots: [
      { label: "My leaves", src: "/images/leave/my-leaves.png" },
      {
        label: "Manager view of leave requests",
        src: "/images/leave/leave-requests.png",
      },
    ],
    icon: Workflow,
    status: "Project repository available",
    reflection:
      "This project gave me practical experience thinking through how a user action in an LWC maps to Salesforce data and server-side logic.",
  },
  {
    number: "02",
    slug: "ai-recruitment-system",
    thumbnail: "/images/recruitment/dashboard.png",
    category: "SALESFORCE · AI",
    title: "AI-Powered Recruitment System",
    short:
      "Salesforce recruitment management with a hiring dashboard, candidate pipeline and candidate workspace.",
    story:
      "Hiring involves many records and stages. This app brings them together in Salesforce.",
    contribution:
      "I built this as a hands-on Salesforce project covering hiring from job opening to offer.",
    capabilities: [
      "Hiring dashboard and charts",
      "Candidate pipeline by stage",
      "Candidate workspace with quick actions",
      "Resume analysis and interview records",
    ],
    architecture: [
      "A Salesforce Lightning app organises each stage of hiring.",
      "Records cover jobs, candidates, applications, interviews, feedback and offers.",
    ],
    stack: ["Salesforce", "Lightning App", "Custom Objects", "Dashboards"],
    github: "https://github.com/Adityakhorwal/Ai-Recruitment-system-",
    videos: [
      {
        label: "Dashboard and candidate pipeline",
        src: "/videos/recruitment-dashboard.mp4",
        poster: "/images/recruitment/dashboard.png",
      },
      {
        label: "Candidate workspace",
        src: "/videos/recruitment-workspace.mp4",
        poster: "/images/recruitment/workspace.png",
      },
    ],
    screenshots: [
      {
        label: "Recruitment dashboard",
        src: "/images/recruitment/dashboard.png",
      },
      { label: "Candidate pipeline", src: "/images/recruitment/pipeline.png" },
      {
        label: "Candidate workspace",
        src: "/images/recruitment/workspace.png",
      },
      {
        label: "Hiring trend and recent applications",
        src: "/images/recruitment/trends.png",
      },
    ],
    icon: Sparkles,
    status: "Project repository available",
    reflection:
      "This project helped me explore how AI-related ideas can be translated into an application workflow.",
  },
  {
    number: "04",
    slug: "banking-management-system",
    category: "SOFTWARE DEVELOPMENT",
    title: "Banking Management System",
    short:
      "A software project centred on banking-management operations and structured application workflows.",
    story:
      "Banking applications are a useful way to practise structured records, user actions and the rules that govern everyday transactions and account operations.",
    contribution:
      "I built this as a software-development project to strengthen my programming and application-logic fundamentals.",
    capabilities: [
      "Banking-management application features",
      "Record-oriented workflows",
      "Application logic and data handling",
      "Source implementation available in the repository",
    ],
    architecture: [
      "See the repository for the exact modules, technology choices and run instructions.",
      "This page intentionally avoids claiming features that are not verified here.",
    ],
    stack: [
      "Programming Fundamentals",
      "Database Concepts",
      "Application Logic",
    ],
    github: "https://github.com/Adityakhorwal/Banking-managment-system",
    videos: [],
    icon: Database,
    status: "Project repository available",
    reflection:
      "This project strengthened my understanding of how application features depend on consistent data and predictable business logic.",
  },
];

projects.sort((a, b) => a.number.localeCompare(b.number));

const projectDeepDive = {
  "technova-customer-support": {
    businessProblem: {
      heading:
        "Customer support breaks when conversations and operations are disconnected.",
      description:
        "Imagine a customer successfully paying ₹5,000 through UPI, but their subscription remains inactive. The customer contacts support. The support agent must understand the complaint, verify the payment, create a case, determine its priority, monitor the SLA and escalate it if necessary. If these steps are disconnected, the customer may experience repeated explanations, slow responses and unclear ownership.",
      painPoints: [
        "Customer complaints require manual interpretation and classification.",
        "Support agents need a consistent way to create and track cases.",
        "Incorrect priority assignment can affect which cases receive attention first.",
        "SLA breaches can go unnoticed without automated monitoring.",
        "Escalation history can be difficult for authorized employees to investigate.",
        "Internal investigation information must remain separate from customer-facing responses.",
      ],
      users: [
        "Customers seeking help with payments, subscriptions, accounts and technical problems.",
        "Support agents handling customer cases.",
        "Authorized support employees investigating complaints and escalations.",
      ],
    },
    solution: {
      heading: "A connected Salesforce support and escalation workflow.",
      description:
        "I designed TechNova to connect conversational AI with Salesforce case management, automation and server-side business rules. Instead of treating the chatbot as the entire solution, the project uses Agentforce as one part of a broader support workflow.",
      steps: [
        [
          "01",
          "Customer describes an issue",
          "The customer explains the problem through the Experience Cloud support experience.",
        ],
        [
          "02",
          "Agentforce understands the request",
          "Configured topics and instructions guide the agent to identify the support area and gather relevant information.",
        ],
        [
          "03",
          "AI-assisted classification",
          "Prompt Builder supports structured complaint classification and case-summary generation.",
        ],
        [
          "04",
          "Case management",
          "Flow-based actions support case creation and case tracking.",
        ],
        [
          "05",
          "Priority governance",
          "Apex logic applies priority defaults and validates priority changes against business rules.",
        ],
        [
          "06",
          "SLA monitoring",
          "Flows calculate response and resolution deadlines and identify SLA breaches.",
        ],
        [
          "07",
          "Escalation management",
          "Escalation records provide a structured way to track cases requiring further attention.",
        ],
        [
          "08",
          "Internal investigation",
          "An internal investigation experience is designed to retrieve case information and related escalation history for authorized employees.",
        ],
      ],
    },
    architecture: {
      heading: "How the Salesforce components work together.",
      components: [
        [
          "Experience Cloud",
          "Provides the customer-facing entry point for the support experience.",
        ],
        [
          "Agentforce",
          "Handles customer conversations using configured topics, instructions and actions.",
        ],
        [
          "Prompt Builder",
          "Supports complaint classification, case summaries and resolution-oriented prompts.",
        ],
        [
          "Salesforce Flow",
          "Coordinates case operations, SLA calculations, breach checks and escalation record creation.",
        ],
        [
          "Apex",
          "Enforces server-side priority defaults and validation rules.",
        ],
        [
          "Salesforce data model",
          "Uses Case, Contact and Escalation__c for the active project scope.",
        ],
      ],
      dataModel: [
        [
          "Case",
          "Stores customer issues, descriptions, status, priority, classification and SLA-related information.",
        ],
        [
          "Contact",
          "Represents the customer associated with a support interaction.",
        ],
        [
          "Escalation__c",
          "Stores escalation records associated with support cases.",
        ],
      ],
    },
    implementation: {
      heading: "The implementation decisions behind the project.",
      sections: [
        {
          title: "Agentforce configuration",
          points: [
            "Created a customer-support agent for the TechNova scenario.",
            "Organized support responsibilities into topics covering complaints, accounts, billing, technical problems, case management, knowledge assistance and escalation.",
            "Configured instructions to prevent fabricated case information and unsupported resolution claims.",
            "Designed separate customer-facing and internal investigation responsibilities.",
          ],
        },
        {
          title: "Prompt Builder",
          points: [
            "Designed prompts for complaint classification.",
            "Created case-summary generation logic.",
            "Used structured case information to support internal investigation.",
            "Kept reported customer statements distinct from verified facts.",
          ],
        },
        {
          title: "Flow automation",
          points: [
            "Created Flow-based case operations.",
            "Built response and resolution due-date calculations.",
            "Added SLA breach detection.",
            "Created escalation records when escalation conditions are met.",
          ],
        },
        {
          title: "Apex business logic",
          points: [
            "Used a trigger-handler approach for Case priority governance.",
            "Applied Medium as the default priority when priority is blank.",
            "Validated priority changes using customer impact and business urgency.",
            "Prevented priority downgrades that violate the configured rules.",
            "Checked the implementation with Apex tests and bulk-insert scenarios.",
          ],
        },
      ],
    },
    businessRules: [
      "Supported Case priorities are Low, Medium, High and Critical.",
      "A blank priority is assigned Medium by the configured Apex logic.",
      "Priority changes must satisfy the configured validation rules.",
      "An internal escalation-history action must have a valid Case ID.",
      "The agent must not invent customers, cases, transaction results or resolutions.",
      "Customer-facing responses must not disclose restricted internal investigation details.",
      "Sensitive operations require appropriate authorization and confirmation.",
    ],
    testing: {
      completed: [
        "Tested the Case priority logic and its Apex test class.",
        "Checked bulk insertion behavior.",
        "Tested case creation and case tracking in the Developer org.",
        "Tested SLA flows and observed an SLA breach state.",
        "Created and tested escalation-related automation.",
      ],
      limitations: [
        "The project was built in a Salesforce Developer org, not deployed as a production customer-support service.",
        "The internal escalation-history retrieval still requires complete end-to-end verification.",
        "No production uptime, customer-volume or financial-impact statistics are claimed.",
        "Knowledge retrieval uses the Express Data Library and retriever actions because a Salesforce Knowledge object was unavailable in the Developer org.",
      ],
    },
    businessValue: [
      "More structured customer complaint intake.",
      "Consistent case priority governance.",
      "Automated SLA monitoring instead of relying entirely on manual checks.",
      "A traceable escalation workflow.",
      "A clearer separation between customer assistance and internal investigation.",
    ],
  },

  "leave-request-management": {
    businessProblem: {
      heading:
        "Leave requests need a consistent submission and review process.",
      description:
        "Employees need a clear way to submit leave requests, while managers need a way to review them and understand their current status. A structured application can make this process easier to follow.",
      painPoints: [
        "Leave requests need consistent information.",
        "Employees need visibility into their submitted requests.",
        "Managers need a clear review process.",
        "Date inputs and record updates need validation.",
      ],
      users: [
        "Employees submitting leave requests",
        "Managers reviewing leave requests",
      ],
    },
    solution: {
      heading: "A Salesforce application for managing leave requests.",
      description:
        "I built this project to practise connecting a Lightning Web Component interface with Salesforce data and Apex operations.",
      steps: [
        [
          "01",
          "Request input",
          "The employee enters leave-request information through the application.",
        ],
        [
          "02",
          "Input validation",
          "The application checks the information required by the implemented workflow.",
        ],
        [
          "03",
          "Server-side processing",
          "Apex supports the server-side operations.",
        ],
        [
          "04",
          "Record retrieval",
          "SOQL retrieves the records needed by the application.",
        ],
        [
          "05",
          "Updated interface",
          "The component can refresh its displayed data after relevant record operations.",
        ],
      ],
    },
    architecture: {
      heading: "Connecting the Lightning interface to Salesforce.",
      components: [
        ["Lightning Web Components", "Provides the user interface."],
        ["Apex", "Supports server-side operations."],
        ["SOQL", "Retrieves Salesforce records."],
        [
          "@wire and refreshApex",
          "Represent data retrieval and refresh patterns used in LWC development.",
        ],
      ],
      dataModel: [
        [
          "Leave request records",
          "Represent employee leave requests. Confirm the exact object and field API names in the repository before documenting them.",
        ],
      ],
    },
    implementation: {
      heading: "My development focus.",
      sections: [
        {
          title: "Lightning Web Components",
          points: [
            "Component-based user interface development.",
            "Handling user interaction and component state.",
            "Connecting UI behavior with Salesforce data.",
          ],
        },
        {
          title: "Apex and SOQL",
          points: [
            "Server-side processing using Apex.",
            "Retrieving records using SOQL.",
            "Understanding how client-side components communicate with Salesforce.",
          ],
        },
      ],
    },
    businessRules: [
      "Required request information should be validated.",
      "Employees and managers have different responsibilities.",
      "The interface should reflect the latest available record state.",
    ],
    testing: {
      completed: ["The project is marked complete in the portfolio."],
      limitations: [
        "Exact approval rules, field API names and object configuration should be checked against the repository before being claimed as implemented.",
      ],
    },
    businessValue: [
      "A structured leave-request experience.",
      "A clearer employee and manager workflow.",
      "Practical experience integrating LWC and Apex.",
    ],
  },

  "ai-recruitment-system": {
    businessProblem: {
      heading: "Hiring information gets scattered.",
      description:
        "Recruiters need jobs, candidates, interviews and offers in one place.",
      painPoints: [
        "Tracking each candidate's stage.",
        "Finding resumes and contact details.",
        "Seeing hiring progress at a glance.",
      ],
      users: ["Recruiters", "Hiring teams"],
    },
    solution: {
      heading: "A recruitment app on Salesforce.",
      description:
        "A dashboard, pipeline and workspace cover daily hiring work.",
      steps: [
        ["01", "Open jobs", "Job openings are kept as records."],
        ["02", "Apply", "Candidates and applications are recorded."],
        ["03", "Review", "The workspace shows profile, resume and timeline."],
        ["04", "Progress", "Move stages or schedule interviews."],
      ],
    },
    architecture: {
      heading: "How the app is organised.",
      components: [
        ["Dashboard", "Totals, charts and recent applications."],
        ["Pipeline", "Candidates grouped by stage."],
        ["Workspace", "Search, profile and quick actions."],
      ],
      dataModel: [
        [
          "Core records",
          "Job Openings, Candidates, Applications, Resume Analysis, Interviews, Feedbacks, Offers, Employees.",
        ],
      ],
    },
    implementation: {
      heading: "What the screens do.",
      sections: [
        {
          title: "Dashboard",
          points: [
            "Job, application, interview and offer totals.",
            "Status, department and trend charts.",
          ],
        },
        {
          title: "Pipeline and workspace",
          points: [
            "Applied, Screening, Interview, Selected and Rejected stages.",
            "Schedule interview, move stage, reject or email.",
          ],
        },
      ],
    },
    businessRules: [
      "Recruiters make the final hiring decision.",
      "Candidate information must be handled carefully.",
    ],
    testing: {
      completed: ["Demonstrated with demo records in the videos."],
      limitations: ["No model accuracy or time-saving figures are claimed."],
    },
    businessValue: [
      "One place to follow every application.",
      "Quick access to candidate details.",
    ],
  },

  "banking-management-system": {
    businessProblem: {
      heading:
        "Banking operations depend on consistent records and reliable application logic.",
      description:
        "Account-oriented applications need structured information and predictable operations. This project gave me an opportunity to practise those software-development fundamentals through a banking-management scenario.",
      painPoints: [
        "Account information needs to be organized.",
        "User input needs validation.",
        "Application operations need predictable behavior.",
        "Data consistency matters when records are updated.",
      ],
      users: [
        "Users interacting with the banking application",
        "Application operators, if supported by the implementation",
      ],
    },
    solution: {
      heading: "A banking-management application.",
      description:
        "I developed this as a software project to strengthen programming, application logic and data-handling fundamentals.",
      steps: [
        [
          "01",
          "User interaction",
          "The user interacts with the features implemented in the application.",
        ],
        [
          "02",
          "Input handling",
          "The application receives banking-related input.",
        ],
        [
          "03",
          "Business logic",
          "The application processes the supported operations.",
        ],
        [
          "04",
          "Data handling",
          "Account or transaction information is managed using the storage approach implemented in the repository.",
        ],
      ],
    },
    architecture: {
      heading: "Application structure.",
      components: [
        [
          "Application interface",
          "The user-facing interaction layer, as implemented in the repository.",
        ],
        [
          "Application logic",
          "Processes supported banking-management operations.",
        ],
        [
          "Data handling",
          "Uses the persistence approach present in the project source.",
        ],
      ],
      dataModel: [
        [
          "Account and transaction information",
          "The precise fields and record structure must be confirmed from the source code.",
        ],
      ],
    },
    implementation: {
      heading: "What to explore in the source.",
      sections: [
        {
          title: "Application logic",
          points: [
            "Review the implemented modules and their responsibilities.",
            "Identify how user input is processed.",
            "Trace how application operations update records.",
          ],
        },
        {
          title: "Data handling",
          points: [
            "Confirm the storage mechanism in the repository.",
            "Review how account or transaction information is represented.",
          ],
        },
      ],
    },
    businessRules: [
      "Input should be validated before processing.",
      "Account information should remain consistent.",
      "Transaction rules and access controls must match the actual implementation.",
    ],
    testing: {
      completed: ["The project source is available in the repository."],
      limitations: [
        "No production banking, regulatory compliance, security certification or financial transaction-integrity claims are made.",
        "Confirm the exact language, modules and persistence approach from the repository before adding more technical claims.",
      ],
    },
    businessValue: [
      "Practice with structured application workflows.",
      "Better understanding of validation and data consistency.",
      "A foundation for discussing reliable business application logic.",
    ],
  },
};

const skillGroups = [
  {
    icon: Code2,
    title: "Salesforce Development",
    note: "Writing platform logic and building custom experiences",
    skills: [
      "Apex Classes & Triggers",
      "Batch Apex",
      "SOQL & SOSL",
      "Apex Controllers",
      "Lightning Web Components",
    ],
  },
  {
    icon: Workflow,
    title: "Automation & CRM",
    note: "Turning business steps into repeatable processes",
    skills: [
      "Record-Triggered Flows",
      "Screen Flows",
      "Validation Rules",
      "Custom Objects",
      "Approval concepts",
    ],
  },
  {
    icon: BrainCircuit,
    title: "Agentforce & AI",
    note: "Exploring AI-assisted customer and employee workflows",
    skills: [
      "Agentforce",
      "Prompt Builder",
      "Agent Actions",
      "AI-assisted case workflows",
      "REST API fundamentals",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Platform Configuration",
    note: "Understanding access, data and platform setup",
    skills: [
      "Profiles & Permission Sets",
      "Role Hierarchy",
      "OWD & Sharing Rules",
      "Page Layouts",
      "Data Loader",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="header">
      <Link className="brand" to="/" onClick={close}>
        <span className="brand-mark">
          <Cloud size={23} fill="currentColor" />
        </span>
        <span>
          ADITYA KHORWAL<small>SALESFORCE DEVELOPER</small>
        </span>
      </Link>
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav nav-open" : "nav"}>
        <a href="/#story" onClick={close}>
          My story
        </a>
        <a href="/#skills" onClick={close}>
          What I work with
        </a>
        <a href="/#projects" onClick={close}>
          Projects
        </a>
        <a href="/#journey" onClick={close}>
          Journey
        </a>
        <a className="nav-contact" href="/#contact" onClick={close}>
          Let's talk <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

function SalesforceWorkbench() {
  return (
    <div className="workbench">
      <div className="wb-top">
        <span className="wb-cloud">
          <Cloud size={20} fill="currentColor" />
        </span>
        <b>Salesforce</b>
        <span className="wb-org">Developer workspace · Portfolio concept</span>
        <span className="wb-avatar">AK</span>
      </div>
      <div className="wb-tabs">
        <span className="selected">Service Console</span>
        <span>Cases</span>
        <span>Contacts</span>
        <span>Automation</span>
      </div>
      <div className="wb-content">
        <aside>
          <small>MY TOOLKIT</small>
          <b>
            <Code2 size={14} /> Apex
          </b>
          <b>
            <Layers3 size={14} /> Lightning
          </b>
          <b>
            <Workflow size={14} /> Flow Builder
          </b>
          <b>
            <BrainCircuit size={14} /> Agentforce
          </b>
        </aside>
        <div className="wb-main">
          <div className="wb-title">
            <div>
              <small>BUILD · AUTOMATE · LEARN</small>
              <h3>Turning requirements into CRM solutions.</h3>
            </div>
            <span className="wb-chip">Personal portfolio</span>
          </div>
          <div className="wb-cards">
            <div>
              <small>DEVELOPMENT</small>
              <strong>Apex</strong>
              <span>Classes · Triggers · SOQL</span>
            </div>
            <div>
              <small>USER EXPERIENCE</small>
              <strong>LWC</strong>
              <span>Components · Events · UI</span>
            </div>
            <div>
              <small>AUTOMATION</small>
              <strong>Flow</strong>
              <span>Business process logic</span>
            </div>
          </div>
          <div className="wb-flow">
            <span>Business requirement</span>
            <i>→</i>
            <span>Salesforce design</span>
            <i>→</i>
            <span>Working feature</span>
          </div>
        </div>
      </div>
      <div className="wb-bottom">
        <span>
          <i /> PERSONAL PROJECT WORKSPACE
        </span>
        <span>APEX / LWC / FLOW / AGENTFORCE</span>
      </div>
      <div className="float-note note-one">
        <Code2 size={15} /> I write platform logic
      </div>
      <div className="float-note note-two">
        <Workflow size={15} /> I automate processes
      </div>
    </div>
  );
}

const projectTags = {
  "technova-customer-support": ["Salesforce", "AI"],
  "ai-recruitment-system": ["Salesforce", "AI"],
  "leave-request-management": ["Salesforce"],
  "banking-management-system": ["Software"],
};

function HomePage() {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <main>
        <section className="hero" id="top">
          <div className="hero-grid" />
          <div className="hero-inner">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={fadeUp}>
              <div className="availability">
                <i /> OPEN TO ENTRY-LEVEL SALESFORCE ROLES
              </div>
              <p className="hero-kicker">HELLO, I'M ADITYA</p>
              <h1>
                Salesforce Developer
                <br />
                <em>Agentforce &amp; AI</em> Specialist
              </h1>
              <p className="hero-description">
                I'm a Computer Science graduate building my career around
                Salesforce development and AI. I like understanding how a
                business process works, then turning it into something useful
                with Apex, Lightning Web Components, Flow and Agentforce.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  View projects <ArrowRight size={17} />
                </a>
                <a className="button button-secondary" href="#contact">
                  <Mail size={17} /> Contact me
                </a>
                <a
                  className="button button-secondary"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer">
                  <Linkedin size={17} /> Connect with me
                </a>
              </div>
              <div className="hero-meta">
                <span>
                  <MapPin size={15} /> Bengaluru, India
                </span>
                <span>
                  <GraduationCap size={16} /> B.Tech Computer Science
                </span>
              </div>
            </motion.div>
            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}>
              <SalesforceWorkbench />
            </motion.div>
          </div>
          <div className="hero-skills">
            <span>MY CURRENT FOCUS</span>
            <div>
              <b>APEX</b>
              <b>LIGHTNING WEB COMPONENTS</b>
              <b>FLOW BUILDER</b>
              <b>AGENTFORCE</b>
            </div>
          </div>
        </section>

        <section className="story section" id="story">
          <div className="story-heading">
            <span className="eyebrow">A LITTLE ABOUT ME</span>
            <h2>
              Not just learning Salesforce.
              <br />
              <em>Learning to think like a developer.</em>
            </h2>
          </div>
          <div className="story-body">
            <p className="story-lead">
              I came into Salesforce because I enjoy the space where technology
              meets everyday business problems.
            </p>
            <p>
              My approach is to first understand the requirement: who uses the
              process, what can go wrong, what data is needed and what a good
              outcome looks like. Then I work through the Salesforce tools that
              can solve it—configuration where it makes sense, automation where
              it helps, and code when the requirement needs it.
            </p>
            <p>
              I completed four months of Salesforce training at CRM Landing
              (May–August 2025). Since then, I've been strengthening my skills
              through hands-on projects, including an AI-powered customer
              support and escalation solution built in a Salesforce Developer
              org.
            </p>
            <p>
              I'm at the beginning of my professional journey, and I'm looking
              for a team where I can contribute with curiosity, discipline and a
              willingness to learn from experienced developers.
            </p>
            <div className="story-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub <ArrowUpRight size={14} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-heading">
            <span className="eyebrow">WHAT I WORK WITH</span>
            <h2>My Salesforce toolkit.</h2>
            <p>
              Skills I've practised through training and hands-on project work.
              I'm continuing to deepen them with each build.
            </p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((g, i) => {
              const Icon = g.icon;
              return (
                <motion.article
                  className="skill-card"
                  key={g.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.06 }}>
                  <div className="skill-icon">
                    <Icon size={22} />
                  </div>
                  <span className="skill-count">0{i + 1}</span>
                  <h3>{g.title}</h3>
                  <p>{g.note}</p>
                  <ul>
                    {g.skills.map((s) => (
                      <li key={s}>
                        <CheckCircle2 size={14} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
          <div className="tools-line">
            <span>TOOLS I USE</span>
            <b>
              <Terminal size={15} /> VS Code
            </b>
            <b>
              <Cloud size={15} /> Salesforce CLI
            </b>
            <b>
              <Database size={15} /> Data Loader
            </b>
            <b>
              <Zap size={15} /> Postman
            </b>
            <b>
              <Layers3 size={15} /> Git
            </b>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading project-heading">
            <div>
              <span className="eyebrow">SELECTED WORK</span>
              <h2>Things I've built.</h2>
              <p>
                Each project has its own page with the problem, my approach,
                technologies and available demo links.
              </p>
            </div>
            <a
              className="text-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer">
              All GitHub repositories <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="filter-row">
            {["All", "Salesforce", "AI", "Software"].map((f) => (
              <button
                type="button"
                key={f}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {projects
              .filter(
                (p) => filter === "All" || projectTags[p.slug].includes(filter),
              )
              .map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.article
                    className={`project-card ${p.featured ? "project-featured" : ""}`}
                    key={p.slug}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    transition={{ delay: i * 0.06 }}>
                    {p.thumbnail && (
                      <Link
                        className="project-preview"
                        to={`/projects/${p.slug}`}
                        aria-label={`View ${p.title} preview`}>
                        <img
                          src={p.thumbnail}
                          alt={`${p.title} application preview`}
                          loading="lazy"
                        />
                        <span>
                          VIEW PROJECT <ArrowUpRight size={14} />
                        </span>
                      </Link>
                    )}
                    <div className="project-card-top">
                      <span>{p.number} / PROJECT</span>
                      <span className="project-symbol">
                        <Icon size={24} />
                      </span>
                    </div>
                    <span className="project-category">{p.category}</span>
                    <h3>{p.title}</h3>
                    <p>{p.short}</p>
                    <div className="tag-row">
                      {p.stack.slice(0, 4).map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                    <div className="project-card-actions">
                      <Link
                        className="button button-primary button-small"
                        to={`/projects/${p.slug}`}>
                        Explore project <ArrowRight size={15} />
                      </Link>
                      <a
                        className="icon-link"
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${p.title} source code`}>
                        <Github size={18} />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
          </div>
        </section>

        <section className="journey section" id="journey">
          <div className="section-heading">
            <span className="eyebrow">MY JOURNEY SO FAR</span>
            <h2>Learning by doing.</h2>
            <p>A transparent view of my education and Salesforce training.</p>
          </div>
          <div className="timeline">
            <article>
              <span className="timeline-icon">
                <BriefcaseBusiness size={18} />
              </span>
              <div>
                <small>MAY 2025 — AUGUST 2025 · 4 MONTHS</small>
                <h3>Salesforce Training</h3>
                <h4>CRM Landing</h4>
                <p>
                  Practical training in Apex classes and triggers, Flow
                  automation, platform configuration, Data Loader and CRM
                  development fundamentals.
                </p>
              </div>
            </article>
            <article>
              <span className="timeline-icon">
                <GraduationCap size={18} />
              </span>
              <div>
                <small>2026</small>
                <h3>B.Tech — Computer Science & Engineering</h3>
                <h4>Bikaner Technical University</h4>
                <p>
                  Built a foundation in computer science, programming and
                  software development.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-panel">
            <div>
              <span className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</span>
              <h2>
                I'd love to hear
                <br />
                <em>what your team is building.</em>
              </h2>
              <p>
                I'm looking for an entry-level Salesforce Developer, trainee or
                junior CRM opportunity in Bengaluru or remote within India. If
                you think I could be a fit, let's talk.
              </p>
              <div className="hero-actions">
                <a
                  className="button button-white"
                  href={`mailto:${profile.email}?subject=Salesforce%20Opportunity`}>
                  <Mail size={17} />
                  {profile.email}
                </a>
                <a
                  className="button button-glass"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn
                </a>
              </div>
            </div>
            <div className="contact-art">
              <Cloud size={105} fill="currentColor" />
              <span>
                LET'S BUILD
                <br />
                ON SALESFORCE
              </span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const [activeTab, setActiveTab] = useState("problem");
  const [expanded, setExpanded] = useState(null);
  const [zoom, setZoom] = useState(null);

  if (!project) {
    return (
      <main className="not-found">
        <h1>Project not found</h1>
        <Link className="button button-primary" to="/">
          Back to portfolio
        </Link>
      </main>
    );
  }

  const details = projectDeepDive[slug];
  const Icon = project.icon;

  const tabs = [
    { id: "problem", label: "Business Problem", icon: Target },
    { id: "solution", label: "My Solution", icon: Lightbulb },
    { id: "architecture", label: "Architecture", icon: Layers3 },
    { id: "implementation", label: "Implementation", icon: Code2 },
    { id: "testing", label: "Testing & Learning", icon: CheckCircle2 },
  ];

  const currentTab = tabs.find((tab) => tab.id === activeTab);
  const TabIcon = currentTab.icon;

  return (
    <>
      <main className="project-detail">
        <div className="detail-top">
          <Link to="/#projects" className="back-link">
            <ArrowLeft size={16} /> Back to all projects
          </Link>
          <span className="detail-number">PROJECT {project.number} / 04</span>
        </div>

        {/* PROJECT INTRODUCTION */}
        <section className="detail-hero">
          <div className="detail-hero-copy">
            <span className="eyebrow">{project.category}</span>
            <h1>{project.title}</h1>
            <p>{project.short}</p>

            <div className="detail-status">
              <i /> {project.status}
            </div>

            <div className="detail-actions">
              <a
                className="button button-primary"
                href={project.github}
                target="_blank"
                rel="noreferrer">
                <Github size={17} />
                View source code
                <ArrowUpRight size={15} />
              </a>

              {project.live && (
                <a
                  className="button button-secondary"
                  href={project.live}
                  target="_blank"
                  rel="noreferrer">
                  Open live Experience Cloud site
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>

          <div className="detail-art">
            <div className="detail-art-ring" />
            <Icon size={74} />
            <span>{project.number}</span>
            <small>BUILT BY ADITYA KHORWAL</small>
          </div>
        </section>

        {/* PROJECT SUMMARY */}
        <section className="case-summary">
          <div>
            <span className="eyebrow">THE PROJECT IN ONE MINUTE</span>
            <h2>From business requirement to working application.</h2>
            <p>{project.story}</p>
          </div>

          <div className="case-summary-stats">
            <div>
              <strong>{project.capabilities.length}</strong>
              <span>Key capabilities</span>
            </div>
            <div>
              <strong>{project.stack.length}</strong>
              <span>Technologies & concepts</span>
            </div>
            <div>
              <strong>{details.solution.steps.length}</strong>
              <span>Solution steps</span>
            </div>
          </div>
        </section>

        {/* INTERACTIVE CASE STUDY NAVIGATION */}
        <section className="case-study-section">
          <div className="section-heading">
            <span className="eyebrow">INSIDE THE PROJECT</span>
            <h2>Explore how I approached the problem.</h2>
            <p>
              Select each section to explore the business thinking, technical
              design and implementation.
            </p>
          </div>

          <div className="case-tabs">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;

              return (
                <button
                  key={tab.id}
                  className={
                    activeTab === tab.id ? "case-tab active" : "case-tab"
                  }
                  onClick={() => {
                    setActiveTab(tab.id);
                    setExpanded(null);
                  }}>
                  <TabIcon size={17} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <motion.div
            className="case-content"
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}>
            <div className="case-content-heading">
              <div className="case-content-icon">
                <TabIcon size={25} />
              </div>
              <div>
                <span className="eyebrow">
                  {currentTab.label.toUpperCase()}
                </span>
                <h2>
                  {activeTab === "problem"
                    ? details.businessProblem.heading
                    : details[activeTab]?.heading ||
                      "Testing, limitations & lessons"}
                </h2>
              </div>
            </div>

            {activeTab === "problem" && (
              <>
                <p className="case-description">
                  {details.businessProblem.description}
                </p>

                <h3>Business challenges</h3>
                <div className="case-list-grid">
                  {details.businessProblem.painPoints.map((item, i) => (
                    <article className="case-list-card" key={item}>
                      <span>0{i + 1}</span>
                      <p>{item}</p>
                    </article>
                  ))}
                </div>

                <h3>Who uses this solution?</h3>
                <div className="case-user-list">
                  {details.businessProblem.users.map((item) => (
                    <div key={item}>
                      <CheckCircle2 size={17} />
                      {item}
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === "solution" && (
              <>
                <p className="case-description">
                  {details.solution.description}
                </p>

                <div className="solution-timeline">
                  {details.solution.steps.map(
                    ([number, title, description]) => (
                      <article className="solution-step" key={number}>
                        <div className="solution-step-number">{number}</div>
                        <div>
                          <h3>{title}</h3>
                          <p>{description}</p>
                        </div>
                      </article>
                    ),
                  )}
                </div>

                <h3>Expected business value</h3>
                <div className="case-list-grid">
                  {details.businessValue.map((item, i) => (
                    <article className="case-list-card" key={item}>
                      <CheckCircle2 size={19} />
                      <p>{item}</p>
                    </article>
                  ))}
                </div>
              </>
            )}

            {activeTab === "architecture" && (
              <>
                <p className="case-description">
                  {details.architecture.heading}
                </p>

                <div className="architecture-cards">
                  {details.architecture.components.map((item, i) => (
                    <article className="architecture-card" key={item[0]}>
                      <span>COMPONENT 0{i + 1}</span>
                      <h3>{item[0]}</h3>
                      <p>{item[1]}</p>
                    </article>
                  ))}
                </div>

                <h3>Data model and records</h3>
                <div className="data-model-list">
                  {details.architecture.dataModel.map((item) => (
                    <article key={item[0]}>
                      <Database size={20} />
                      <div>
                        <h4>{item[0]}</h4>
                        <p>{item[1]}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}

            {activeTab === "implementation" && (
              <>
                <p className="case-description">
                  The implementation is divided into understandable technical
                  responsibilities. Expand each area to read the details.
                </p>

                <div className="implementation-accordion">
                  {details.implementation.sections.map((section, i) => (
                    <article
                      className="implementation-item"
                      key={section.title}>
                      <button
                        className="implementation-toggle"
                        onClick={() => setExpanded(expanded === i ? null : i)}
                        aria-expanded={expanded === i}>
                        <span>
                          <b>0{i + 1}</b>
                          {section.title}
                        </span>
                        <span className="accordion-symbol">
                          {expanded === i ? "−" : "+"}
                        </span>
                      </button>

                      {expanded === i && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="implementation-points">
                          {section.points.map((point) => (
                            <li key={point}>
                              <CheckCircle2 size={16} />
                              {point}
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </article>
                  ))}
                </div>

                <h3>Business rules</h3>
                <div className="business-rules">
                  {details.businessRules.map((rule, i) => (
                    <div key={rule}>
                      <ShieldCheck size={18} />
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === "testing" && (
              <>
                <h3>What I tested or completed</h3>
                <div className="testing-list">
                  {details.testing.completed.map((item) => (
                    <div key={item}>
                      <CheckCircle2 size={18} />
                      {item}
                    </div>
                  ))}
                </div>

                <h3>Scope and honest limitations</h3>
                <div className="limitations-list">
                  {details.testing.limitations.map((item) => (
                    <div key={item}>
                      <Lightbulb size={18} />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="learning-callout">
                  <Sparkles size={22} />
                  <div>
                    <h3>What this project taught me</h3>
                    <p>{project.reflection}</p>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </section>

        {/* TECHNOLOGIES */}
        <section className="detail-section">
          <span className="eyebrow">TECHNOLOGY STACK</span>
          <h2>What I worked with.</h2>
          <div className="detail-tags">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        {/* ORIGINAL PROJECT CAPABILITIES */}
        <section className="detail-section">
          <span className="eyebrow">PROJECT CAPABILITIES</span>
          <h2>Key features.</h2>
          <div className="feature-list">
            {project.capabilities.map((item) => (
              <div key={item}>
                <CheckCircle2 size={17} />
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* SCREENSHOTS */}
        {project.screenshots?.length > 0 && (
          <section className="demo-section">
            <div className="section-heading">
              <span className="eyebrow">SCREENSHOTS</span>
              <h2>Inside the app.</h2>
              <p>Select a screenshot to open it full size.</p>
            </div>
            <div className="video-grid">
              {project.screenshots.map((shot) => (
                <article className="video-card shot-card" key={shot.src}>
                  <button type="button" onClick={() => setZoom(shot)}>
                    <img
                      src={shot.src}
                      alt={`${project.title}: ${shot.label}`}
                      loading="lazy"
                    />
                  </button>
                  <h3>{shot.label}</h3>
                </article>
              ))}
            </div>
          </section>
        )}

        {zoom && (
          <dialog
            className="lightbox"
            ref={(d) => d && !d.open && d.showModal()}
            onClose={() => setZoom(null)}
            onClick={(e) => e.currentTarget.close()}>
            <img src={zoom.src} alt={zoom.label} />
            <button type="button">Close</button>
          </dialog>
        )}

        {/* VIDEO DEMONSTRATIONS */}
        <section className="demo-section">
          <div className="section-heading">
            <span className="eyebrow">PROJECT DEMONSTRATION</span>
            <h2>See it in action.</h2>
            <p>
              Watch the actual project walkthrough or explore the source code.
            </p>
          </div>

          {project.videos?.length ? (
            <div className="video-grid">
              {project.videos.map((video) => (
                <article className="video-card" key={video.src}>
                  <div className="video-frame">
                    <video
                      controls
                      preload="metadata"
                      src={video.src}
                      poster={video.poster}>
                      Your browser does not support video playback.
                    </video>
                  </div>
                  <h3>
                    <Play size={15} />
                    {video.label}
                  </h3>
                </article>
              ))}
            </div>
          ) : (
            <div className="demo-placeholder">
              <div>
                <Play size={25} />
              </div>
              <section>
                <h3>Walkthrough video coming soon</h3>
                <p>
                  A dedicated project page is available. A recorded
                  demonstration can be added when ready.
                </p>
                <a
                  className="text-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer">
                  Inspect source code <ArrowUpRight size={15} />
                </a>
              </section>
            </div>
          )}
        </section>

        <nav className="project-pager" aria-label="Other projects">
          {[-1, 1].map((step) => {
            const other =
              projects[
                (projects.indexOf(project) + step + projects.length) %
                  projects.length
              ];
            return (
              <Link
                className="text-link"
                key={step}
                to={`/projects/${other.slug}`}
                onClick={() => window.scrollTo(0, 0)}>
                {step < 0 ? "Previous" : "Next"}: {other.title}
              </Link>
            );
          })}
        </nav>

        {/* PROJECT FOOTER */}
        <section className="detail-next">
          <Link to="/" className="back-link">
            <ArrowLeft size={16} /> Return to my story
          </Link>

          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent(
              "Let's discuss " + project.title,
            )}`}
            className="button button-primary">
            Discuss this project <Mail size={16} />
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Link className="brand" to="/">
        <span className="brand-mark">
          <Cloud size={22} fill="currentColor" />
        </span>
        <span>
          ADITYA KHORWAL<small>SALESFORCE DEVELOPER</small>
        </span>
      </Link>
      <p>Personal portfolio · Built with curiosity and code.</p>
      <div>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub">
          <Github />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn">
          <Linkedin />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email">
          <Mail />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="site-shell">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route
            path="*"
            element={
              <main className="not-found">
                <h1>Page not found</h1>
                <Link className="button button-primary" to="/">
                  Back to portfolio
                </Link>
              </main>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
