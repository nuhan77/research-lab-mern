export const news = [
  {
    id: "news-1",
    title: "NEXUS Lab Team Wins Best Paper Award at IEEE ICRA 2024",
    slug: "nexus-lab-wins-best-paper-icra-2024",
    category: "Awards",
    date: "2024-06-15",
    author: "NEXUS Lab Communications",
    shortDescription: "Our paper on tactile-guided manipulation using vision-language priors received the Best Student Paper Award at ICRA 2024 in Yokohama, Japan.",
    content: `
      <p>The NEXUS Research Laboratory team, led by Master's student Arafat Hassan under the supervision of Dr. Md. Jalal Uddin, has been awarded the <strong>Best Student Paper Award</strong> at the IEEE International Conference on Robotics and Automation (ICRA 2024) held in Yokohama, Japan.</p>
      
      <p>The awarded paper, titled "<em>Tactile-Guided Manipulation of Unknown Objects using GelSight and Vision-Language Priors</em>", presents a novel framework that combines high-resolution tactile sensing with vision-language model priors to enable robots to manipulate previously unseen objects. The work demonstrates 87% success rate on challenging manipulation tasks including tool use and articulated object manipulation.</p>
      
      <p>"This recognition validates our approach of integrating foundation models with classical robotics for real-world manipulation," said Dr. Md. Jalal Uddin. "Arafat's work represents a significant step toward generalist robotic manipulation capabilities."</p>
      
      <p>The research was conducted as part of the Autonomous Mobile Manipulation project funded by the IEEE Robotics and Automation Society. Co-authors include Md. Kamrul Islam, Rafiq Ahmed, and Dr. Md. Jalal Uddin.</p>
      
      <h3>About ICRA 2024</h3>
      <p>ICRA is the flagship conference of the IEEE Robotics and Automation Society, attracting over 4,000 researchers from around the world. The Best Student Paper Award recognizes exceptional research conducted primarily by students.</p>
    `,
    featured: true,
    image: "/news/icra-award.jpg",
    tags: ["ICRA 2024", "Best Paper Award", "Robotics", "Manipulation", "Vision-Language Models"],
    relatedProjects: ["project-1"],
    relatedPublications: ["pub-4"],
  },
  {
    id: "news-2",
    title: "Dr. Md. Jalal Uddin Receives IEEE PELS Achievement Award 2024",
    slug: "jalal-uddin-ieee-pels-achievement-award",
    category: "Awards",
    date: "2024-05-20",
    author: "NEXUS Lab Communications",
    shortDescription: "Dr. Md. Jalal Uddin has been honored with the IEEE Power Electronics Society Achievement Award for his contributions to power electronics, control systems, and renewable energy.",
    content: `
      <p>Dr. Md. Jalal Uddin, Professor in the Department of Electrical and Electronic Engineering at Islamic University, Kushtia and Director of NEXUS Research Laboratory, has been awarded the <strong>IEEE Power Electronics Society (PELS) Achievement Award 2024</strong>. The award recognizes outstanding contributions to power electronics, control systems, and renewable energy integration.</p>
      
      <p>The award citation highlights Dr. Uddin's "sustained contributions to wide-bandgap power converters, control strategies for renewable microgrids, and the development of deployable embedded and sensing systems for national infrastructure."</p>
      
      <p>"I am deeply honored to receive this recognition from the IEEE community," said Dr. Md. Jalal Uddin. "This award reflects the collective efforts of my M.Sc. and Hons students, collaborators, and colleagues who have supported this journey. I am particularly grateful to Islamic University, Kushtia for providing an environment where applied engineering research can thrive."</p>
      
      <p>Dr. Uddin will receive the award at the IEEE PELS Awards Ceremony in 2024.</p>
    `,
    featured: true,
    image: "/news/ieee-award.jpg",
    tags: ["IEEE PELS", "Achievement Award", "Dr. Md. Jalal Uddin", "Power Electronics"],
    relatedPeople: ["member-1"],
  },
  {
    id: "news-3",
    title: "New Publication: Grid-Forming Inverters for 100% Renewable Microgrids",
    slug: "grid-forming-inverters-renewable-microgrids",
    category: "Publications",
    date: "2024-08-10",
    author: "Dr. Tanvir K. Das",
    shortDescription: "Our latest paper in IEEE Transactions on Power Electronics presents virtual oscillator control for stable microgrid operation with 100% inverter-based resources.",
    content: `
      <p>A new journal article from the Power Electronics research group has been published in <strong>IEEE Transactions on Power Electronics</strong>. The paper, titled "<em>Grid-Forming Control with Virtual Oscillator for Inverter-Dominated Microgrids</em>", proposes a novel grid-forming control strategy that enables stable microgrid operation with 100% inverter-based resources.</p>
      
      <p>The virtual oscillator control (VOC) approach provides inherent synchronization, voltage regulation, and fault ride-through capabilities without requiring phase-locked loops. Experimental validation on a 50 kW hardware-in-the-loop testbed demonstrates seamless transition between grid-connected and islanded modes.</p>
      
      <p>"As power systems transition to high penetrations of renewable energy, grid-forming inverters become essential for maintaining stability," explained Dr. Tanvir K. Das, lead author. "Our VOC-based controller addresses key challenges including black-start capability, multi-inverter synchronization, and fault current contribution."</p>
      
      <p>This work is part of the "Grid-Forming Inverters for Renewable-Rich Microgrids" project funded by the International Centre for Theoretical Physics (ICTP).</p>
    `,
    featured: false,
    image: "/news/grid-forming.jpg",
    tags: ["Power Electronics", "Microgrids", "Grid-Forming", "Renewable Energy", "IEEE TPEL"],
    relatedProjects: ["project-3"],
    relatedPublications: ["pub-3"],
  },
  {
    id: "news-4",
    title: "NEXUS Lab Deploys 200-Node IoT Network for Precision Agriculture",
    slug: "nexus-lab-deploys-iot-network-agriculture",
    category: "Research",
    date: "2024-07-01",
    author: "Nusrat Sultana",
    shortDescription: "Our TinyML-enabled environmental monitoring network has been deployed across 50 hectares of agricultural land in Bangladesh, monitoring crop health and environmental conditions.",
    content: `
      <p>The NEXUS Research Laboratory has successfully completed the first phase deployment of its <strong>TinyML-enabled environmental monitoring network</strong> across 50 hectares of agricultural land in the Gazipur district of Bangladesh. The network consists of 200 solar-powered sensor nodes performing on-device machine learning inference for crop disease detection, soil moisture monitoring, and microclimate analysis.</p>
      
      <p>Each node operates on harvested solar energy with no battery buffer, utilizing an energy-harvesting aware task scheduler that dynamically adapts sensing and computation duty cycles. The system achieves 92% accuracy on crop disease classification while maintaining perpetual operation.</p>
      
      <p>"This deployment represents one of the largest battery-free IoT networks for agriculture in South Asia," said Master's student Nusrat Sultana, who leads the field deployment. "The data collected is already helping local farmers optimize irrigation and detect disease outbreaks early."</p>
      
      <p>The project is funded by the Ministry of Science and Technology, Bangladesh, and is conducted in collaboration with the Bangladesh Agricultural Research Institute (BARI).</p>
    `,
    featured: true,
    image: "/news/iot-deployment.jpg",
    tags: ["IoT", "TinyML", "Agriculture", "Energy Harvesting", "Deployment"],
    relatedProjects: ["project-2"],
    relatedPublications: ["pub-2"],
  },
  {
    id: "news-5",
    title: "Master's Student Arafat Hassan Presents at CoRL 2024 (Oral Presentation)",
    slug: "arafat-hassan-corl-2024-oral",
    category: "Conferences",
    date: "2024-11-05",
    author: "NEXUS Lab Communications",
    shortDescription: "Master's student Arafat Hassan gave an oral presentation on foundation models for robotic skill acquisition at the Conference on Robot Learning (CoRL) 2024 in Munich, Germany.",
    content: `
      <p>Master's student <strong>Arafat Hassan</strong> delivered an oral presentation at the <strong>Conference on Robot Learning (CoRL) 2024</strong> in Munich, Germany. His paper, "<em>Octo: An Open-Source Generalist Robot Policy for Multi-Task Manipulation</em>", was selected for oral presentation among 1,200+ submissions (acceptance rate: ~1.5% for orals).</p>
      
      <p>The work introduces Octo, an open-source generalist robot policy trained on the Open X-Embodiment dataset spanning 22 robot embodiments and 1M+ trajectories. Octo demonstrates zero-shot generalization to new tasks, objects, and environments, and can be fine-tuned for specific downstream applications with minimal data.</p>
      
      <p>"Presenting at CoRL as a student is a tremendous honor," said Arafat. "The feedback from the robot learning community was incredibly valuable, and we're excited to continue pushing the boundaries of foundation models for robotics."</p>
      
      <p>The Octo model checkpoints, training code, and evaluation benchmarks have been released open-source to accelerate foundation model research in robotics.</p>
    `,
    featured: false,
    image: "/news/corl-presentation.jpg",
    tags: ["CoRL 2024", "Oral Presentation", "Foundation Models", "Robot Learning", "Open Source"],
    relatedPeople: ["member-3"],
    relatedPublications: ["pub-9"],
  },
  {
    id: "news-6",
    title: "NEXUS Lab Hosts International Workshop on Embedded AI for Sustainable Systems",
    slug: "nexus-lab-hosts-embedded-ai-workshop",
    category: "Events",
    date: "2024-09-15",
    author: "NEXUS Lab Communications",
    shortDescription: "The laboratory organized a 3-day international workshop bringing together 80+ researchers from 12 countries to discuss embedded AI, TinyML, and sustainable computing.",
    content: `
      <p>NEXUS Research Laboratory hosted the <strong>International Workshop on Embedded AI for Sustainable Systems (EASys 2024)</strong> from September 12–14, 2024, at Islamic University, Kushtia. The workshop brought together over 80 researchers, industry practitioners, and students from 12 countries.</p>
      
      <p>The workshop featured keynote addresses from Prof. Luca Benini (ETH Zurich / University of Bologna), Dr. Vijay Janapa Reddi (Harvard University), and Prof. Kaushik Roy (Purdue University). Technical sessions covered TinyML, neuromorphic computing, energy-harvesting systems, and AI accelerator architectures.</p>
      
      <p>"The goal was to create a platform for the embedded AI community in South Asia to connect with global leaders," said Dr. Md. Jalal Uddin, workshop chair. "The discussions on sustainable AI—making AI accessible, energy-efficient, and deployable in resource-constrained environments—are critical for our region."</p>
      
      <p>The workshop included a student design competition on "TinyML for Agriculture" with 15 participating teams from universities across Bangladesh, India, and Nepal.</p>
      
      <p>Proceedings will be published in IEEE Xplore. The next edition (EASys 2025) is planned for September 2025.</p>
    `,
    featured: false,
    image: "/news/easys-workshop.jpg",
    tags: ["Workshop", "Embedded AI", "TinyML", "Sustainable Computing", "International"],
    relatedResearchAreas: ["embedded-iot", "ai-ml"],
  },
  {
    id: "news-7",
    title: "New GaN-Based Fast Charger Prototype Achieves 98.5% Efficiency",
    slug: "gan-fast-charger-98.5-efficiency",
    category: "Research",
    date: "2024-10-20",
    author: "Rafiq Ahmed",
    shortDescription: "Our 350 kW EV fast charger prototype using GaN transistors at 1.5 MHz switching frequency demonstrates record efficiency and power density.",
    content: `
      <p>The Power Electronics research group at NEXUS Lab has achieved a significant milestone in electric vehicle fast charging technology. Their latest prototype—a <strong>350 kW GaN-based LLC resonant converter operating at 1.5 MHz</strong>—has demonstrated <strong>98.5% peak efficiency</strong> and <strong>120 W/in³ power density</strong> at the 50 kW module level.</p>
      
      <p>The converter employs integrated magnetics with PCB windings, active EMI cancellation techniques, and advanced thermal management to meet CISPR 25 Class 5 EMI limits. The design is compliant with ISO 26262 functional safety requirements for automotive applications.</p>
      
      <p>"Operating at MHz-range frequencies with GaN devices unlocks unprecedented power density for EV charging," said Hons student Rafiq Ahmed, who leads the converter design. "Our integrated magnetics approach and active EMI cancellation were key to achieving both high efficiency and regulatory compliance."</p>
      
      <p>This work is part of an industry collaborative research agreement with a leading EV charger manufacturer. A patent has been filed on the integrated magnetics structure.</p>
    `,
    featured: true,
    image: "/news/gan-charger.jpg",
    tags: ["Power Electronics", "GaN", "EV Charging", "Fast Charging", "High Frequency"],
    relatedProjects: ["project-6"],
    relatedPublications: ["pub-5"],
  },
  {
    id: "news-8",
    title: "Master's Student Md. Rezaul Karim Wins IUT Vice-Chancellor's Gold Medal",
    slug: "rezaul-karim-iut-gold-medal",
    category: "Student Achievements",
    date: "2024-02-15",
    author: "NEXUS Lab Communications",
    shortDescription: "Incoming Master's student Md. Rezaul Karim graduated top of his class from Islamic University of Technology, receiving the Vice-Chancellor's Gold Medal.",
    content: `
      <p>Md. Rezaul Karim, who joined NEXUS Lab as a Master's student in January 2024, has been awarded the <strong>Vice-Chancellor's Gold Medal</strong> from Islamic University of Technology (IUT) for graduating at the top of his class in the Department of Electrical and Electronic Engineering (Batch 2024).</p>
      
      <p>During his undergraduate studies, Rezaul completed an internship at Dhaka Electric Supply Company (DESCO) where he worked on distribution automation and smart metering projects. His undergraduate thesis on "IoT-Based Distribution Transformer Monitoring" received the Best Thesis Award.</p>
      
      <p>"Rezaul's academic excellence and practical experience make him a valuable addition to our power systems and AI research group," said Dr. Tanvir K. Das, his co-supervisor. "We're excited to see his contributions to the digital twin project for smart grid optimization."</p>
      
      <p>Rezaul is currently working on physics-informed graph neural networks for real-time power system digital twins under the co-supervision of Dr. Md. Jalal Uddin and Dr. Tanvir K. Das.</p>
    `,
    featured: false,
    image: "/news/rezaul-award.jpg",
    tags: ["Student Achievement", "Gold Medal", "IUT", "Master's Student", "Power Systems"],
    relatedPeople: ["member-8"],
  },
];

export type NewsItem = typeof news[0];

export const newsCategories = [
  "All",
  "Research",
  "Publications",
  "Awards",
  "Conferences",
  "Events",
  "Student Achievements",
  "Collaborations",
] as const;