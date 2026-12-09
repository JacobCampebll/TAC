// Directory of Allen Company department sites.
// To add a site: copy one line inside a department's `sites` list and change it.
// To add a department: copy a whole { ... } block.
window.TAC_DEPARTMENTS = [
  {
    id: "qc",
    name: "Quality Control & Lab",
    blurb: "Test entry, mix designs, KYTC submittals and lab tools.",
    sites: [
      { name: "Quality Control", url: "https://allen-qc-entry.netlify.app", desc: "QC test entry and tonnage tracking." },
      { name: "QCmaps", url: "https://qcmaps.netlify.app", desc: "Map view of QC sampling and results." },
      { name: "Mix Design Database", url: "https://mixdb.netlify.app", desc: "Is a KYTC mix approval alive, expiring or dead?" },
      { name: "KYTC Mix Pack Filler", url: "https://autosubmittal.netlify.app", desc: "Fill out KYTC mix design submittal packs." },
      { name: "AMAW Lot Pay Adjustment", url: "https://lotpaypdf.netlify.app", desc: "Lot pay adjustment summaries." },
      { name: "Performance Study", url: "https://performanced.netlify.app", desc: "Mix performance analysis." },
      { name: "Boonesboro Lab Agent", url: "https://boonesboroagent.netlify.app", desc: "BT3 lab assistant." },
      { name: "Danville Lab Agent", url: "https://danville.netlify.app", desc: "DBT lab assistant." },
      { name: "Bailey Method Assistant", url: "https://allenbailey.netlify.app", desc: "Aggregate blending and VMA estimation." },
      { name: "KYTC Spec Assistant", url: "https://kytcspec.netlify.app", desc: "Answers from KY Methods and the 2026 Standard Specs." },
      { name: "Allen QC Training", url: "https://allenqctraining.netlify.app", desc: "Training for QC technicians." }
    ]
  },
  {
    id: "haul",
    name: "Haul Division",
    blurb: "Trucking operations, driver programs and equipment checks.",
    sites: [
      { name: "TAC Ops Hub", url: "https://tachaul.netlify.app", desc: "Operations hub and haul cycle reports." },
      { name: "Pre-Trip Inspection", url: "https://pretripqr.netlify.app", desc: "QR-code pre-trip inspections by unit." },
      { name: "Tire Wear", url: "https://allenhaul.netlify.app", desc: "Track tire wear across the fleet." },
      { name: "Haul Division Bonus", url: "https://tachauler.netlify.app", desc: "Driver bonus tracking." }
    ]
  },
  {
    id: "field",
    name: "Field Operations",
    blurb: "Crew time, communication and job closeout.",
    sites: [
      { name: "Field Time Cards", url: "https://tacfield.netlify.app", desc: "Crew time entry." },
      { name: "Allen Field Radio", url: "https://allenradio.netlify.app", desc: "Field radio and crew communication." },
      { name: "Final Quantities Builder", url: "https://welair.netlify.app", desc: "Build final quantities for job closeout." }
    ]
  },
  {
    id: "estimating",
    name: "Estimating",
    blurb: "KYTC lettings, proposals and bid pricing.",
    sites: [
      { name: "KYTC Proposals", url: "https://kytcproposals.netlify.app", desc: "Browse and search KYTC proposals." },
      { name: "Engineer's Estimate Predictor", url: "https://predictee.netlify.app", desc: "Predict KYTC engineer's estimates." }
    ]
  },
  {
    id: "pm",
    name: "Project Management & Purchasing",
    blurb: "Projects, quotes, purchase orders and invoices.",
    sites: [
      { name: "AllenPM", url: "https://allenpm.netlify.app", desc: "Project management." },
      { name: "Quote-to-PO", url: "https://pmpo.netlify.app", desc: "Turn vendor quotes into purchase orders." },
      { name: "PO / Invoice Check", url: "https://tacpm.netlify.app", desc: "Match invoices against POs." }
    ]
  },
  {
    id: "materials",
    name: "Materials & Plants",
    blurb: "Aggregate stockpiles and plant inventory.",
    sites: [
      { name: "Stockpile Tracker", url: "https://aggtracker.netlify.app", desc: "Aggregate stockpile levels." }
    ]
  },
  {
    id: "safety",
    name: "Safety",
    blurb: "Safety programs and required training.",
    sites: [
      { name: "Allen Materials Safety", url: "https://allenmaterialsafety.netlify.app", desc: "Safety resources for Allen Materials." },
      { name: "MSHA Part 48 Training", url: "https://mshatrain.netlify.app", desc: "32-hour new miner classroom training." }
    ]
  }
];
