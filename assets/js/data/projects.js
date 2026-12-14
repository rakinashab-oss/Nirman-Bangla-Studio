/**
 * Nirman Bangla Studio — Featured Portfolio Projects Data
 * Supports Bangla ('bn') default and full English ('en') mode.
 * Used as fallback until Firestore projects are published via the Admin CMS.
 */

export const PROJECT_CATEGORIES = [
  'All',
  'Residential',
  'Commercial',
  'Interior Design',
  'Structural Design',
  '3D Visualization',
  'Other Projects'
];

export const PROJECTS = [
  {
    id: 'courtyard-residence',
    title: 'কোর্টইয়ার্ড ব্রিক ও কংক্রিট রেসিডেন্স',
    titleEn: 'Courtyard Brick & Concrete Residence',
    englishSubtitle: 'Tropical Modernist Courtyard House',
    category: 'Residential',
    location: 'Jashore, Bangladesh',
    year: '2026',
    area: '4,200 Sq. Ft.',
    floors: 'G + 1 Storey',
    isDemo: false,
    featured: true,
    coverImage: 'assets/images/hero-architecture.jpg',
    shortDesc: 'আলো-বাতাসের স্বাভাবিক প্রবাহ, টেরাকোটা জালি এবং কংক্রিটের পরিমিত ব্যবহারে পরিকল্পিত একটি সমসাময়িক আবাসিক প্রকল্প।',
    shortDescEn: 'A contemporary residential project planned around natural cross-ventilation, terracotta jali screens, and restrained board-formed concrete.',
    overview: 'এই আবাসিক প্রকল্পটি বাংলাদেশের উষ্ণ ও আর্দ্র আবহাওয়ার উপযোগী করে নকশা করা হয়েছে। বাড়ির কেন্দ্রে একটি খোলা উঠান ও জলাধার রাখা হয়েছে, যা প্রাকৃতিক শীতলতা বজায় রাখে এবং প্রতিটি কক্ষে পর্যাপ্ত দিনের আলো পৌঁছে দেয়।',
    overviewEn: 'This residential design is tailored for Bangladesh’s warm and humid climate. An open central courtyard and reflecting water body naturally cool the microclimate while bringing abundant daylight into every living space.',
    concept: 'স্থাপত্যিক নকশায় স্থানীয় লাল ইট, ফেয়ার-ফেসড কংক্রিট এবং কাঠের উষ্ণতার সমন্বয় ঘটানো হয়েছে। ছায়াযুক্ত বারান্দা ও ছিদ্রযুক্ত জালি দেয়াল সরাসরি রোদ কমিয়ে ঘরের ভেতরে আরামদায়ক পরিবেশ তৈরি করে।',
    conceptEn: 'The architectural expression balances locally sourced red brick, fair-faced concrete, and warm timber accents. Deep shaded verandas and perforated jali walls filter harsh sunlight to maintain comfortable interior temperatures.',
    specs: [
      { label: 'Project Type', value: 'Residential Villa' },
      { label: 'Plot Area', value: '6.5 Katha (Approx.)' },
      { label: 'Built-up Area', value: '4,200 Sq. Ft.' },
      { label: 'Structural System', value: 'RCC Frame with Cantilevered Slabs' },
      { label: 'Primary Materials', value: 'Board-formed Concrete, Terracotta Brick, Glass' },
      { label: 'Climate Strategy', value: 'Cross-Ventilation & Courtyard Shading' },
      { label: 'Scope', value: 'Architecture, Structure & 3D Visualization' },
      { label: 'Location', value: 'Jashore, Bangladesh' }
    ],
    gallery: [
      {
        src: 'assets/images/hero-architecture.jpg',
        caption: 'সম্মুখভাগ ও জলাধার সংলগ্ন উঠানের সামগ্রিক দৃশ্য',
        captionEn: 'Primary facade and courtyard reflecting pool view'
      },
      {
        src: 'assets/images/project-residential-2.jpg',
        caption: 'সন্ধ্যাবেলায় রুফটপ টেরেস ও ক্যান্টিলিভার অংশের আলোকসজ্জা',
        captionEn: 'Evening illumination of the rooftop terrace and cantilevered volumes'
      },
      {
        src: 'assets/images/studio-workspace.jpg',
        caption: 'উপাদান নির্বাচন ও প্রারম্ভিক স্থাপত্যিক স্টাডি মডেল',
        captionEn: 'Material palette selection and preliminary architectural study model'
      }
    ]
  },
  {
    id: 'civic-commercial-hub',
    title: 'আরবান কমার্শিয়াল অ্যান্ড অফিস হাব',
    titleEn: 'Urban Commercial & Office Hub',
    englishSubtitle: 'Contemporary Multi-Storey Commercial Facade',
    category: 'Commercial',
    location: 'Khulna Division, Bangladesh',
    year: '2026',
    area: '18,500 Sq. Ft.',
    floors: 'G + 5 Storeys',
    isDemo: false,
    featured: true,
    coverImage: 'assets/images/project-commercial.jpg',
    shortDesc: 'বাণিজ্যিক কার্যকারিতা, প্রাকৃতিক আলো এবং আধুনিক কাঠামোগত শৃঙ্খলার সমন্বয়ে নির্মিত একটি বহুতল অফিস ও রিটেইল ভবন।',
    shortDescEn: 'A multi-storey office and retail building combining commercial efficiency, daylighting, and contemporary structural clarity.',
    overview: 'শহরের ব্যস্ত বাণিজ্যিক এলাকায় আধুনিক কর্মপরিবেশ ও রিটেইল স্পেস তৈরির উদ্দেশ্যে এই প্রকল্পটি পরিকল্পনা করা হয়েছে। নিচতলায় ডাবল-হাইট লবি এবং উপরের তলাগুলোতে নমনীয় অফিস ফ্লোর প্লেট রাখা হয়েছে।',
    overviewEn: 'Conceived for a vibrant urban commercial district, this project integrates a welcoming double-height ground-floor lobby with flexible, column-optimized office floor plates above.',
    concept: 'ভবনের সম্মুখভাগে ভার্টিক্যাল টিম্বার লুভার ও কংক্রিটের গভীর বারান্দা ব্যবহার করা হয়েছে, যা তাপমাত্রা নিয়ন্ত্রণের পাশাপাশি ভবনটিকে একটি স্বতন্ত্র স্থাপত্যিক পরিচয় দেয়।',
    conceptEn: 'Vertical timber louvers and deep recessed concrete balconies mitigate solar heat gain while giving the building a calm, recognizable architectural rhythm.',
    specs: [
      { label: 'Project Type', value: 'Commercial & Office' },
      { label: 'Total Floor Area', value: '18,500 Sq. Ft.' },
      { label: 'Height', value: '6 Storeys (G + 5)' },
      { label: 'Structural Grid', value: 'Flat Slab & Shear Wall Core' },
      { label: 'Facade System', value: 'Low-E Glass & Timber Louvers' },
      { label: 'Vertical Circulation', value: '2 Passenger Lifts + Fire Stair' },
      { label: 'Scope', value: 'Architectural & Structural Planning' },
      { label: 'Location', value: 'Khulna Division' }
    ],
    gallery: [
      {
        src: 'assets/images/project-commercial.jpg',
        caption: 'গোধূলি আলোয় বাণিজ্যিক ভবনের সম্মুখভাগের দৃশ্য',
        captionEn: 'Twilight facade view of the commercial building'
      },
      {
        src: 'assets/images/project-structural.jpg',
        caption: 'অভ্যন্তরীণ অ্যাট্রিয়াম ও প্রাকৃতিক আলোর স্কাইলাইট ব্যবস্থা',
        captionEn: 'Interior atrium and natural skylight structural arrangement'
      }
    ]
  },
  {
    id: 'cantilever-duplex',
    title: 'ক্যান্টিলিভার্ড ডুপ্লেক্স ও রুফ গার্ডেন',
    titleEn: 'Cantilevered Duplex & Roof Garden',
    englishSubtitle: '3-Storey Minimalist Urban Residence',
    category: 'Residential',
    location: 'Jashore, Bangladesh',
    year: '2026',
    area: '3,600 Sq. Ft.',
    floors: 'G + 2 Storeys',
    isDemo: false,
    featured: true,
    coverImage: 'assets/images/project-residential-2.jpg',
    shortDesc: 'ছোট শহরের আবাসিক প্লটে গোপনীয়তা, ছাদবাগান এবং আধুনিক জ্যামিতিক ফর্মের ভারসাম্যপূর্ণ প্রয়োগ।',
    shortDescEn: 'Balanced application of privacy, rooftop greenery, and clean geometric proportions on a compact urban plot.',
    overview: 'শহুরে সীমিত জমিতে একটি পরিবারের জন্য খোলামেলা ও প্রশান্ত আবাসন তৈরির লক্ষ্যে এই ডুপ্লেক্স নকশাটি তৈরি করা হয়েছে। প্রতিটি তলায় সবুজের সংযোগ ও প্রাকৃতিক আলো নিশ্চিত করা হয়েছে।',
    overviewEn: 'Designed for a compact urban plot, this duplex creates an airy, serene family home with integrated greenery and natural daylight across every level.',
    concept: 'পরিষ্কার অনুভূমিক স্ল্যাব এবং উন্মুক্ত ইটের দেয়ালের বৈপরীত্য ভবনের ফর্মকে প্রাণবন্ত করেছে। ছাদের অংশটি পারিবারিক আড্ডা ও বাগান করার উপযোগী করে সাজানো হয়েছে।',
    conceptEn: 'Clean horizontal concrete slabs contrast with tactile exposed brick walls, while the rooftop terrace serves as a private garden retreat for family gatherings.',
    specs: [
      { label: 'Project Type', value: 'Urban Duplex' },
      { label: 'Built-up Area', value: '3,600 Sq. Ft.' },
      { label: 'Levels', value: '3 Storeys' },
      { label: 'Structure', value: 'Reinforced Concrete Cantilever' },
      { label: 'Finish Palette', value: 'Fair-faced Concrete & Exposed Brick' },
      { label: 'Landscape', value: 'Integrated Rooftop Terrace' },
      { label: 'Scope', value: 'Full Architectural & Interior Design' },
      { label: 'Location', value: 'Jashore, Bangladesh' }
    ],
    gallery: [
      {
        src: 'assets/images/project-residential-2.jpg',
        caption: 'ডুপ্লেক্স আবাসনের সন্ধ্যাবেলার এক্সটেরিয়র ভিউ',
        captionEn: 'Dusk exterior view of the urban duplex residence'
      },
      {
        src: 'assets/images/hero-architecture.jpg',
        caption: 'উপাদান ও জ্যামিতিক অনুপাতের বিকল্প দৃষ্টিভঙ্গি',
        captionEn: 'Alternative study of materiality and geometric proportions'
      }
    ]
  },
  {
    id: 'structural-atrium',
    title: 'লং-স্প্যান স্টিল ও কংক্রিট অ্যাট্রিয়াম',
    titleEn: 'Long-Span Steel & Concrete Atrium',
    englishSubtitle: 'Expressive Structural Engineering',
    category: 'Structural Design',
    location: 'Bangladesh',
    year: '2026',
    area: '9,400 Sq. Ft.',
    floors: 'Double-Height Span',
    isDemo: false,
    featured: true,
    coverImage: 'assets/images/project-structural.jpg',
    shortDesc: 'বড় স্প্যানের ছাদ কাঠামো, স্টিল ট্রাস এবং প্রাকৃতিক স্কাইলাইটের প্রকৌশলগত সমন্বয়।',
    shortDescEn: 'Engineering integration of long-span roof trusses, structural steel, and natural daylighting skylights.',
    overview: 'আধুনিক পাবলিক বা প্রাতিষ্ঠানিক ভবনের অভ্যন্তরীণ খোলামেলা পরিবেশ তৈরিতে কাঠামোগত নকশা কীভাবে স্থাপত্যের সৌন্দর্যে পরিণত হয়, এই প্রকল্পটি তারই একটি উদাহরণ।',
    overviewEn: 'This structural engineering project demonstrates how exposed structural systems can elevate architectural character in civic and institutional interiors.',
    concept: 'কলাম-মুক্ত প্রশস্ত স্থান তৈরির জন্য হালকা স্টিল ট্রাস এবং সুদৃঢ় আরসিসি কলামের সমন্বয় করা হয়েছে, যা ভূমিকম্প সহনশীলতা ও নান্দনিকতা উভয়ই নিশ্চিত করে।',
    conceptEn: 'Lightweight tubular steel roof trusses pair with reinforced concrete shear columns to achieve an 18-meter column-free span with seismic resilience.',
    specs: [
      { label: 'Project Type', value: 'Structural Atrium' },
      { label: 'Clear Span', value: '18 Meters' },
      { label: 'Roof System', value: 'Tubular Steel Space Truss' },
      { label: 'Sub-Structure', value: 'Reinforced Concrete Shear Columns' },
      { label: 'Design Code', value: 'BNBC 2020 Compliant' },
      { label: 'Daylighting', value: 'North-Facing Linear Skylights' },
      { label: 'Scope', value: 'Structural Analysis & Detailing' },
      { label: 'Location', value: 'Bangladesh' }
    ],
    gallery: [
      {
        src: 'assets/images/project-structural.jpg',
        caption: 'স্টিল ট্রাস ও স্কাইলাইট ছাদের কাঠামোগত বিন্যাস',
        captionEn: 'Structural arrangement of steel trusses and skylights'
      },
      {
        src: 'assets/images/project-commercial.jpg',
        caption: 'সম্মুখভাগের সাথে কাঠামোগত গ্রিডের সামঞ্জস্য',
        captionEn: 'Alignment of structural grid with the building facade'
      }
    ]
  },
  {
    id: 'cultural-pavilion',
    title: 'টেরাকোটা জালি কমিউনিটি ও পাঠাগার প্যাভিলিয়ন',
    titleEn: 'Terracotta Jali Community & Library Pavilion',
    englishSubtitle: 'Brick & Water Court Cultural Space',
    category: 'Other Projects',
    location: 'Jashore Region',
    year: '2026',
    area: '5,800 Sq. Ft.',
    floors: 'Single-Storey Pavilion',
    isDemo: false,
    featured: false,
    coverImage: 'assets/images/project-pavilion.jpg',
    shortDesc: 'বাংলার ঐতিহ্যবাহী ইটের স্থাপত্য ও সমসাময়িক মিনিমালিজমের মেলবন্ধনে একটি সামাজিক পাঠাগার।',
    shortDescEn: 'A community library bridging Bengal’s brick architectural heritage with contemporary minimalism.',
    overview: 'কমিউনিটি পাঠাগার ও সাংস্কৃতিক মিলনমেলা হিসেবে ব্যবহৃত হওয়ার উপযোগী একটি শান্ত, প্রকৃতি-ঘনিষ্ঠ ভবনের নকশা।',
    overviewEn: 'A cultural pavilion designed as a tranquil neighborhood library and gathering space immersed in nature.',
    concept: 'জলাশয়ের পাশে ছায়াযুক্ত বারান্দা এবং ইটের জালি দেয়াল ভেতরের পাঠকক্ষে মৃদু আলো ও বাতাস প্রবাহিত রাখে।',
    conceptEn: 'Shaded lakeside verandas and perforated brick jali screens filter soft daylight and cool breezes into the reading hall.',
    specs: [
      { label: 'Project Type', value: 'Cultural Pavilion' },
      { label: 'Built-up Area', value: '5,800 Sq. Ft.' },
      { label: 'Structure', value: 'Load-Bearing Brick & RCC Roof' },
      { label: 'Materials', value: 'Hand-molded Brick, Timber, Water Court' },
      { label: 'Scope', value: 'Architectural & Landscape Design' },
      { label: 'Location', value: 'Jashore Region' }
    ],
    gallery: [
      {
        src: 'assets/images/project-pavilion.jpg',
        caption: 'টেরাকোটা জালি ও জলাশয় সংলগ্ন পাঠাগার প্রাঙ্গণ',
        captionEn: 'Terracotta jali and water court library pavilion'
      }
    ]
  },
  {
    id: 'minimalist-studio-interior',
    title: 'মিনিমালিস্ট স্টুডিও ও ম্যাটেরিয়াল ল্যাব ইন্টেরিয়র',
    titleEn: 'Minimalist Studio & Material Lab Interior',
    englishSubtitle: 'Warm Timber & Stone Interior Direction',
    category: 'Interior Design',
    location: 'Jashore, Bangladesh',
    year: '2026',
    area: '1,650 Sq. Ft.',
    floors: 'Interior Fit-Out',
    isDemo: false,
    featured: false,
    coverImage: 'assets/images/studio-workspace.jpg',
    shortDesc: 'প্রাকৃতিক কাঠ, ট্র্যাভার্টাইন পাথর এবং নরম দিনের আলোয় সাজানো একটি শান্ত অভ্যন্তরীণ কর্মপরিবেশ।',
    shortDescEn: 'A calm interior workspace composed of natural oak, travertine stone, and diffused daylight.',
    overview: 'একটি আধুনিক স্থাপত্য স্টুডিও কিংবা নির্বাহী অফিসের অভ্যন্তরীণ নকশায় কীভাবে উপাদানের বিশুদ্ধতা ও কার্যকরী বিন্যাস একসাথে কাজ করে, তার একটি উপস্থাপনা।',
    overviewEn: 'An interior design study showing how material honesty and uncluttered spatial planning elevate an architectural studio or executive office.',
    concept: 'অতিরিক্ত সাজসজ্জা পরিহার করে প্রাকৃতিক উপাদান, পর্যাপ্ত স্টোরেজ এবং আরামদায়ক ওয়ার্কস্টেশনের ওপর গুরুত্ব দেওয়া হয়েছে।',
    conceptEn: 'Avoiding visual clutter, the interior prioritizes tactile natural materials, concealed storage, and ergonomic workstations.',
    specs: [
      { label: 'Project Type', value: 'Studio Interior' },
      { label: 'Floor Area', value: '1,650 Sq. Ft.' },
      { label: 'Material Palette', value: 'Oak Timber, Travertine, Brushed Brass' },
      { label: 'Lighting', value: 'Diffused Daylight + Warm Task Lighting' },
      { label: 'Scope', value: 'Interior Space Planning & Detailing' },
      { label: 'Location', value: 'Jashore, Bangladesh' }
    ],
    gallery: [
      {
        src: 'assets/images/studio-workspace.jpg',
        caption: 'ওয়ার্কস্পেস টেবিল ও উপাদান সমন্বয়ের দৃশ্য',
        captionEn: 'Workspace table and tactile material palette view'
      }
    ]
  },
  {
    id: '3d-visualization-residence',
    title: '৩ডি আর্কিটেকচারাল ভিজ্যুয়ালাইজেশন — লেকসাইড ভিলা',
    titleEn: '3D Architectural Visualization — Lakeside Villa',
    englishSubtitle: 'Photorealistic Exterior & Lighting Study',
    category: '3D Visualization',
    location: 'Bangladesh',
    year: '2026',
    area: '4,800 Sq. Ft.',
    floors: 'G + 1 Storey',
    isDemo: false,
    featured: false,
    coverImage: 'assets/images/project-residential-2.jpg',
    shortDesc: 'নির্মাণ শুরুর আগেই ভবনের আলো, ছায়া, উপাদান এবং পরিবেশের বাস্তবসম্মত ৩ডি প্রাক-দর্শন।',
    shortDescEn: 'Photorealistic 3D pre-visualization of architectural lighting, shadows, textures, and surroundings prior to construction.',
    overview: 'ক্লায়েন্ট যেন নির্মাণের পূর্বেই তার ভবনের চূড়ান্ত রূপ, টেক্সচার এবং রাতের আলোকসজ্জা স্পষ্টভাবে বুঝতে পারেন, সেজন্য ফটোরিয়ালিস্টিক ৩ডি ভিজ্যুয়ালাইজেশন।',
    overviewEn: 'A 3D visualization study enabling clients to evaluate exterior materiality, proportions, and evening lighting before construction begins.',
    concept: 'ভবনের প্রতিটি উপাদানের প্রতিফলন, সূর্যের কোণ এবং ল্যান্ডস্কেপিংয়ের বাস্তব অনুপাত নিখুঁতভাবে উপস্থাপন করা হয়েছে।',
    conceptEn: 'Physically accurate material reflections, solar angles, and landscape proportions are calibrated for realistic decision-making.',
    specs: [
      { label: 'Service Type', value: '3D Exterior Visualization' },
      { label: 'Deliverables', value: 'Daylight & Dusk High-Res Renders' },
      { label: 'Focus', value: 'Material Accuracy & Lighting Realism' },
      { label: 'Location', value: 'Bangladesh' }
    ],
    gallery: [
      {
        src: 'assets/images/project-residential-2.jpg',
        caption: 'সন্ধ্যাবেলার লাইটিং ও ম্যাটেরিয়াল রেন্ডার',
        captionEn: 'Dusk lighting and material render'
      },
      {
        src: 'assets/images/hero-architecture.jpg',
        caption: 'সকালের প্রাকৃতিক আলোয় ভবনের রেন্ডার',
        captionEn: 'Morning daylight architectural render'
      }
    ]
  }
];
