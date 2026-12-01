// ─── Skills Data ───────────────────────────────────────────────────────────────
// Skill categories with i18n titles, concise use-case descriptions, and proof context.

export type SkillContext = "field" | "lab" | "learning";

export interface SkillItem {
  label: string;
  context: SkillContext;
  proof: { en: string; fr: string };
}

export interface SkillCategory {
  id: string;
  icon: string;
  status: "active" | "learning";
  title: { en: string; fr: string };
  description: { en: string; fr: string };
  items: SkillItem[];
}

export const skills: SkillCategory[] = [
  {
    id: "systems-versioning",
    icon: "terminal",
    status: "active",
    title: {
      en: "Systems & Automation",
      fr: "Systèmes & Automatisation",
    },
    description: {
      en: "Server administration, workstation maintenance, and reproducible configuration tracking.",
      fr: "Administration serveurs, maintenance de parc et suivi versionné des configurations.",
    },
    items: [
      {
        label: "Windows Server 2022",
        context: "lab",
        proof: { en: "DC, SMB, WSUS", fr: "DC, SMB, WSUS" },
      },
      {
        label: "Linux (Ubuntu / Debian)",
        context: "lab",
        proof: { en: "Zabbix, CLI, Services", fr: "Zabbix, CLI, Services" },
      },
      {
        label: "Git / GitHub",
        context: "lab",
        proof: { en: "Documented Repos", fr: "Dépôts documentés" },
      },
    ],
  },
  {
    id: "network-virtualization",
    icon: "network",
    status: "active",
    title: {
      en: "Networks & Firewalls",
      fr: "Réseaux & Pare-feu",
    },
    description: {
      en: "Segmented corporate networks, switch security, and traffic isolation across VLANs.",
      fr: "Segmentation réseau, sécurisation de switchs et cloisonnement des flux inter-VLANs.",
    },
    items: [
      {
        label: "Cisco Catalyst 2960",
        context: "field",
        proof: { en: "CHUD-B/A Hospital", fr: "Stage CHUD-B/A" },
      },
      {
        label: "MikroTik RouterOS",
        context: "field",
        proof: { en: "CIFIE Prod", fr: "Stage CIFIE" },
      },
      {
        label: "pfSense Firewall",
        context: "lab",
        proof: { en: "5 Zones, NAT, DNSSEC", fr: "5 Zones, NAT, DNSSEC" },
      },
    ],
  },
  {
    id: "identity-access",
    icon: "identity",
    status: "active",
    title: {
      en: "Identity & Hardening",
      fr: "Identité & Durcissement",
    },
    description: {
      en: "Least-privilege access control, endpoint restrictions, and centralized patch hygiene.",
      fr: "Contrôle d'accès moindre privilège, durcissement des postes et gestion des correctifs.",
    },
    items: [
      {
        label: "Active Directory (AD DS)",
        context: "lab",
        proof: { en: "OU, AGDLP, NTFS", fr: "OU, AGDLP, NTFS" },
      },
      {
        label: "Security GPOs",
        context: "lab",
        proof: { en: "USB Block, Lockout", fr: "Blocage USB, Verrouillage" },
      },
      {
        label: "AppLocker & WSUS",
        context: "lab",
        proof: { en: "Whitelisting & Patchs", fr: "Whitelisting & Patchs" },
      },
    ],
  },
  {
    id: "monitoring-detection",
    icon: "monitoring",
    status: "active",
    title: {
      en: "Monitoring & Detection",
      fr: "Supervision & Détection",
    },
    description: {
      en: "Making outages, abnormal traffic, and security events visible in real time.",
      fr: "Rendre visibles les pannes, le trafic anormal et les événements de sécurité en temps réel.",
    },
    items: [
      {
        label: "Zabbix",
        context: "lab",
        proof: { en: "SNMP, Agents, Alerts", fr: "SNMP, Agents, Alertes" },
      },
      {
        label: "Suricata IDS/IPS",
        context: "lab",
        proof: { en: "ET Open on pfSense", fr: "ET Open sur pfSense" },
      },
      {
        label: "WEF Event Logs",
        context: "lab",
        proof: { en: "IDs 4624, 4625, 4688", fr: "IDs 4624, 4625, 4688" },
      },
    ],
  },
  {
    id: "offensive-security",
    icon: "offensive",
    status: "active",
    title: {
      en: "Validation & Scripting",
      fr: "Tests de Validation & Scripts",
    },
    description: {
      en: "Testing defenses with controlled scans and automating repetitive admin tasks.",
      fr: "Éprouver les défenses par des tests contrôlés et automatiser les tâches d'administration.",
    },
    items: [
      {
        label: "Nmap / Kali Linux",
        context: "lab",
        proof: { en: "Blue Team Drills", fr: "Tests Blue Team" },
      },
      {
        label: "PowerShell & Bash",
        context: "lab",
        proof: { en: "AD Provisioning", fr: "Provisionnement AD" },
      },
      {
        label: "VMware / VirtualBox",
        context: "lab",
        proof: { en: "Multi-VM Topologies", fr: "Topologies multi-VM" },
      },
    ],
  },
  {
    id: "cloud-soc",
    icon: "cloud",
    status: "learning",
    title: {
      en: "Continuous Learning (SOC)",
      fr: "Montée en Compétences (SOC)",
    },
    description: {
      en: "Currently expanding into bare-metal virtualization and modern SIEM/XDR workflows.",
      fr: "Apprentissage actif de la virtualisation bare-metal et des workflows SIEM/XDR modernes.",
    },
    items: [
      {
        label: "Proxmox VE",
        context: "learning",
        proof: { en: "Type-1 Hypervisor", fr: "Hyperviseur Type 1" },
      },
      {
        label: "Wazuh XDR / SIEM",
        context: "learning",
        proof: { en: "Log Correlation", fr: "Corrélation de logs" },
      },
      {
        label: "Microsoft Sentinel",
        context: "learning",
        proof: { en: "Cloud SIEM", fr: "SIEM Cloud" },
      },
    ],
  },
  {
    id: "programming-languages",
      icon: "terminal",
      status: "active",
      title: {
        en: "Programming Languages",
        fr: "Langages de Programmation",
      },
      description: {
        en: "Scripting and development languages used in automation and security tooling.",
        fr: "Langages de script et de développement utilisés pour l'automatisation et la sécurité.",
      },
      items: [
        {
          label: "Python",
          context: "field",
          proof: { en: "Automation, Scripts, APIs", fr: "Automatisation, Scripts, APIs" },
        },
        {
          label: "PowerShell",
          context: "lab",
          proof: { en: "AD Provisioning, Sysadmin", fr: "Provisionnement AD, Sysadmin" },
        },
        {
          label: "Bash",
          context: "lab",
          proof: { en: "Linux tooling, CLI utilities", fr: "Outils Linux, utilitaires CLI" },
        },
      ],
    },
];
