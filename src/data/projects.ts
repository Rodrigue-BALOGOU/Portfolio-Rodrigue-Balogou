// ─── Project Data ──────────────────────────────────────────────────────────────
// All portfolio projects: featured (main), secondary (gallery), and dev projects.

/* ── Types ────────────────────────────────────────────────────────────────────── */

import type { Project, SecondaryProject, DevProject } from "@/types/project";
export type { Project, SecondaryProject, DevProject };

/* ── Featured Projects ────────────────────────────────────────────────────────── */

export const projects: Project[] = [
  {
    slug: "active-directory",
    number: "01",
    category: "Identity & Access",
    status: "Completed",
    title: {
      en: "Active Directory & Security Hardening",
      fr: "Active Directory & Durcissement de Sécurité",
    },
    description: {
      en: "Windows Server 2022 DC: OU hierarchy, security GPOs, SMB shares with strict NTFS ACLs, and PowerShell provisioning.",
      fr: "Contrôleur de domaine Windows Server 2022 : arborescence OU, GPO de durcissement, partages SMB/NTFS et scripts PowerShell.",
    },
    image: "/images/active-directory.jpg",
    tags: ["Windows Server 2022", "Active Directory", "GPO", "NTFS", "PowerShell"],
    githubUrl: "https://github.com/Rodrigue-BALOGOU/Active-directory-window-server-2022",
    youtubeUrl: "https://www.youtube.com/@CyberRodrigue",
    featured: true,
  },
  {
    slug: "pfsense-architecture",
    number: "02",
    category: "Network Security",
    status: "Completed",
    title: {
      en: "Segmented Network Architecture with pfSense",
      fr: "Architecture Réseau Segmentée avec pfSense",
    },
    description: {
      en: "5-zone pfSense firewall (WAN, LAN, Servers, DMZ, Admin) with default-deny inter-VLAN filtering, NAT/PAT, and DNSSEC.",
      fr: "Pare-feu pfSense à 5 zones isolées (WAN, LAN, Serveurs, DMZ, Admin) avec filtrage Deny-All, NAT/PAT et DNSSEC.",
    },
    image: "/images/pfsense.png",
    tags: ["pfSense", "VLAN", "Firewall", "DMZ", "NAT/DHCP"],
    githubUrl: "https://github.com/Rodrigue-BALOGOU/entreprise-network-security-lab",
    youtubeUrl: "https://www.youtube.com/@CyberRodrigue",
    featured: true,
  },
  {
    slug: "ad-segmented",
    number: "03",
    category: "Enterprise Infrastructure",
    status: "Completed",
    title: {
      en: "Full Active Directory in Segmented Environment",
      fr: "Active Directory Complet en Environnement Segmenté",
    },
    description: {
      en: "AD integrated into the pfSense segmented lab: WSUS patching, WEF log forwarding, AppLocker whitelisting, and Zabbix.",
      fr: "AD intégré au réseau segmenté pfSense : mises à jour WSUS, centralisation de logs WEF, AppLocker et supervision Zabbix.",
    },
    image: "/images/ad-complet.png",
    tags: ["Windows Server", "WSUS", "WEF", "AppLocker", "Zabbix"],
    githubUrl:
      "https://github.com/Rodrigue-BALOGOU/entreprise-network-security-lab/blob/main/configuration/active-directory.md",
    youtubeUrl: "https://www.youtube.com/@CyberRodrigue",
    featured: true,
  },
];

/* ── Secondary Projects ───────────────────────────────────────────────────────── */

export const secondaryProjects: SecondaryProject[] = [
  {
    id: "wef",
    icon: "📋",
    title: {
      en: "Windows Event Forwarding (WEF)",
      fr: "Windows Event Forwarding (WEF)",
    },
    description: {
      en: "Centralized security event collection (4624, 4625, 4688) via WEF subscriptions.",
      fr: "Collecte centralisée des journaux de sécurité Windows (4624, 4625, 4688) via WEF.",
    },
    tags: ["WEF", "Event Logs", "Windows Server"],
    status: "Completed",
    githubUrl: "https://github.com/Rodrigue-BALOGOU/entreprise-network-security-lab",
    youtubeUrl: "https://www.youtube.com/@CyberRodrigue",
    images: [
      { src: "/images/wef-flux.png", title: "Event Flow", desc: "WEF event forwarding flow architecture" },
      { src: "/images/wef-collector.jpg", title: "Collector", desc: "WEF collector subscription configuration" },
      { src: "/images/logeventview.png", title: "Event Viewer", desc: "Forwarded events in Event Viewer" },
    ],
  },
  {
    id: "wsus",
    icon: "🔄",
    title: {
      en: "WSUS — Centralized Updates",
      fr: "WSUS — Gestion des Mises à Jour",
    },
    description: {
      en: "Automated patch approval rules, pilot/prod groups, and compliance tracking.",
      fr: "Approbation automatisée des correctifs, groupes pilotes et suivi de conformité.",
    },
    tags: ["WSUS", "Patching", "GPO"],
    status: "Completed",
    githubUrl: "https://github.com/Rodrigue-BALOGOU/entreprise-network-security-lab",
    images: [
      { src: "/images/wsus-console.png", title: "WSUS Console", desc: "WSUS administration console overview" },
      { src: "/images/wsus-approuved.png", title: "Approved Updates", desc: "Update approval management" },
      { src: "/images/wsus-statistics.png", title: "Statistics", desc: "Update compliance statistics" },
    ],
  },
  {
    id: "file-server",
    icon: "📁",
    title: {
      en: "File Server SMB & ACLs",
      fr: "Serveur de Fichiers SMB & ACL",
    },
    description: {
      en: "Compartmentalized SMB shares using AGDLP, NTFS permissions, ABE, and file auditing.",
      fr: "Partages SMB cloisonnés (AGDLP), permissions NTFS, masquage ABE et audit d'accès.",
    },
    tags: ["SMB", "NTFS", "ACL", "Audit"],
    status: "Completed",
    githubUrl: "https://github.com/Rodrigue-BALOGOU/Active-directory-window-server-2022",
    images: [
      { src: "/images/acl.png", title: "ACL Config", desc: "NTFS access control list configuration" },
      { src: "/images/smb-audit.png", title: "SMB Audit", desc: "File access auditing policies" },
      { src: "/images/smb-acl.png", title: "Share Permissions", desc: "SMB share permission structure" },
    ],
  },
  {
    id: "zabbix",
    icon: "📊",
    title: {
      en: "Zabbix — Monitoring",
      fr: "Zabbix — Supervision",
    },
    description: {
      en: "Real-time host discovery, SNMP/agent probes, alert triggers, and dashboards.",
      fr: "Supervision temps réel : sondes SNMP/agents, alertes sur seuils et tableaux de bord.",
    },
    tags: ["Zabbix", "SNMP", "Alerting"],
    status: "Completed",
    githubUrl: "https://github.com/Rodrigue-BALOGOU/entreprise-network-security-lab",
    youtubeUrl: "https://www.youtube.com/@CyberRodrigue",
    images: [
      { src: "/images/dashboard-zabbix.png", title: "Dashboard", desc: "Zabbix main monitoring dashboard" },
      { src: "/images/zabbix-alerting.png", title: "Alerting", desc: "Alert and notification configuration" },
      { src: "/images/zabbix-hosts.png", title: "Hosts", desc: "Monitored hosts inventory" },
    ],
  },
  {
    id: "suricata",
    icon: "🛡️",
    title: {
      en: "Suricata IDS/IPS",
      fr: "Suricata IDS/IPS",
    },
    description: {
      en: "Inline intrusion detection & blocking on pfSense with ET Open rulesets.",
      fr: "Détection et blocage d'intrusions sur pfSense avec règles ET Open.",
    },
    tags: ["Suricata", "IDS/IPS", "pfSense"],
    status: "Completed",
    githubUrl: "https://github.com/Rodrigue-BALOGOU/entreprise-network-security-lab",
    youtubeUrl: "https://www.youtube.com/@CyberRodrigue",
    images: [
      { src: "/images/ids-alerte.png", title: "IDS Alerts", desc: "Intrusion detection system alerts" },
      { src: "/images/ips-alerte.png", title: "IPS Alerts", desc: "Intrusion prevention system alerts" },
      { src: "/images/dashboard-suricata.png", title: "Dashboard", desc: "Suricata monitoring dashboard" },
    ],
  },
  {
    id: "attack-defense",
    icon: "⚔️",
    title: {
      en: "Attack & Defense Lab",
      fr: "Lab Attaque & Défense",
    },
    description: {
      en: "Nmap & Metasploit drills from Kali Linux to validate Blue Team detection.",
      fr: "Scans Nmap et tests Kali Linux pour valider la détection Blue Team.",
    },
    tags: ["Kali Linux", "Nmap", "Blue Team"],
    status: "Completed",
    githubUrl: "https://github.com/Rodrigue-BALOGOU/entreprise-network-security-lab",
    youtubeUrl: "https://www.youtube.com/@CyberRodrigue",
    images: [
      { src: "/images/scan-nmap.png", title: "Nmap Scan", desc: "Network reconnaissance scanning" },
      { src: "/images/blueteam.png", title: "Blue Team", desc: "Defensive detection and response" },
      { src: "/images/TESTKALI.png", title: "Kali Attack", desc: "Exploitation from Kali Linux" },
    ],
  },
];

/* ── Dev Projects ─────────────────────────────────────────────────────────────── */

export const devProjects: DevProject[] = [
  {
    icon: "🎉",
    title: "PLANIFY",
    badge: { text: { en: "Live", fr: "En ligne" }, type: "live" },
    description: {
      en: "Event management & ticketing platform: event creation, attendee management, and responsive public pages (PHP, MySQL).",
      fr: "Plateforme de billetterie et gestion d'événements : création d'événements, gestion des participants et interface responsive (PHP, MySQL).",
    },
    links: [
      { label: { en: "Live App", fr: "Application" }, url: "https://planifyevent.infinityfreeapp.com" },
      { label: { en: "GitHub", fr: "GitHub" }, url: "https://github.com/Rodrigue-BALOGOU" },
    ],
  },
  {
    icon: "📝",
    title: "Internship Report Management",
    badge: { text: { en: "Demo", fr: "Démo" }, type: "demo" },
    description: {
      en: "Cross-platform report management system: web admin dashboard and native Android app for student evaluation (PHP, REST API, Java).",
      fr: "Système de suivi et notation de rapports de stage : tableau de bord web et application Android native (PHP, API REST, Java).",
    },
    links: [
      { label: { en: "Demo Video", fr: "Vidéo Démo" }, url: "https://vm.tiktok.com/ZMHEbRp6QKHTj-sHoIc/" },
    ],
  },
];
