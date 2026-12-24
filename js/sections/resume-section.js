export const resumeSection = {
  title: "resume",
  kicker: "operations, analysis, creative systems, and execution under pressure",
  headerActions: [
    { label: "linkedin", icon: "in", href: "https://www.linkedin.com/in/camerongreenleaf/" },
    { label: "camerong1226@gmail.com", icon: "g@", href: "mailto:camerong1226@gmail.com" },
    { label: "kritiquekapital@outlook.com", icon: "kk@", href: "mailto:kritiquekapital@outlook.com" },
    { label: "download pdf", icon: "pdf", href: "https://drive.google.com/uc?export=download&id=1P3R3PsoJaZbWFqbkCe9XaqXcbJffhZbL" }
  ],
  modules: [
    {
      type: "resume-intro",
      profile: {
        title: "profile",
        copy: "Operations background, investor's analytical frame, and a design sensibility that doesn't turn off. Currently building toward supply chain at UMass Boston – specifically the intersection of data, systems, and how things move."
      }
    },
    {
      // one line per project, so it scans fast; each name opens its page in
      // systems (the id is the project's id in systems-section.js)
      type: "resume-projects",
      title: "projects",
      items: [
        { id: "rotation", name: ".oRotation", line: "Spotify listening history modeled as a stock market: artists as tickers, genres as index funds", stack: "DuckDB SQL, JavaScript" },
        { id: "chandler-simpson-parlay", name: ".oSimpson.sql", line: "Tested whether elite speed turns weak contact into value, using every 2025–26 regular-season pitch", stack: "SQL, Python, Statcast" },
        { id: "music-library-pipeline", name: ".oPipeline", line: "DJ library tooling that downloads, cleans, tags and sorts tracks to match Serato crates", stack: "Python, PowerShell" },
        { id: "ideocam-pipeline", name: "ideo.cam Analytics", line: "A SQL analytics stack for a site I designed, coded and host myself", stack: "SQL" }
      ]
    },
    {
      type: "experience",
      title: "experience",
      items: [
        {
          title: "bartender – mission boathouse",
          summary: "Worked across multiple bars and service styles in a high-volume restaurant environment, with autonomy over bar relaunch and menu execution.",
          bullets: [
            "Rotated between multiple bars across the restaurant’s three floors, adapting service style from fine dining to high-volume casual.",
            "Hand-picked to lead the relaunch of the downstairs bar with full autonomy on a new lower-priced menu.",
            "Drove repeated $10K+ single-day sales during launch conditions.",
            "Designed and executed seasonal cocktail offerings and batching programs for 300+ guests per shift."
          ]
        },
        {
          title: "independent investor – cambustion co.",
          summary: "Manage a self-directed portfolio with structured risk controls across equities, ETFs, and digital assets.",
          bullets: [
            "Achieved multiple years of five-figure annual returns.",
            "Executed disciplined strategies during 2019 volatility, the 2020 crash and recovery, and targeted single-ticker opportunities.",
            "Benchmarked performance against the S&P 500.",
            "Applied position-size limits, diversification, and predefined exit plans to protect capital and sustain growth."
          ]
        },
        {
          title: "head lifeguard / supervisor – coco key water resort",
          summary: "Led scheduling, safety enforcement, readiness, and direct emergency response for a large lifeguard team.",
          bullets: [
            "Supervised and scheduled a 15+ member lifeguard team, ensuring full coverage and smooth shift rotations.",
            "Enforced safety protocols and led emergency responses, including first aid, CPR, and spinal rescues.",
            "Conducted daily facility and equipment inspections, maintaining full readiness for medical and safety incidents.",
            "Organized and ran monthly in-service training to keep staff current with Ellis standards."
          ]
        }
      ]
    },
    {
      type: "resume-skills",
        title: "skills",
        items: [
          "Business & Operations: Inventory & Resource Management | High-Volume Operations & Team Leadership | Risk Management & Compliance | Research & Systems Analysis | Consumer & Organizational Behavior",
          "Data & Technical: Microsoft Office Suite & Excel – Advanced | Data Visualization | Web Analytics (Umami, Google) | GitHub | HTML, CSS & JavaScript | SQL",
          "Finance & Analysis: Market & Portfolio Analysis | Financial Research | Benchmarking | Portfolio Risk Controls",
          "Design & Communication: Visual Communication & Digital Design | Adobe Creative Suite (Photoshop, Illustrator) | Photography | Technical & Analytical Writing",
      ]
    },
    {
      type: "education",
      title: "education",
      items: [
        {
          title: "UMass Boston",
          logo: "assets/logos/umass-boston.svg",
          copy: "B.S., Supply Chain Management & Finance",
          honors: "Double Major  ·  GPA 3.94",
          subTitle: "coursework",
          subCopy: "Financial Management | Computer and Information Systems | Professional Communication & Critical Analysis | Globalization & Labor | Architecture, Design & Society | Theory of Finance | Investments | Managing Organizations | Business Environment & Public Policy | Managerial Decision Making"
        },
        {
          title: "North Shore C.C.",
          logo: "assets/logos/north-shore.png",
          copy: "A.A., Business Administration",
          honors: "GPA 3.62 · Cum Laude",
          subTitle: "coursework",
          subCopy: "Financial & Managerial Accounting | Principles of Management | Digital Marketing | Business Law | Micro & Macroeconomics | Statistics | Integrated Media Design | Visual Design Theory | Digital Photography | Speech & Communication | Composition I & II | American Literature II | World Cinema | Philosophy | Global Conflicts & Human Behaviors | History of the Soviet Union & Russia: Post 1917 | Sociology | Social Psychology | Biology | Pre-Calculus | Intermediate Algebra | Introduction to Hazardous Materials | Paralegal Studies"
        }
      ]
    },
    {
      type: "list-card",
      title: "languages",
      items: [
        "Russian",
        "Spanish",
        "Portuguese"
      ]
    },
    {
      type: "list-card",
      title: "certifications & awards",
      items: [
        "ServSafe Certified",
        "TIPS On-Premises Alcohol Server",
        "Allergen Training",
        "5x Dean’s List - NSCC",
        "Dr. George A. Traicoff Scholarship",
        "John and Abigail Adams Scholarship",
        "Mary Barbuzzi BCNA Scholarship"
      ]
    },
    {
      type: "list-card",
      title: "interests",
      items: [
        "Photography & Visual Art",
        "Baseball & Sabermetrics",
        "World Cinema & Pop Culture",
        "Historical Analysis",
        "Tinkering & DIY"
      ]
    }
  ]
};
