/**
 * Nirman Bangla Studio — Structured Services Catalog
 * 4 Core Categories: Pre-Design, Design, Execution, Other Services
 */

export const SERVICE_CATEGORIES = [
  'All',
  'Pre-Design',
  'Design',
  'Execution',
  'Other Services'
];

export const SERVICES = [
  {
    id: 'digital-survey',
    index: '01',
    category: 'Pre-Design',
    categoryBn: 'প্রি-ডিজাইন',
    enTitle: 'Digital Survey',
    bnTitle: 'ডিজিটাল সার্ভে (Digital Survey)',
    icon: 'survey',
    shortDesc: 'সঠিক সাইট পরিকল্পনার জন্য নির্ভুল ডিজিটাল ও টপোগ্রাফিক ভূমি জরিপ।',
    shortDescEn: 'Accurate digital and topographic land surveying for precise site planning.',
    fullDesc: 'সঠিক সাইট পরিকল্পনার জন্য নির্ভুল ডিজিটাল ও টপোগ্রাফিক ভূমি জরিপ।',
    fullDescEn: 'Accurate digital and topographic land surveying for precise site planning.',
    overview: 'নির্মাণ ও স্থাপত্য নকশা শুরুর আগে জমির প্রকৃত সীমানা, লেভেল এবং পারিপার্শ্বিক অবস্থা নির্ভুলভাবে পরিমাপ করা হয়, যাতে পরবর্তী ডিজাইন ও নির্মাণ নির্ভুল থাকে।',
    overviewEn: 'Before architectural or structural design begins, we capture exact plot boundaries, elevation levels, and site conditions to establish a reliable engineering baseline.',
    steps: [
      'টোটাল স্টেশন / ডিজিটাল যন্ত্রের মাধ্যমে সীমানা ও মাপ নির্ণয়',
      'জমির উচ্চতা ও ঢাল (Topographic & Contour Level) ম্যাপিং',
      'বিদ্যমান রাস্তা, ড্রেন ও ইউটিলিটি লাইনের অবস্থান চিহ্নিতকরণ',
      'অটোক্যাড (CAD) বেস ম্যাপ ও সার্ভে রিপোর্ট হস্তান্তর'
    ],
    stepsEn: [
      'Plot boundary and dimensional measurement using digital survey instruments',
      'Topographic elevation and ground level (contour) mapping',
      'Documentation of adjacent roads, drainage, and visible site features',
      'Delivery of scaled CAD base drawing and survey summary'
    ]
  },
  {
    id: 'landscape-design',
    index: '02',
    category: 'Design',
    categoryBn: 'ডিজাইন',
    enTitle: 'Landscape Design',
    bnTitle: 'ল্যান্ডস্কেপ ডিজাইন (Landscape Design)',
    icon: 'landscape',
    shortDesc: 'আবহাওয়া-উপযোগী উঠান, ছাদবাগান ও পরিবেশবান্ধব বহিরাঙ্গন নকশা।',
    shortDescEn: 'Climate-responsive courtyards, gardens, and harmonious outdoor spatial design.',
    fullDesc: 'আবহাওয়া-উপযোগী উঠান, ছাদবাগান ও পরিবেশবান্ধব বহিরাঙ্গন নকশা।',
    fullDescEn: 'Climate-responsive courtyards, gardens, and harmonious outdoor spatial design.',
    overview: 'ভবনের চারপাশ, উঠান ও ছাদকে প্রাকৃতিক আলো-বাতাস ও সবুজের সমন্বয়ে ব্যবহারযোগ্য ও প্রশান্তিময় বহিরাঙ্গনে রূপান্তর করার পূর্ণাঙ্গ নকশা।',
    overviewEn: 'Thoughtful outdoor planning that integrates courtyards, rooftop gardens, paving, and local planting to cool microclimates and extend living spaces.',
    steps: [
      'সাইট জলবায়ু, রোদ-ছায়া ও ড্রেনেজ বিশ্লেষণ',
      'হার্ডস্কেপ (প্যাভিং, হাঁটার পথ, বসার জোন ও ওয়াটার ফিচার) লেআউট',
      'স্থানীয় জলবায়ু-উপযোগী গাছপালা ও সফটস্কেপ পরিকল্পনা',
      'আউটডোর লাইটিং ও ছাদবাগান (Rooftop Garden) ডিটেইলিং',
      'বাস্তবায়ন-উপযোগী ল্যান্ডস্কেপ ড্রয়িং হস্তান্তর'
    ],
    stepsEn: [
      'Site microclimate, sun-path, and surface drainage assessment',
      'Hardscape layout (walkways, seating courts, and water elements)',
      'Climate-suited planting palette and softscape zoning',
      'Outdoor ambient lighting and rooftop garden detailing',
      'Implementation-ready landscape layout drawings'
    ]
  },
  {
    id: 'building-design',
    index: '03',
    category: 'Design',
    categoryBn: 'ডিজাইন',
    enTitle: 'Building Design',
    bnTitle: 'বিল্ডিং ডিজাইন (Building Design)',
    icon: 'building',
    shortDesc: 'আপনার জমির উপযোগী পূর্ণাঙ্গ স্থাপত্য ও স্ট্রাকচারাল ভবন নকশা।',
    shortDescEn: 'Complete architectural and structural building design tailored to your plot.',
    fullDesc: 'আপনার জমির উপযোগী পূর্ণাঙ্গ স্থাপত্য ও স্ট্রাকচারাল ভবন নকশা।',
    fullDescEn: 'Complete architectural and structural building design tailored to your plot.',
    overview: 'প্রাথমিক কনসেপ্ট থেকে শুরু করে অনুমোদন ও নির্মাণ-উপযোগী পূর্ণাঙ্গ আর্কিটেকচারাল, স্ট্রাকচারাল এবং এমইপি (MEP) ড্রয়িং প্যাকেজ।',
    overviewEn: 'A comprehensive building design workflow covering conceptual planning, architectural working drawings, structural engineering, and coordinated MEP documentation.',
    steps: [
      'প্রজেক্ট ব্রিফিং, জমির তথ্য বিশ্লেষণ ও প্রাথমিক ফিজিবিলিটি স্টাডি',
      'কনসেপ্ট ফ্লোর প্ল্যান ও স্পেশাল জোনিং (Client Feedback অনুযায়ী সংশোধনসহ)',
      'ফাইনাল আর্কিটেকচারাল ফ্লোর প্ল্যান, এলিভেশন ও সেকশন ড্রয়িং',
      'এক্সটেরিয়র ৩ডি (3D) ভিজ্যুয়ালাইজেশন ও ম্যাটেরিয়াল স্টাডি',
      'কর্তৃপক্ষ/পৌরসভা অনুমোদন-উপযোগী সাবমিশন ড্রয়িং (প্রযোজ্য ক্ষেত্রে)',
      'স্ট্রাকচারাল ডিজাইন ও ডিটেইলড রিইনফোর্সমেন্ট (RCC/ফাউন্ডেশন) ড্রয়িং',
      'ইলেকট্রিক্যাল লেআউট ও লোড ডিস্ট্রিবিউশন ড্রয়িং',
      'প্লাম্বিং ও স্যানিটারি ওয়াটার সাপ্লাই/ড্রেনেজ ড্রয়িং',
      'দরজা-জানালা, টাইলস ও ফিনিশিং শিডিউলসহ ওয়ার্কিং ড্রয়িং বুকলেট',
      'নির্মাণ শুরুর পূর্বে ফাইনাল ড্রয়িং রিভিউ ও ডকুমেন্টেশন হস্তান্তর'
    ],
    stepsEn: [
      'Client brief intake, site study, and initial spatial feasibility',
      'Conceptual floor plans and functional zoning with iterative revisions',
      'Final architectural floor plans, elevations, and cross-sections',
      '3D exterior architectural visualization and material palette study',
      'Authority/municipal submission drawing set (as applicable to project)',
      'Structural analysis and detailed RCC/foundation reinforcement drawings',
      'Electrical layout, lighting points, and circuit distribution plans',
      'Plumbing, water supply, and sanitary drainage layout drawings',
      'Architectural working drawings (doors, windows, finishes schedule)',
      'Pre-construction drawing coordination and final deliverable handover'
    ]
  },
  {
    id: 'interior-design',
    index: '04',
    category: 'Design',
    categoryBn: 'ডিজাইন',
    enTitle: 'Interior Design',
    bnTitle: 'ইন্টেরিয়র ডিজাইন (Interior Design)',
    icon: 'interior',
    shortDesc: 'প্রাকৃতিক আলো ও উপাদানের ভারসাম্যে পরিমিত ও কার্যকরী অভ্যন্তরীণ নকশা।',
    shortDescEn: 'Functional, refined interior spaces balancing natural light and materiality.',
    fullDesc: 'প্রাকৃতিক আলো ও উপাদানের ভারসাম্যে পরিমিত ও কার্যকরী অভ্যন্তরীণ নকশা।',
    fullDescEn: 'Functional, refined interior spaces balancing natural light and materiality.',
    overview: 'আবাসিক ও বাণিজ্যিক অভ্যন্তরীণ স্থানের জন্য কার্যকরী ফার্নিচার লেআউট, লাইটিং, রঙ-উপাদান নির্বাচন এবং কাস্টম ক্যাবিনেট্রি ডিটেইলিং।',
    overviewEn: 'Tailored interior spatial planning for residential and commercial spaces—combining furniture layouts, lighting design, material palettes, and bespoke joinery.',
    steps: [
      'স্পেস প্ল্যানিং ও ফার্নিচার লেআউট (Space & Circulation Plan)',
      'ম্যাটেরিয়াল, কালার ও ফিনিশ মুডবোর্ড নির্বাচন',
      '৩ডি ইন্টেরিয়র রেন্ডার ও ভিজ্যুয়াল প্রিভিউ',
      'সিলিং, লাইটিং ও ইলেকট্রিক্যাল পয়েন্ট ডিটেইল ড্রয়িং',
      'কাস্টম ক্যাবিনেট, কিচেন ও ওয়ার্ড্রোব ওয়ার্কিং ড্রয়িং'
    ],
    stepsEn: [
      'Interior space planning and ergonomic furniture layout',
      'Material, surface finish, and color moodboard curation',
      '3D interior visualization renders for key rooms',
      'False ceiling, lighting, and electrical fixture layout drawings',
      'Custom cabinetry, kitchen, and joinery working details'
    ]
  },
  {
    id: 'estimating-and-costing',
    index: '05',
    category: 'Execution',
    categoryBn: 'বাস্তবায়ন',
    enTitle: 'Estimating & Costing',
    bnTitle: 'এস্টিমেটিং ও কস্টিং (Estimating & Costing)',
    icon: 'costing',
    shortDesc: 'স্বচ্ছ বিওকিউ (BOQ) প্রস্তুতি এবং নির্মাণ ব্যয়ের নির্ভুল প্রাক্কলন।',
    shortDescEn: 'Transparent BOQ preparation and accurate construction cost estimation.',
    fullDesc: 'স্বচ্ছ বিওকিউ (BOQ) প্রস্তুতি এবং নির্মাণ ব্যয়ের নির্ভুল প্রাক্কলন।',
    fullDescEn: 'Transparent BOQ preparation and accurate construction cost estimation.',
    overview: 'অনুমোদিত ড্রয়িংয়ের ওপর ভিত্তি করে ইট, বালু, সিমেন্ট, রড ও ফিনিশিং উপকরণের পরিমাণ নির্ণয় এবং ধাপভিত্তিক সম্ভাব্য বাজেট তৈরি।',
    overviewEn: 'Detailed quantity take-offs and structured cost breakdowns based on approved drawings so clients can plan budgets and procurement with clarity.',
    steps: [
      'ড্রয়িং অনুযায়ী বিস্তারিত কোয়ান্টিটি টেক-অফ (Quantity Take-off)',
      'ধাপভিত্তিক নির্মাণ উপকরণের তালিকা (রড, সিমেন্ট, ইট, বালু ইত্যাদি)',
      'বিল অব কোয়ান্টিটিজ (BOQ) এবং ফিনিশিং আইটেম প্রাক্কলন',
      'বাজেট অপ্টিমাইজেশন ও ভ্যালু ইঞ্জিনিয়ারিং পরামর্শ'
    ],
    stepsEn: [
      'Detailed quantity take-off from architectural and structural drawings',
      'Stage-wise material schedule (steel, cement, brick, aggregates)',
      'Structured Bill of Quantities (BOQ) and finishing cost estimate',
      'Budget planning and practical value-engineering review'
    ]
  },
  {
    id: 'quality-inspection-supervision',
    index: '06',
    category: 'Execution',
    categoryBn: 'বাস্তবায়ন',
    enTitle: 'Quality Inspection & Site Supervision',
    bnTitle: 'কোয়ালিটি ইন্সপেকশন ও সাইট সুপারভিশন',
    icon: 'inspection',
    shortDesc: 'নকশা ও নির্মাণমান নিশ্চিত করতে নিয়মিত মাঠপর্যায়ে প্রকৌশল তদারকি।',
    shortDescEn: 'On-site engineering inspection to ensure drawing compliance and build quality.',
    fullDesc: 'নকশা ও নির্মাণমান নিশ্চিত করতে নিয়মিত মাঠপর্যায়ে প্রকৌশল তদারকি।',
    fullDescEn: 'On-site engineering inspection to ensure drawing compliance and build quality.',
    overview: 'নির্মাণকাজ যেন অনুমোদিত আর্কিটেকচারাল ও স্ট্রাকচারাল ড্রয়িং অনুযায়ী সঠিকভাবে সম্পন্ন হয়, তা নিশ্চিত করতে গুরুত্বপূর্ণ ধাপগুলোতে সাইট পরিদর্শন।',
    overviewEn: 'Scheduled engineering site visits at critical construction milestones to verify alignment with approved drawings, reinforcement detailing, and workmanship.',
    steps: [
      'লেআউট, ফাউন্ডেশন ও কলাম-বিম রড বাঁধাই (Rebar) যাচাই',
      'ঢালাই-পূর্ব (Pre-Pour) ফর্মওয়ার্ক ও মিক্স অনুপাত পরিদর্শন',
      'ইটের গাঁথুনি, প্লাস্টার ও ওয়াটারপ্রুফিং মান যাচাই',
      'সাইট ভিজিট চেকলিস্ট ও সংশোধনী নির্দেশনা প্রদান'
    ],
    stepsEn: [
      'Layout, foundation, and column/beam reinforcement verification',
      'Pre-pour formwork alignment and concrete mix inspection',
      'Masonry, plastering, and waterproofing quality checks',
      'Milestone inspection summary and corrective site notes'
    ]
  },
  {
    id: 'project-management',
    index: '07',
    category: 'Other Services',
    categoryBn: 'অন্যান্য সেবা',
    enTitle: 'Project Management',
    bnTitle: 'প্রজেক্ট ম্যানেজমেন্ট (Project Management)',
    icon: 'management',
    shortDesc: 'শুরু থেকে সমাপ্তি পর্যন্ত সময়সূচি, সমন্বয় এবং কারিগরি পরিচালনা।',
    shortDescEn: 'End-to-end scheduling, coordination, and technical oversight from start to finish.',
    fullDesc: 'শুরু থেকে সমাপ্তি পর্যন্ত সময়সূচি, সমন্বয় এবং কারিগরি পরিচালনা।',
    fullDescEn: 'End-to-end scheduling, coordination, and technical oversight from start to finish.',
    overview: 'ডিজাইন টিম, ঠিকাদার ও উপকরণ সরবরাহকারীদের মধ্যে সমন্বয় রেখে নির্ধারিত সময় ও বাজেটের ভেতরে প্রকল্প এগিয়ে নেওয়ার সুশৃঙ্খল ব্যবস্থাপনা।',
    overviewEn: 'Coordinated planning and execution oversight aligning design consultants, contractors, timelines, and procurement milestones from kickoff to handover.',
    steps: [
      'প্রকল্পের ধাপভিত্তিক টাইমলাইন ও ওয়ার্ক শিডিউল তৈরি',
      'ঠিকাদার, প্রকৌশলী ও ভেন্ডরদের কাজের সমন্বয়',
      'নিয়মিত অগ্রগতি পর্যবেক্ষণ ও বাজেট ট্র্যাকিং',
      'সমাপনী চেকলিস্ট ও হ্যান্ডওভার সহায়তা'
    ],
    stepsEn: [
      'Master project timeline and milestone scheduling',
      'Coordination across design team, contractors, and vendors',
      'Progress tracking and periodic status reporting',
      'Final snag-list review and handover support'
    ]
  },
  {
    id: 'water-treatment-filtering',
    index: '08',
    category: 'Other Services',
    categoryBn: 'অন্যান্য সেবা',
    enTitle: 'Water Treatment and Filtering',
    bnTitle: 'ওয়াটার ট্রিটমেন্ট ও ফিল্টারিং',
    icon: 'water',
    shortDesc: 'নিরাপদ ও বিশুদ্ধ পানির জন্য নির্ভরযোগ্য ওয়াটার ফিল্টারিং ও ট্রিটমেন্ট সমাধান।',
    shortDescEn: 'Reliable water filtration and treatment engineering for clean, safe supply.',
    fullDesc: 'নিরাপদ ও বিশুদ্ধ পানির জন্য নির্ভরযোগ্য ওয়াটার ফিল্টারিং ও ট্রিটমেন্ট সমাধান।',
    fullDescEn: 'Reliable water filtration and treatment engineering for clean, safe supply.',
    overview: 'আবাসিক, বাণিজ্যিক বা প্রাতিষ্ঠানিক ভবনের পানির চাহিদা ও উৎস অনুযায়ী আয়রন, হার্ডনেস ও জীবাণুমুক্তকরণ ফিল্টারিং সিস্টেম পরিকল্পনা।',
    overviewEn: 'System sizing and technical layout for domestic or commercial water filtration, iron/hardness removal, and safe storage integration.',
    steps: [
      'পানির উৎস, দৈনিক চাহিদা ও প্রাথমিক পানির মান পর্যালোচনা',
      'উপযুক্ত ফিল্টারিং ও ট্রিটমেন্ট ক্যাপাসিটি নির্ধারণ',
      'ভবনের প্লাম্বিং ও রিজার্ভারের সাথে সিস্টেম ইন্টিগ্রেশন প্ল্যান',
      'নিয়মিত রক্ষণাবেক্ষণ ও ফিল্টার মিডিয়া গাইডলাইন'
    ],
    stepsEn: [
      'Water source, daily demand, and baseline quality review',
      'Filtration and treatment system capacity sizing',
      'Plumbing and overhead/underground tank integration layout',
      'Routine maintenance and filter media upkeep guidelines'
    ]
  },
  {
    id: 'solar-electrical-installation-maintenance',
    index: '09',
    category: 'Other Services',
    categoryBn: 'অন্যান্য সেবা',
    enTitle: 'Solar Electrical System Installation and Maintenance',
    bnTitle: 'সোলার ইলেকট্রিক্যাল সিস্টেম ইনস্টলেশন ও রক্ষণাবেক্ষণ',
    icon: 'solar',
    shortDesc: 'আবাসিক ও বাণিজ্যিক ভবনের জন্য নির্ভরযোগ্য সোলার পাওয়ার সিস্টেম স্থাপন ও রক্ষণাবেক্ষণ।',
    shortDescEn: 'Reliable solar PV electrical system installation and ongoing maintenance for buildings.',
    fullDesc: 'আবাসিক ও বাণিজ্যিক ভবনের জন্য নির্ভরযোগ্য সোলার পাওয়ার সিস্টেম স্থাপন ও রক্ষণাবেক্ষণ।',
    fullDescEn: 'Reliable solar PV electrical system installation and ongoing maintenance for buildings.',
    overview: 'ভবনের বিদ্যুতের চাহিদা, ছাদের জায়গা এবং সূর্যালোক বিশ্লেষণ করে অন-গ্রিড, অফ-গ্রিড বা হাইব্রিড সোলার ইলেকট্রিক্যাল সিস্টেম ডিজাইন, ইনস্টলেশন ও নিয়মিত রক্ষণাবেক্ষণ।',
    overviewEn: 'End-to-end solar electrical system sizing, roof-mounted PV installation, inverter/battery integration, and scheduled preventive maintenance.',
    steps: [
      'লোড অ্যানালাইসিস ও ছাদের সোলার ফিজিবিলিটি পরিদর্শন',
      'অন-গ্রিড / হাইব্রিড / অফ-গ্রিড সিস্টেম ডিজাইন ও ক্যাপাসিটি নির্ধারণ',
      'সোলার প্যানেল মাউন্টিং, ইনভার্টার, সুরক্ষা ও তার সংযোগ স্থাপন',
      'টেস্টিং, কমিশনিং ও নিয়মিত পারফরম্যান্স রক্ষণাবেক্ষণ'
    ],
    stepsEn: [
      'Electrical load assessment and rooftop solar feasibility survey',
      'On-grid, hybrid, or off-grid system sizing and layout design',
      'PV panel mounting, inverter, earthing, and protection installation',
      'System testing, commissioning, and scheduled maintenance support'
    ]
  }
];
