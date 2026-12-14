/**
 * Nirman Bangla Studio — Editorial Journal / Blog Articles Data
 * Supports Bangla ('bn') default and full English ('en') mode.
 * Used as fallback until Firestore articles are published via the Admin CMS.
 */

export const ARTICLES = [
  {
    id: 'tropical-modernism-bangladesh',
    title: 'বাংলাদেশের আবহাওয়ায় আধুনিক ও পরিবেশবান্ধব বাড়ি নির্মাণের মূলনীতি',
    titleEn: 'Principles of Modern, Climate-Responsive Home Design in Bangladesh',
    englishLabel: 'Architectural Essay',
    category: 'Architecture',
    date: 'নভেম্বর ২০২৬',
    dateEn: 'November 2026',
    readTime: '৫ মিনিট পাঠ',
    readTimeEn: '5 min read',
    featured: true,
    isDemo: false,
    image: 'assets/images/hero-architecture.jpg',
    excerpt: 'উষ্ণ ও আর্দ্র আবহাওয়ায় কৃত্রিম শীতাতপ নিয়ন্ত্রণের ওপর নির্ভরতা কমিয়ে কীভাবে প্রাকৃতিক আলো-বাতাস ও স্থানীয় উপাদানে আরামদায়ক বাসস্থান তৈরি করা যায়।',
    excerptEn: 'How to design comfortable homes using natural daylight, cross-ventilation, and local materials while reducing dependence on mechanical cooling.',
    content: [
      'বাংলাদেশের ভৌগোলিক ও জলবায়ু বাস্তবতায় একটি ভবন শুধু দেখতে সুন্দর হলেই চলে না, বরং গ্রীষ্মের তীব্র তাপ এবং বর্ষার আর্দ্রতার সাথে মানিয়ে নেওয়ার ক্ষমতা থাকতে হয়। আধুনিক স্থাপত্যে প্রাকৃতিক বায়ুপ্রবাহ বা ক্রস-ভেন্টিলেশন নিশ্চিত করা তাই প্রথম ও সবচেয়ে গুরুত্বপূর্ণ ধাপ।',
      'ভবনের উত্তর ও দক্ষিণ মুখের খোলা অংশগুলোর সঠিক বিন্যাস ঘরের ভেতরের তাপমাত্রা উল্লেখযোগ্যভাবে কমিয়ে দিতে পারে। পশ্চিম দিকের তীব্র রোদ প্রতিরোধে গভীর বারান্দা, লুভার অথবা ঐতিহ্যবাহী টেরাকোটা জালি দেয়াল অত্যন্ত কার্যকর ভূমিকা রাখে।',
      'উপাদান নির্বাচনের ক্ষেত্রে স্থানীয়ভাবে সহজলভ্য ইট, পরিমিত কংক্রিট এবং প্রাকৃতিক কাঠ ব্যবহার করলে যেমন নির্মাণ ব্যয় নিয়ন্ত্রণে থাকে, তেমনি ভবনটি প্রকৃতির সাথে সহজাতভাবে মিশে যায়।',
      'সঠিক পরিকল্পনা এবং স্থাপত্যিক শৃঙ্খলার মাধ্যমে একটি ছোট প্লটেও প্রশান্ত, আলোকিত এবং স্বাস্থ্যকর আবাসিক পরিবেশ গড়ে তোলা সম্ভব।'
    ],
    contentEn: [
      'In Bangladesh’s tropical climate, a building must do more than look visually appealing—it must respond gracefully to intense summer heat and monsoon humidity. Ensuring natural cross-ventilation is therefore the first and most vital principle of contemporary residential design.',
      'Thoughtful placement of north and south openings can significantly lower indoor temperatures. Against harsh western sun, deep verandas, timber louvers, or traditional terracotta jali screens act as effective passive shading.',
      'Selecting locally available brick, restrained concrete, and natural timber keeps construction costs predictable while grounding the architecture in its regional context.',
      'With disciplined spatial planning, even a compact urban plot can become a calm, daylight-filled, and healthy living environment.'
    ],
    quote: 'ভালো স্থাপত্য প্রকৃতির বিরুদ্ধে লড়াই করে না; বরং আলো, বাতাস ও ছায়াকে নিজস্ব উপাদানে পরিণত করে।',
    quoteEn: 'Good architecture does not fight nature; it transforms light, breeze, and shadow into its primary materials.'
  },
  {
    id: 'structural-safety-essentials',
    title: 'নিরাপদ বহুতল ভবন নির্মাণে স্ট্রাকচারাল ডিজাইনের গুরুত্ব',
    titleEn: 'Why Proper Structural Design Is Essential for Multi-Storey Safety',
    englishLabel: 'Engineering Insight',
    category: 'Engineering',
    date: 'অক্টোবর ২০২৬',
    dateEn: 'October 2026',
    readTime: '৪ মিনিট পাঠ',
    readTimeEn: '4 min read',
    featured: false,
    isDemo: false,
    image: 'assets/images/project-structural.jpg',
    excerpt: 'শুধু অনুমানের ওপর ভিত্তি করে নির্মাণ নয়—সয়েল টেস্ট ও সঠিক প্রকৌশলগত বিশ্লেষণ কীভাবে ভবনের নিরাপত্তা ও খরচ উভয়ই সুরক্ষিত রাখে।',
    excerptEn: 'Moving beyond guesswork—how soil testing and proper structural analysis protect both building safety and construction budgets.',
    content: [
      'অনেক সময় ভবন নির্মাণের ক্ষেত্রে স্থাপত্য নকশার পাশাপাশি স্ট্রাকচারাল ইঞ্জিনিয়ারিংকে সমান গুরুত্ব দেওয়া হয় না। অথচ একটি ভবনের দীর্ঘস্থায়িত্ব এবং বাসিন্দাদের নিরাপত্তা সম্পূর্ণভাবে নির্ভর করে সঠিক কাঠামোগত নকশার ওপর।',
      'নির্মাণ শুরুর আগে মাটির ভারবহন ক্ষমতা বা সয়েল টেস্ট করা অত্যন্ত জরুরি। মাটির গুণাগুণ অনুযায়ী ফাউন্ডেশনের ধরন নির্ধারণ করা হলে ভবিষ্যতে ভবন হেলে পড়া বা ফাটল ধরার ঝুঁকি দূর হয়।',
      'এছাড়া সঠিক গ্রেডের রড ও কংক্রিটের ব্যবহার এবং বিএনবিসি (BNBC) নীতিমালা অনুসরণ করে ভূমিকম্প-সহনশীল নকশা তৈরি করলে অপ্রয়োজনীয় উপাদান অপচয় কমে এবং নির্মাণ ব্যয়ও যুক্তিসঙ্গত থাকে।'
    ],
    contentEn: [
      'Too often, structural engineering receives less attention than exterior aesthetics during residential construction. Yet a building’s longevity and the safety of its occupants depend entirely on sound structural design.',
      'Conducting a soil test before construction begins is essential. Selecting the right foundation type based on soil bearing capacity prevents differential settlement and structural cracking.',
      'Furthermore, adhering to BNBC seismic guidelines and specifying accurate steel and concrete grades eliminates material waste while keeping overall construction costs balanced.'
    ],
    quote: 'সুদৃঢ় কাঠামোগত ভিত্তি প্রতিটি নান্দনিক স্থাপত্যের অদৃশ্য মেরুদণ্ড।',
    quoteEn: 'A sound structural frame is the quiet backbone of every enduring work of architecture.'
  },
  {
    id: 'minimalist-interior-space',
    title: 'ছোট পরিসরে প্রশান্তি: মিনিমালিস্ট ইন্টেরিয়র ডিজাইনের ব্যবহারিক দিক',
    titleEn: 'Calm in Compact Spaces: Practical Minimalist Interior Design',
    englishLabel: 'Interior Direction',
    category: 'Interior Design',
    date: 'সেপ্টেম্বর ২০২৬',
    dateEn: 'September 2026',
    readTime: '৪ মিনিট পাঠ',
    readTimeEn: '4 min read',
    featured: false,
    isDemo: false,
    image: 'assets/images/studio-workspace.jpg',
    excerpt: 'অতিরিক্ত সাজসজ্জা পরিহার করে আলো, নিরপেক্ষ রঙ এবং স্মার্ট স্টোরেজের মাধ্যমে কীভাবে ঘরকে বড় ও প্রশান্ত দেখানো যায়।',
    excerptEn: 'How light, neutral tones, and integrated storage make compact rooms feel spacious and calm without excessive ornament.',
    content: [
      'শহুরে অ্যাপার্টমেন্ট বা ছোট আবাসিক পরিসরে অভ্যন্তরীণ নকশার মূল লক্ষ্য হওয়া উচিত খোলামেলা অনুভূতি তৈরি করা। হালকা ও উষ্ণ নিরপেক্ষ রঙের দেয়াল ঘরের প্রাকৃতিক আলো প্রতিফলিত করে স্থানটিকে আরও প্রশস্ত দেখায়।',
      'বহুমুখী ব্যবহারযোগ্য আসবাবপত্র এবং দেয়াল-সংলগ্ন পরিচ্ছন্ন স্টোরেজ ব্যবস্থা ঘরের অপ্রয়োজনীয় জট কমিয়ে আনে।',
      'কৃত্রিম আলোর ক্ষেত্রে একসাথে উজ্জ্বল সাদা আলোর বদলে লেয়ার্ড ওয়ার্ম লাইটিং ব্যবহার করলে ঘরে একটি শান্ত ও আভিজাত্যপূর্ণ পরিবেশ সৃষ্টি হয়।'
    ],
    contentEn: [
      'In urban apartments and compact residences, the primary goal of interior design is to cultivate openness. Warm, neutral wall tones reflect natural daylight and visually expand the room.',
      'Multi-functional furniture and flush wall-integrated storage keep daily clutter out of sight.',
      'Replacing harsh overhead white bulbs with layered warm lighting creates a calm, understated atmosphere.'
    ],
    quote: 'মিনিমালিজম মানে শূন্যতা নয়; বরং যা সত্যিই প্রয়োজনীয়, তাকে যথাযথ মর্যাদা দেওয়া।',
    quoteEn: 'Minimalism is not emptiness; it is giving space and dignity to what truly matters.'
  },
  {
    id: '3d-visualization-value',
    title: 'নির্মাণের পূর্বেই ৩ডি ভিজ্যুয়ালাইজেশন কেন অপরিহার্য?',
    titleEn: 'Why 3D Visualization Before Construction Saves Time & Cost',
    englishLabel: 'Design Process',
    category: 'Visualization',
    date: 'আগস্ট ২০২৬',
    dateEn: 'August 2026',
    readTime: '৩ মিনিট পাঠ',
    readTimeEn: '3 min read',
    featured: false,
    isDemo: false,
    image: 'assets/images/project-commercial.jpg',
    excerpt: 'দ্বিমাত্রিক নকশা থেকে বাস্তব রূপ—৩ডি ভিজ্যুয়ালাইজেশন কীভাবে ক্লায়েন্ট ও প্রকৌশলীর মাঝে ভুল বোঝাবুঝি দূর করে এবং নির্মাণ ত্রুটি কমায়।',
    excerptEn: 'Bridging 2D drawings and built reality—how 3D visualization aligns expectations and prevents costly on-site revisions.',
    content: [
      'একজন সাধারণ ক্লায়েন্টের জন্য কেবল টুডি ফ্লোর প্ল্যান দেখে ভবনের চূড়ান্ত উচ্চতা, আলো-ছায়া কিংবা সম্মুখভাগের উপাদান কল্পনা করা কঠিন। এই সীমাবদ্ধতা দূর করে আধুনিক ৩ডি ভিজ্যুয়ালাইজেশন।',
      'ফটোরিয়ালিস্টিক ৩ডি মডেলের মাধ্যমে নির্মাণ শুরুর আগেই ভবনের রঙ, টাইলস, কাঠ বা কাঁচের সমন্বয় পরীক্ষা করে নেওয়া যায়। এতে নির্মাণ চলাকালীন সময়ে বারবার ডিজাইন পরিবর্তনের কারণে যে বাড়তি খরচ হয়, তা এড়ানো সম্ভব হয়।'
    ],
    contentEn: [
      'For most clients, interpreting final building proportions, shadow lines, and facade materials from 2D floor plans alone is challenging. Modern 3D visualization bridges this gap.',
      'Testing color palettes, tiles, timber, and glazing in a photorealistic 3D model before construction prevents expensive mid-project changes on site.'
    ],
    quote: 'ডিজিটাল পরিসরে নিখুঁত পরীক্ষা-নিরীক্ষা বাস্তব নির্মাণের অনিশ্চয়তা কমিয়ে দেয়।',
    quoteEn: 'Careful exploration in the digital model removes uncertainty on the construction site.'
  }
];
