export type CompetencyDomain = 'networking' | 'systems' | 'leadership';
export type ExperienceDomain = 'networking' | 'systems' | 'leadership';

export interface KpiHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
  accent: 'blue' | 'teal' | 'amber' | 'slate';
}

export interface OperationalPillar {
  id: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  accent: 'blue' | 'teal' | 'amber' | 'slate';
  technologies: string[];
  deliverables: string[];
  impactNote: string;
}

export interface TopologyNode {
  id: string;
  label: string;
  role: string;
  stack: string;
  description: string;
  coverage: string;
}

export interface CompetencyCardItem {
  id: string;
  domain: CompetencyDomain;
  domainLabel: string;
  title: string;
  summary: string;
  accent: 'blue' | 'teal' | 'amber' | 'slate';
  capabilities: string[];
}

export interface CredentialItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  category: 'certification' | 'teaching';
  shortSummary: string;
  coveredScope: string[];
  practicalApplication: string;
}

export interface EducationItem {
  id: string;
  period: string;
  status: string;
  degree: string;
  institution: string;
  focus: string;
}

export interface ExperienceDeliverable {
  id: string;
  domain: ExperienceDomain;
  text: string;
}

export interface ExperienceRole {
  id: string;
  period: string;
  employmentType: string;
  location: string;
  roleTitle: string;
  organization: string;
  summary: string;
  accent: 'blue' | 'teal' | 'amber' | 'slate';
  deliverables: ExperienceDeliverable[];
}

export const PROFILE = {
  fullName: 'Md Maruf Hossain Ananta',
  shortName: 'Maruf Hossain Ananta',
  roleTitle: 'Sr. Executive — Network & Infrastructure',
  organization: 'Betopia Group',
  secondaryRole: 'Network Teacher · Bdcalling Academy',
  location: 'Dhaka, Bangladesh',
  phoneRaw: '01633517033',
  phoneDisplay: '+880 1633-517033',
  phoneHref: 'tel:+8801633517033',
  email: 'marufananta13@gmail.com',
  portraitPath: '/assets/aistudio/Gemini_Generated_Image_6utwu36utwu36utw_2f19384c.jpg',
  cvPdfPath: '/assets/aistudio/Maruf_Hossain_Ananta_CV_7a20d956.pdf',
  cvFileName: 'Maruf_Hossain_Ananta_CV.pdf',
  heroKicker: ['Sr. Executive — Network & Infrastructure', 'Betopia Group', 'Dhaka'],
  heroHeadlinePrefix: 'Engineering Resilient',
  heroHeadlineAccent: 'Enterprise Networks.',
  heroSummary:
    'IT and Network professional managing core corporate network infrastructure, Active Directory systems, and multi-branch routing at Betopia Group—having independently led 8+ real-site office network deployments while mentoring future engineers in CCNA and MTCNA.',
  fullSummary:
    'IT and Network professional with hands-on experience managing core enterprise network infrastructure, Active Directory systems, and IT operations. Skilled in configuring and maintaining MikroTik, Cisco, and Omada network devices, deploying enterprise-level CCTV and WiFi solutions across corporate offices, and leading office network design and implementation for multiple real-site projects. Experienced in IT inventory control and team management, with a strong record of sound decision-making under pressure.',
} as const;

export const KPI_HIGHLIGHTS: KpiHighlight[] = [
  {
    id: 'role',
    label: 'Current Role',
    value: 'Sr. Executive — IT',
    detail: 'Betopia Group · Jul 2023 – Present',
    accent: 'blue',
  },
  {
    id: 'projects',
    label: 'Project Leadership',
    value: '8+ Real-Site Builds',
    detail: 'Office Network Design & Implementation',
    accent: 'teal',
  },
  {
    id: 'credentials',
    label: 'Certifications',
    value: '6 Verified',
    detail: 'MTCNA · Omada · NSE 1–3 · Windows AD',
    accent: 'amber',
  },
  {
    id: 'education',
    label: 'Education',
    value: 'BSc in CSE',
    detail: 'Uttara University · Final Year · Telecom Diploma',
    accent: 'slate',
  },
];

export const OPERATIONAL_PILLARS: OperationalPillar[] = [
  {
    id: 'multi-branch-routing',
    index: '01',
    category: 'Core Routing & Interconnect',
    title: 'Unified Multi-Branch Network & Traffic Control',
    summary:
      'Connecting separate Betopia Group branch locations into one centralized infrastructure using MikroTik, Cisco, PBR, NAT, and dual-path failover.',
    accent: 'blue',
    technologies: [
      'MikroTik RouterOS',
      'Cisco Switching & Routing',
      'Policy-Based Routing (PBR)',
      'Automated Failover',
      'NAT & Traffic Optimization',
    ],
    deliverables: [
      'Architected and implemented a centralized network uniting Betopia Group branch offices into a cohesive enterprise backbone.',
      'Engineered automated Failover Configuration, Policy-Based Routing (PBR), and NAT policies for continuous uptime and predictable traffic flow.',
      'Administer core MikroTik, Cisco, and Omada devices to maintain stable, secure daily network operations.',
    ],
    impactNote:
      'Eliminated isolated branch silos and improved ISP link continuity across multi-location business operations.',
  },
  {
    id: 'office-site-builds',
    index: '02',
    category: 'Project Leadership',
    title: '8+ Real-Site Office Network & WiFi Rollouts',
    summary:
      'Independently leading end-to-end physical and logical office network builds, structured switching, and corporate Omada WiFi coverage.',
    accent: 'teal',
    technologies: [
      'Network Design & Implementation',
      'TP-Link Omada SDN',
      'Enterprise WiFi Planning',
      'Core & Access Switching',
      'Structured Site Turnup',
    ],
    deliverables: [
      'Independently delivered 8+ real-site office building network projects from topology blueprint to live handover as Project Lead.',
      'Planned and deployed high-density corporate WiFi solutions engineered for seamless floor-to-floor roaming.',
      'Standardized switch hierarchies, access point placement, and documentation across newly commissioned offices.',
    ],
    impactNote:
      'Repeatable site-launch playbook enabling rapid corporate office expansion with dependable Day-1 connectivity.',
  },
  {
    id: 'systems-virtualization',
    index: '03',
    category: 'Systems & Infrastructure',
    title: 'Active Directory, Virtualization & Storage',
    summary:
      'Operating Windows Active Directory, Proxmox and VMware virtualization hosts, RAID storage arrays, and WHM server environments.',
    accent: 'amber',
    technologies: [
      'Windows Active Directory (AD)',
      'Proxmox VE',
      'VMware Virtualization',
      'RAID Storage Arrays',
      'WHM Server Administration',
    ],
    deliverables: [
      'Maintain organization-wide Windows Active Directory (AD) services for centralized authentication and resource governance.',
      'Administer virtualized infrastructure across Proxmox and VMware hosts backed by fault-tolerant RAID storage.',
      'Manage WHM web hosting environments alongside core internal application servers.',
    ],
    impactNote:
      'Balanced compute resilience and centralized identity governance supporting growing corporate headcount.',
  },
  {
    id: 'surveillance-operations',
    index: '04',
    category: 'Surveillance & IT Management',
    title: 'Enterprise CCTV, VMS, Inventory & Team Ops',
    summary:
      'Deploying corporate IP surveillance and VMS platforms while overseeing IT asset inventory control and daily team supervision.',
    accent: 'slate',
    technologies: [
      'Enterprise CCTV Systems',
      'Video Management System (VMS)',
      'IT Inventory Management',
      'Team Management & Supervision',
      'Incident Decision-Making',
    ],
    deliverables: [
      'Configured and deployed enterprise-grade CCTV surveillance and VMS monitoring systems across corporate offices.',
      'Oversee end-to-end IT inventory management covering hardware procurement tracking, asset allocation, and lifecycle control.',
      'Provide regular IT team supervision and composed decision-making during high-pressure operational incidents.',
    ],
    impactNote:
      'Strong operational visibility across physical security, hardware assets, and technical team execution.',
  },
];

export const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'core-edge',
    label: 'Core Edge & Failover',
    role: 'MikroTik · Cisco · PBR · NAT',
    stack: 'Dual-ISP Failover · Policy-Based Routing · NAT',
    description:
      'Redundant upstream gateway layer handling automated ISP failover, policy-based traffic steering, and clean NAT translation for corporate workloads.',
    coverage: 'HQ Core & WAN Edge',
  },
  {
    id: 'branch-interconnect',
    label: 'Unified Branch Fabric',
    role: 'Centralized Multi-Site Network',
    stack: 'Inter-Branch Routing · 8+ Office Sites',
    description:
      'Centralized backbone linking Betopia Group branch offices into one unified network domain—extending shared directory, security, and management visibility across locations.',
    coverage: 'Multi-Location Branch Interconnect',
  },
  {
    id: 'server-cluster',
    label: 'Server, AD & Hypervisors',
    role: 'AD · Proxmox · VMware · RAID · WHM',
    stack: 'Windows Active Directory · Virtualization · RAID',
    description:
      'Internal infrastructure cluster powering centralized Active Directory identity, Proxmox/VMware virtual machines, RAID data redundancy, and WHM services.',
    coverage: 'Core Systems & Directory',
  },
  {
    id: 'access-cctv',
    label: 'Omada WiFi & CCTV / VMS',
    role: 'Corporate Wireless & Surveillance',
    stack: 'Omada SDN · Enterprise WiFi · CCTV & VMS',
    description:
      'Floor-wide corporate WiFi managed via Omada alongside segmented enterprise CCTV cameras and centralized VMS monitoring across office buildings.',
    coverage: 'Corporate Offices & Physical Security',
  },
];

export const COMPETENCIES: CompetencyCardItem[] = [
  {
    id: 'routing-switching',
    domain: 'networking',
    domainLabel: 'Networking',
    title: 'Routing, Switching & Traffic Engineering',
    summary:
      'Designing deterministic traffic paths, multi-WAN resilience, and clean Layer 2/Layer 3 corporate backbones.',
    accent: 'blue',
    capabilities: [
      'MikroTik & Cisco Device Administration',
      'Routing & Switching Architecture',
      'Failover Configuration · PBR · NAT',
    ],
  },
  {
    id: 'network-design-wifi',
    domain: 'networking',
    domainLabel: 'Networking',
    title: 'Site Network Design & Corporate WiFi',
    summary:
      'End-to-end network design and wireless deployment led across 8+ real-site corporate office buildings.',
    accent: 'teal',
    capabilities: [
      'TP-Link Omada Enterprise Wireless',
      'Multi-Branch Centralized Interconnect',
      'Office Network Design & Implementation',
    ],
  },
  {
    id: 'cctv-vms',
    domain: 'networking',
    domainLabel: 'Networking',
    title: 'Enterprise CCTV & VMS Surveillance',
    summary:
      'Planning and implementing scalable IP camera networks and centralized video management across offices.',
    accent: 'slate',
    capabilities: [
      'Enterprise-Level CCTV Systems',
      'Video Management Systems (VMS)',
      'Dedicated Surveillance Network Segmentation',
    ],
  },
  {
    id: 'directory-hosting',
    domain: 'systems',
    domainLabel: 'Systems & Infrastructure',
    title: 'Active Directory & Server Operations',
    summary:
      'Managing centralized identity directories, corporate domain policies, and web hosting administration.',
    accent: 'amber',
    capabilities: [
      'Windows Active Directory (AD)',
      'WHM Server Administration',
      'Enterprise IT Infrastructure Maintenance',
    ],
  },
  {
    id: 'virtualization-storage',
    domain: 'systems',
    domainLabel: 'Systems & Infrastructure',
    title: 'Virtualization & Storage Resilience',
    summary:
      'Running hypervisor workloads and fault-tolerant storage arrays for high-availability office services.',
    accent: 'blue',
    capabilities: [
      'Proxmox Virtual Environment',
      'VMware Virtualization Administration',
      'RAID Storage Configuration & Recovery',
    ],
  },
  {
    id: 'leadership-ops',
    domain: 'leadership',
    domainLabel: 'Leadership & Operations',
    title: 'Team, Project & Inventory Leadership',
    summary:
      'Leading technical teams, controlling hardware lifecycles, and making calm operational calls under pressure.',
    accent: 'teal',
    capabilities: [
      'Project Leadership (8+ Real-Site Deliveries)',
      'Team Management & Daily Supervision',
      'IT Inventory Management & Pressure Decisions',
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'mtcna',
    code: 'MTCNA',
    title: 'MikroTik Certified Network Associate',
    issuer: 'MikroTik',
    category: 'certification',
    shortSummary:
      'RouterOS core configuration, routing, bridging, NAT, firewall rules, queues, and failover engineering.',
    coveredScope: [
      'MikroTik RouterOS administration, Winbox/CLI workflows, and initial router hardening',
      'Static routing, Policy-Based Routing (PBR), NAT masquerade/dst-nat, and multi-ISP failover',
      'DHCP, bridging, VLAN segmentation, firewall filter chains, and bandwidth management',
    ],
    practicalApplication:
      'Applied daily across Betopia Group core routing and branch interconnects—and taught directly to students at Bdcalling Academy.',
  },
  {
    id: 'omada',
    code: 'Omada',
    title: 'Omada Network Certification',
    issuer: 'TP-Link Omada',
    category: 'certification',
    shortSummary:
      'Centralized SDN wireless and switching management, multi-site corporate WiFi planning, and controller operations.',
    coveredScope: [
      'Omada Software-Defined Networking (SDN) controller architecture and multi-site provisioning',
      'Enterprise WiFi coverage planning, SSID/VLAN mapping, and high-density corporate access point tuning',
      'Managed PoE switching, centralized firmware lifecycle, and wireless troubleshooting',
    ],
    practicalApplication:
      'Deployed across corporate office sites and multi-floor workspaces to deliver uniform, centrally monitored wireless connectivity.',
  },
  {
    id: 'fortinet-nse-1-3',
    code: 'NSE 1 · NSE 2 · NSE 3',
    title: 'Fortinet Network Security Associate (NSE 1–3)',
    issuer: 'Fortinet Training Institute',
    category: 'certification',
    shortSummary:
      'Information security awareness (NSE 1), evolution of cybersecurity threats (NSE 2), and Fortinet security product architecture (NSE 3).',
    coveredScope: [
      'NSE 1 (Information Security Awareness): Core cybersecurity principles, threat vectors, and organizational risk hygiene',
      'NSE 2 (Evolution of Cybersecurity): Security technologies, perimeter protection models, and layered network defense',
      'NSE 3 (Fortinet Product Awareness): Fortinet Security Fabric capabilities, firewall solutions, and enterprise threat mitigation',
    ],
    practicalApplication:
      'Strengthens perimeter security awareness, network segmentation planning, and defensive infrastructure practices across Betopia Group offices.',
  },
  {
    id: 'windows-ad-admin',
    code: 'Windows AD Admin',
    title: 'Windows Active Directory Administration',
    issuer: 'Windows Server & Identity Administration',
    category: 'certification',
    shortSummary:
      'Active Directory Domain Services (AD DS), Group Policy (GPO), OU design, DNS/DHCP integration, and enterprise access governance.',
    coveredScope: [
      'Active Directory Domain Services (AD DS) forest/domain administration, Organizational Units (OUs), and directory hygiene',
      'Group Policy Objects (GPO) design for workstation security baselines, software policies, and user access control',
      'Domain authentication, DNS/DHCP directory integration, account lifecycle management, and privilege governance',
    ],
    practicalApplication:
      'Directly powers centralized Windows Active Directory operations and corporate endpoint governance across multi-branch Betopia Group teams.',
  },
  {
    id: 'teach-ccna',
    code: 'CCNA Track',
    title: 'Cisco Networking Instruction',
    issuer: 'Bdcalling Academy · Part-Time Instructor',
    category: 'teaching',
    shortSummary:
      'Teaching Cisco networking fundamentals through advanced routing, switching, and hands-on lab topologies.',
    coveredScope: [
      'IP addressing, subnetting, VLANs, trunking, and inter-VLAN routing foundations',
      'Static and dynamic routing protocols, switching best practices, and troubleshooting drills',
      'Custom-prepared course materials and guided hands-on lab exercises for Cisco topologies',
    ],
    practicalApplication:
      'Bridging real corporate network operations into practical, career-ready classroom labs.',
  },
  {
    id: 'teach-mtcna',
    code: 'MTCNA Track',
    title: 'MikroTik Practical Lab Instruction',
    issuer: 'Bdcalling Academy · Part-Time Instructor',
    category: 'teaching',
    shortSummary:
      'Hands-on RouterOS configuration labs covering NAT, failover, firewall rules, and ISP/office routing.',
    coveredScope: [
      'RouterOS deployment workflows from clean reset to production-ready office gateway',
      'Real-world NAT, failover, and policy routing exercises modeled after live office builds',
      'Structured troubleshooting scenarios preparing learners for certification and field roles',
    ],
    practicalApplication:
      'Translating live multi-branch MikroTik deployment experience into clear technical mentorship.',
  },
  {
    id: 'teach-office',
    code: 'Office Systems',
    title: 'Office System & IT Operations Course',
    issuer: 'Bdcalling Academy · Part-Time Instructor',
    category: 'teaching',
    shortSummary:
      'Foundational workplace IT systems, office network readiness, and applied troubleshooting skills.',
    coveredScope: [
      'Core office system administration, workstation readiness, and day-to-day IT workflows',
      'Practical network connectivity diagnostics for corporate workplace environments',
      'Structured lab exercises building disciplined troubleshooting habits',
    ],
    practicalApplication:
      'Equipping incoming IT professionals with practical workplace systems fluency.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bsc-cse',
    period: 'Running — Final Year',
    status: 'Undergraduate Degree',
    degree: 'Bachelor of Science (BSc), Computer Science & Engineering',
    institution: 'Uttara University',
    focus: 'Advancing computer science, systems engineering, and network architecture.',
  },
  {
    id: 'diploma-telecom',
    period: 'Passing Year 2023',
    status: 'Engineering Diploma',
    degree: 'Diploma in Engineering, Telecommunication Technology',
    institution: 'Tangail Polytechnic Institute',
    focus: 'Core foundation in telecommunications, transmission systems, and structured networking.',
  },
  {
    id: 'ssc-science',
    period: 'Passing Year 2018',
    status: 'Secondary School',
    degree: 'SSC (Science)',
    institution: 'JK and HK High School and College',
    focus: 'Science stream foundation in mathematics and physics.',
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'betopia-sr-exec',
    period: 'Jul 2023 – Present',
    employmentType: 'Full-Time · Core Infrastructure & Project Lead',
    location: 'Dhaka, Bangladesh',
    roleTitle: 'Sr. Executive, IT Department',
    organization: 'Betopia Group',
    summary:
      'Leading core enterprise network operations, multi-branch centralized connectivity, Active Directory administration, 8+ office network builds, CCTV/WiFi deployments, IT inventory, and technical team supervision.',
    accent: 'blue',
    deliverables: [
      {
        id: 'bet-1',
        domain: 'systems',
        text: "Manage and maintain the organization's core network infrastructure, including routing, switching, and Active Directory (AD) systems.",
      },
      {
        id: 'bet-2',
        domain: 'networking',
        text: 'Configure and administer MikroTik, Cisco, and Omada devices to ensure stable and secure network operations.',
      },
      {
        id: 'bet-3',
        domain: 'networking',
        text: 'Implement Failover configuration, Policy-Based Routing (PBR), NAT, and routing solutions to ensure network reliability and optimized traffic flow.',
      },
      {
        id: 'bet-4',
        domain: 'leadership',
        text: 'Lead network design and implementation for office buildings, having independently delivered 8+ real-site projects as project lead.',
      },
      {
        id: 'bet-5',
        domain: 'networking',
        text: "Implemented a centralized network connecting Betopia Group's separate branch offices/locations into a unified infrastructure.",
      },
      {
        id: 'bet-6',
        domain: 'networking',
        text: 'Plan and implement WiFi solutions across corporate office sites.',
      },
      {
        id: 'bet-7',
        domain: 'systems',
        text: 'Configure and implement enterprise-level CCTV surveillance systems for corporate offices.',
      },
      {
        id: 'bet-8',
        domain: 'leadership',
        text: 'Oversee IT inventory management and provide regular team management and supervision.',
      },
    ],
  },
  {
    id: 'bdcalling-teacher',
    period: 'Part-Time',
    employmentType: 'Technical Instruction · Networking Academy',
    location: 'Dhaka, Bangladesh',
    roleTitle: 'Network Teacher',
    organization: 'Bdcalling Academy',
    summary:
      'Mentoring aspiring network engineers across CCNA, MTCNA, and Office System curricula through structured lectures and practical Cisco/MikroTik lab exercises.',
    accent: 'teal',
    deliverables: [
      {
        id: 'bdc-1',
        domain: 'leadership',
        text: 'Teach CCNA, MTCNA, and Office System courses to students, covering networking fundamentals to advanced configuration.',
      },
      {
        id: 'bdc-2',
        domain: 'networking',
        text: 'Prepare course materials and hands-on lab exercises for Cisco and MikroTik networking concepts.',
      },
    ],
  },
  {
    id: 'creative-it-intern',
    period: 'Internship',
    employmentType: 'IT Operations & Systems Support',
    location: 'Dhaka, Bangladesh',
    roleTitle: 'Intern, IT Department',
    organization: 'Creative IT Institute',
    summary:
      'Built hands-on operational discipline supporting enterprise IT operations, network troubleshooting, and daily infrastructure maintenance alongside senior engineers.',
    accent: 'amber',
    deliverables: [
      {
        id: 'cit-1',
        domain: 'systems',
        text: 'Assisted the IT department with day-to-day network and systems support tasks.',
      },
      {
        id: 'cit-2',
        domain: 'networking',
        text: 'Gained hands-on exposure to enterprise IT operations, networking fundamentals, and troubleshooting.',
      },
      {
        id: 'cit-3',
        domain: 'systems',
        text: 'Supported senior team members in maintaining IT infrastructure and resolving technical issues.',
      },
    ],
  },
];
