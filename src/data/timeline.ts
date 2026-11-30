// ─── Timeline & Certifications Data ────────────────────────────────────────────
// Career, education, and lab milestones (reverse chronological) + separated certifications.

export type TimelineEventType = "education" | "work" | "lab";

export interface TimelineEvent {
  id: string;
  date: { en: string; fr: string };
  type: TimelineEventType;
  inProgress?: boolean;
  icon: string;
  title: { en: string; fr: string };
  description: { en: string; fr: string };
}

export interface CertificationGroup {
  id: string;
  issuer: string;
  icon: string;
  items: { en: string; fr: string }[];
}

export const timeline: TimelineEvent[] = [
  {
    id: "multisite-defense-lab",
    date: { en: "Since Nov. 2026", fr: "Depuis Nov. 2026" },
    type: "lab",
    inProgress: true,
    icon: "🛡️",
    title: {
      en: "Multisite Defense Lab",
      fr: "Multisite Defense Lab",
    },
    description: {
      en: "2 remote sites interconnected via 2 firewalls, 3 Domain Controllers (2 primary DCs at HQ + 1 RODC at the branch site), Wazuh SIEM/XDR, GLPI ITSM, and Zabbix monitoring.",
      fr: "Architecture multi-sites (2 sites distants, 2 pare-feu), 3 contrôleurs de domaine (2 DC sur site principal + 1 RODC sur site distant), SIEM Wazuh, GLPI et supervision Zabbix.",
    },
  },
  {
    id: "mikrotik-lab",
    date: { en: "Since Oct. 2026", fr: "Depuis Oct. 2026" },
    type: "lab",
    icon: "📡",
    title: {
      en: "MikroTik RouterOS Lab",
      fr: "Lab MikroTik RouterOS",
    },
    description: {
      en: "Practical routing under RouterOS: firewall filters, VLAN trunking, bandwidth control, and secure tunnels.",
      fr: "Pratique du routage sous RouterOS : filtrage pare-feu, gestion de VLANs, bande passante et tunnels sécurisés.",
    },
  },
  {
    id: "internship-chud",
    date: { en: "Jul. — Sep. 2026", fr: "Juil. — Sept. 2026" },
    type: "work",
    icon: "🏥",
    title: {
      en: "Infrastructure & Network Intern — CHUD-B/A Hospital",
      fr: "Stagiaire Infrastructure & Réseau — CHUD-B/A",
    },
    description: {
      en: "Maintained hospital network continuity: Cisco 2960 switch configuration (VLANs, port security), IP/DHCP diagnostics, and frontline support.",
      fr: "Maintien du réseau hospitalier : configuration de switches Cisco 2960 (VLANs, sécurité de port), dépannage IP/DHCP et support terrain.",
    },
  },
  {
    id: "homelab",
    date: { en: "2025 — Sep. 2026", fr: "2025 — Sept. 2026" },
    type: "lab",
    icon: "🖥️",
    title: {
      en: "Enterprise Home Lab Deployment",
      fr: "Home Lab d'Entreprise",
    },
    description: {
      en: "Segmented 5-zone pfSense firewall, hardened Active Directory (GPO, AGDLP), WSUS, centralized WEF logs, Suricata IDS/IPS, and Zabbix.",
      fr: "Pare-feu pfSense 5 zones, Active Directory durci (GPO, AGDLP), WSUS, collecte de logs WEF, Suricata IDS/IPS et supervision Zabbix.",
    },
  },
  {
    id: "internship-cifie",
    date: { en: "Jun. — Aug. 2025", fr: "Juin — Août 2025" },
    type: "work",
    icon: "💼",
    title: {
      en: "IT Support & Developer Intern — CIFIE",
      fr: "Stagiaire Support IT & Développement — CIFIE",
    },
    description: {
      en: "MikroTik router configuration, hardware/OS maintenance, and delivery of two internal web apps (PLANIFY & report tracker).",
      fr: "Configuration de routeurs MikroTik, maintenance parc/OS et livraison de deux applications internes (PLANIFY et gestion de rapports).",
    },
  },
  {
    id: "licence-ssr",
    date: { en: "2024 — Present", fr: "2024 — Présent" },
    type: "education",
    icon: "🎓",
    title: {
      en: "Bachelor's in Systems & Network Security — Les Cours Sonou",
      fr: "Licence Sécurité des Systèmes et Réseaux — Les Cours Sonou",
    },
    description: {
      en: "University curriculum focused on systems administration, network defense, directory services, and security auditing.",
      fr: "Formation universitaire axée sur l'administration système, la défense réseau, les annuaires et l'audit de sécurité.",
    },
  },
];

export const certifications: CertificationGroup[] = [
  {
    id: "cisco",
    issuer: "Cisco Networking Academy",
    icon: "🌐",
    items: [
      { en: "Networking Basics", fr: "Networking Basics" },
      { en: "Introduction to Cybersecurity", fr: "Introduction to Cybersecurity" },
      { en: "English for IT", fr: "English for IT" },
    ],
  },
  {
    id: "openclassrooms",
    issuer: "OpenClassrooms",
    icon: "🔐",
    items: [
      {
        en: "Centralize & Secure Your Active Directory",
        fr: "Centralisez et sécurisez votre annuaire Active Directory",
      },
    ],
  },
  {
    id: "sololearn",
    issuer: "Sololearn",
    icon: "💻",
    items: [
      { en: "SQL Intermediate", fr: "SQL Intermédiaire" },
      { en: "C Programming", fr: "Langage C" },
    ],
  },
  {
    id: "ctf",
    issuer: "Root-Me & PicoCTF",
    icon: "🚩",
    items: [
      {
        en: "Defensive & Network Challenges",
        fr: "Challenges Réseau, Vulnérabilités & Logs",
      },
    ],
  },
];
