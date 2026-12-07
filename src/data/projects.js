import { avenues } from './avenues.js';
const records = [
  {
    id: 'eduqour-6',
    slug: 'eduqour-6-0',
    title: 'EDUQOUR 6.0',
    avenue: 'community-service',
    status: 'completed',
    featured: true,
    coverImage: '/assets/eduqour-19.webp',
    imageAlt: 'Students and Rotaractors at the EDUQOUR 6.0 education initiative',
    summary: 'Helping young learners dream beyond the classroom.',
    description:
      'EDUQOUR 6.0 supports O/L students at MR/Navimana North K.V., Matara through academic guidance, career awareness, and confidence building. The programme brings revision sessions together with leadership, communication, and personal development activities to help students recognise their potential.',
    objectives: [
      'Motivate students towards learning and personal development.',
      'Provide guidance on educational and career pathways.',
      'Strengthen interpersonal skills, self-confidence, and positive attitudes.',
    ],
    activities: [
      'Revision sessions in Sinhala, Mathematics, History, and Science.',
      'A career guidance programme on the final day.',
      'Interactive discussions and confidence-building exercises.',
    ],
    startDate: '2026-10-13',
    endDate: '2026-10-15',
    dateLabel: '13–15 Oct 2026',
    location: 'MR/Navimana North K.V., Matara',
    gallery: [0, 1, 2, 3, 4, 5, 8, 10].map((i) => `/assets/eduqour-${i}.webp`),
    source: 'Impact Report- Eduqour 6.0.pdf; completed source folder',
    sourceNote:
      'The supplied document is titled an impact report but largely describes plans. Beneficiary counts and measured outcomes are awaiting confirmation.',
    team: [
      { name: 'Rtr. M. K. S. N. Indrajith', role: 'Project Manager' },
      { name: 'Rtr. K.H.I.D. Dassanayake', role: 'Project Manager' },
    ],
  },
  {
    id: 'uni-three-4',
    slug: 'uni-three-4-0',
    title: 'UNI-THREE 4.0',
    avenue: 'club-service',
    status: 'ongoing',
    featured: true,
    coverImage: '/assets/uni-three.webp',
    imageAlt: 'Official UNI-THREE 4.0 project introduction artwork',
    summary: 'Three universities. Shared experiences. Lasting connections.',
    description:
      'An inter-university collaboration between the Rotaract Clubs of the University of Ruhuna, University of Sri Jayewardenepura, and University of Peradeniya. Interactive sessions, team challenges, and knowledge exchange strengthen friendships while building leadership, teamwork, and creativity.',
    objectives: [
      'Strengthen relationships between three university communities.',
      'Develop leadership, teamwork, and communication skills.',
      'Encourage creativity, problem-solving, and knowledge sharing.',
    ],
    activities: [
      'Interactive team challenges and collaborative problem-solving.',
      'Knowledge-sharing sessions across university clubs.',
    ],
    outcomes: [
      'Phase 1 successfully completed on 10 October 2026 at the University of Sri Jayewardenepura.',
      'Phase 2 successfully completed on 29 November 2026 at the University of Ruhuna.',
      'Final phase is upcoming at the University of Peradeniya; date to be confirmed.',
    ],
    dateLabel: 'Final phase ahead',
    location: 'Ruhuna · Sri Jayewardenepura · Peradeniya',
    partners: [
      'Rotaract Club of University of Sri Jayewardenepura',
      'Rotaract Club of University of Peradeniya',
    ],
    documents: [
      { label: 'Project information', url: '/documents/uni-three-information.pdf' },
      {
        label: 'Partnership proposal · public extract',
        url: '/documents/uni-three-partnership.pdf',
      },
    ],
    team: [
      { name: 'Rtr. M.K.S.N. Indrajith', role: 'Project Manager' },
      { name: 'Rtr. W. Nisanka Hansamali', role: 'Project Manager' },
    ],
    source: 'UNI THREE 4.0 Project Information.pdf',
  },
  {
    id: 'groots-3',
    slug: 'groots-3-0',
    title: 'GROOTS 3.0',
    avenue: 'environmental-service',
    status: 'ongoing',
    featured: true,
    monogram: 'G3',
    summary: 'Protecting mangroves. Preserving coastal futures.',
    description:
      'GROOTS 3.0 focuses on protecting and restoring mangrove ecosystems in the Koggala area. A creative video series introduces the importance of mangroves to biodiversity, coastal protection, and local communities, alongside plans for practical conservation activities.',
    objectives: [
      'Raise awareness of the ecological importance of mangroves.',
      'Support native mangrove planting and expert-guided removal of invasive plants.',
      'Encourage youth participation in coastal ecosystem conservation.',
    ],
    activities: [
      'A creative mangrove awareness video series.',
      'Planned conservation and restoration activities under expert guidance.',
      'Follow-up monitoring of planted mangroves.',
    ],
    expectedOutcomes: [
      'Improved understanding of biodiversity and coastal protection.',
      'Contribution to restoration of a selected mangrove ecosystem.',
    ],
    location: 'Koggala Lagoon',
    documents: [{ label: 'Project overview', url: '/documents/groots-overview.pdf' }],
    source: 'GROOTS 3.0 Project Information .pdf',
    sourceNote: 'The project date is marked TBC in the supplied document.',
  },
  {
    id: 'athena-2',
    slug: 'athena-2-0',
    title: 'Athena 2.0',
    avenue: 'community-service',
    status: 'upcoming',
    featured: true,
    monogram: 'A2',
    summary: 'Creating space for girls and women to learn, share, and grow.',
    description:
      'Athena 2.0 supports girls and women from marginalised communities through education, personal development, health awareness, and inspirational learning. The programme aims to create a safe and supportive environment for shared growth.',
    objectives: [
      'Support education, leadership development, and life skills.',
      'Raise awareness of women’s rights and gender equality.',
      'Build awareness of maternal health and mental well-being.',
      'Develop confidence through grooming and professional etiquette.',
    ],
    activities: [
      'Girl guiding sessions for schoolgirls.',
      'Collection and distribution of maternity care items.',
      'Personal grooming and professional etiquette sessions.',
      'Women’s empowerment awareness campaigns.',
    ],
    expectedOutcomes: [
      'Increased awareness of rights, safety, and gender equality.',
      'Improved leadership, communication, and confidence.',
    ],
    documents: [{ label: 'Project proposal overview', url: '/documents/athena-overview.pdf' }],
    source: 'Athena 2.0.pdf; upcoming source folder',
  },
  {
    id: 'ocean-wave',
    slug: 'ocean-wave',
    title: 'Ocean Wave',
    avenue: 'international-service',
    status: 'ongoing',
    summary: 'Water safety knowledge that can make a difference.',
    description:
      'A community safety initiative raising awareness of water safety, drowning prevention, and emergency response. Expert-led awareness and practical guidance help participants identify hazards, understand aquatic emergencies, and learn basic lifesaving practices.',
    objectives: [
      'Educate university students, school students, and online communities on water safety and drowning prevention.',
    ],
    activities: [
      'Practical awareness sessions led by certified lifesaving professionals.',
      'Rip current identification, safe swimming practices, and rescue demonstrations.',
      'Training in lifesaving equipment and emergency response.',
      'Sharing educational content online.',
    ],
    expectedOutcomes: ['Greater confidence and awareness around water-related risks.'],
    timeline: '27 August – 11 October; year not specified',
    source: 'Ocean wave.docx; duplicated in cyber Shield.docx',
    sourceNote:
      'Status follows the supplied ongoing folder. The timeline has no year and needs reconfirmation.',
  },
  {
    id: 'cyber-shield-2',
    slug: 'cyber-shield-2-0',
    title: 'Cyber Shield 2.0',
    avenue: 'it-avenue',
    relatedAvenues: ['international-service'],
    status: 'ongoing',
    monogram: 'CS',
    summary: 'Digital confidence begins with digital awareness.',
    description:
      'An international initiative for cybersecurity awareness, digital resilience, and responsible digital citizenship. Interactive learning with cybersecurity professionals helps students and the public navigate the digital world safely, ethically, and confidently.',
    objectives: [
      'Promote safe online behaviour and responsible digital citizenship.',
      'Strengthen digital resilience and awareness of support services.',
    ],
    activities: [
      'Expert-led cybersecurity awareness sessions.',
      'Workshops on privacy, phishing, scams, and responsible AI use.',
      'Panel discussions with local and international experts.',
      'Guidance on reporting incidents to trusted authorities such as Sri Lanka CERT.',
    ],
    expectedOutcomes: [
      'A community better equipped to recognise cyber threats and make responsible choices online.',
    ],
    timeline: '21 September – 14 November; year not specified',
    source: 'Identical content in cyber Shield.docx and Ocean wave.docx',
    sourceNote:
      'Published once under IT Avenue and cross-linked to International Service. Final avenue ownership, timeline year, and current status need confirmation.',
  },
  {
    id: 'indico-3',
    slug: 'indico-3-0',
    title: 'INDICO 3.0',
    avenue: 'international-service',
    status: 'upcoming',
    summary: 'Inclusive opportunities. More independent futures.',
    description:
      'INDICO 3.0 aims to empower persons with disabilities through career guidance, entrepreneurship development, skill-building workshops, and mentorship. The initiative connects participants, professionals, and community partners to support social and economic inclusion.',
    objectives: [
      'Strengthen career readiness, entrepreneurship, and confidence through inclusive learning.',
    ],
    activities: [
      'Career guidance and professional mentorship.',
      'Entrepreneurship development and skills workshops.',
      'Inclusive networking and motivational sessions.',
      'Community engagement on equal opportunities and disability inclusion.',
    ],
    expectedOutcomes: [
      'Practical skills, greater confidence, and clearer routes to independent living.',
    ],
    timeline: '6 December – 21 February; years not specified',
    source: 'INDICO.docx; upcoming source folder',
    sourceNote: 'Dates and present status need confirmation. No year has been inferred.',
  },
  {
    id: 'pixora',
    slug: 'pixora',
    title: 'Pixora',
    avenue: 'public-relations',
    status: 'ongoing',
    coverImage: '/assets/pixora.webp',
    imageAlt: 'Official Pixora online flyer design competition poster',
    summary: 'Student creativity, expressed through purposeful design.',
    description:
      'Pixora is an online flyer design competition encouraging student creativity, visual communication, and digital design. Participants create an original flyer around a national or international special day. Shortlisted work is shared on the club’s Facebook page, with judging and public engagement contributing to the selection process.',
    objectives: [
      'Encourage creativity and graphic design skills.',
      'Raise awareness through visual communication.',
      'Recognise talented student designers.',
    ],
    activities: [
      'Online submission of original flyer designs.',
      'Shortlisting based on creativity, originality, relevance, and quality.',
      'Public voting alongside panel evaluation.',
    ],
    source: 'Pixora Description,Objectives.jpg and supplied project flyers',
    sourceNote:
      'Status follows source folder; flyers include past registration deadlines. No active registration is advertised.',
  },
  {
    id: 'echoink',
    slug: 'echoink',
    title: 'EchoInk',
    avenue: 'public-relations',
    status: 'upcoming',
    summary: 'A platform for ideas that deserve to be read.',
    description:
      'An online content writing competition encouraging creativity, critical thinking, and effective communication. Students submit original writing around a selected theme, with shortlisted entries published on the club’s official Facebook page.',
    objectives: [
      'Develop creative writing and communication skills.',
      'Provide a platform for student writers.',
      'Encourage appreciation of creative expression.',
    ],
    activities: [
      'Publish a theme and submission guidelines.',
      'Shortlist original entries for quality and relevance.',
      'Combine judges’ evaluations with public engagement.',
    ],
    source: 'EchoInk Description and objectives.jpg',
  },
  {
    id: 'framex',
    slug: 'framex',
    title: 'FrameX',
    avenue: 'public-relations',
    status: 'upcoming',
    summary: 'Turn a fresh perspective into a compelling story.',
    description:
      'A hands-on cinematic videography workshop for university students interested in filmmaking, content creation, and visual storytelling. Camera techniques, composition, lighting, storytelling, and editing are explored through demonstrations and collaborative short-video production.',
    objectives: [
      'Introduce cinematic videography fundamentals.',
      'Build creativity through visual storytelling.',
      'Develop practical production and teamwork skills.',
    ],
    activities: [
      'Camera, framing, and movement demonstrations.',
      'Lighting, composition, and story development.',
      'Group video production and basic editing.',
      'Screenings with constructive feedback.',
    ],
    source: 'FrameX Description and Objectives.jpg',
  },
  {
    id: 'aura-2',
    slug: 'aura-2-0',
    title: 'Aura 2.0',
    avenue: 'public-relations',
    status: 'upcoming',
    monogram: 'A2',
    summary: 'A stage for the voices of our university.',
    description:
      'Aura 2.0 – The Singing Battle is an intra-university singing competition celebrating undergraduate musical talent. Solo singers and vocal groups are offered a platform for creativity, confidence, and stage presence, with performances evaluated by experienced judges.',
    objectives: [
      'Showcase student singing talent.',
      'Encourage confidence and artistic expression.',
      'Build campus unity through music.',
    ],
    activities: [
      'Solo and group registrations.',
      'Audition, preliminary, and final rounds.',
      'Guest musicians and vocal coaches as judges.',
      'Recognition through trophies and certificates.',
    ],
    dateLabel: 'Proposed: May 2027',
    source: 'Aura 2.0 Description and Objectives.jpg',
  },
];
export const projects = records.map((p) => ({
  ...p,
  avenueName: avenues.find((a) => a.slug === p.avenue)?.name,
}));
