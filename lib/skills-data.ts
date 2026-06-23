export interface Skill {
  name: string;
  category: string;
  level: number;
  description: string;
  icon?: string;
}

export const skillCategories = [
  "Network Infrastructure",
  "Server Management", 
  "Monitoring & Security",
  "Broadcasting Tech",
  "Development"
] as const;

export type SkillCategory = typeof skillCategories[number];

export const skills: Skill[] = [
  {
    name: "Cisco Networking",
    category: "Network Infrastructure",
    level: 90,
    description: "Enterprise routing, switching, and network design"
  },
  {
    name: "VPN & Firewall",
    category: "Network Infrastructure",
    level: 85,
    description: "Secure remote access and perimeter security"
  },
  {
    name: "Network Routing",
    category: "Network Infrastructure",
    level: 88,
    description: "BGP, OSPF, and advanced routing protocols"
  },
  {
    name: "Linux Server",
    category: "Server Management",
    level: 92,
    description: "CentOS, Ubuntu, RHEL administration"
  },
  {
    name: "Windows Server",
    category: "Server Management",
    level: 85,
    description: "Active Directory, IIS, and Windows services"
  },
  {
    name: "VMware",
    category: "Server Management",
    level: 80,
    description: "Virtualization and resource management"
  },
  {
    name: "Docker",
    category: "Server Management",
    level: 78,
    description: "Container orchestration and deployment"
  },
  {
    name: "Zabbix",
    category: "Monitoring & Security",
    level: 85,
    description: "Infrastructure monitoring and alerting"
  },
  {
    name: "Nagios",
    category: "Monitoring & Security",
    level: 80,
    description: "Network and system monitoring"
  },
  {
    name: "IDS/IPS",
    category: "Monitoring & Security",
    level: 75,
    description: "Intrusion detection and prevention systems"
  },
  {
    name: "Firewall Management",
    category: "Monitoring & Security",
    level: 88,
    description: "Security policy and access control"
  },
  {
    name: "Streaming Infrastructure",
    category: "Broadcasting Tech",
    level: 82,
    description: "Live streaming and CDN management"
  },
  {
    name: "Media Servers",
    category: "Broadcasting Tech",
    level: 80,
    description: "Video processing and distribution"
  },
  {
    name: "Web Development",
    category: "Development",
    level: 75,
    description: "Modern web technologies and frameworks"
  },
  {
    name: "Python Scripting",
    category: "Development",
    level: 80,
    description: "Automation and system administration"
  },
  {
    name: "Bash Scripting",
    category: "Development",
    level: 85,
    description: "Shell scripting and automation"
  }
];

export function getSkillsByCategory(category: SkillCategory): Skill[] {
  return skills.filter(skill => skill.category === category);
}

export function getAllCategories(): SkillCategory[] {
  return [...skillCategories];
}
