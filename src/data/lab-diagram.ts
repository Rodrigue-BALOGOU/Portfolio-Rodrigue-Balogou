// ─── Lab Diagram Data ──────────────────────────────────────────────────────────
// Nodes and edges for React Flow diagram of the home lab infrastructure.

export type LabNodeType = "firewall" | "wan" | "workstation" | "server" | "vuln" | "attacker" | "monitor" | "ids";

export interface LabNode {
  id: string;
  type: LabNodeType;
  label: string;
  zone: "wan" | "lan" | "servers" | "dmz" | "admin" | "core";
  position: { x: number; y: number };
  icon: string;
  description?: string;
}

export interface LabEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
  style?: "solid" | "dashed";
}

/* ── Zone Colors ──────────────────────────────────────────────────────────────── */

export const zoneColors: Record<LabNode["zone"], { bg: string; border: string; text: string; label: string }> = {
  wan:     { bg: "#1c1017", border: "#ef4444", text: "#fca5a5", label: "WAN / Internet" },
  lan:     { bg: "#0f1729", border: "#3b82f6", text: "#93c5fd", label: "LAN Users" },
  servers: { bg: "#1a1033", border: "#8b5cf6", text: "#c4b5fd", label: "Servers" },
  dmz:     { bg: "#1a1508", border: "#f97316", text: "#fdba74", label: "DMZ" },
  admin:   { bg: "#0a1a1f", border: "#22d3ee", text: "#a5f3fc", label: "Admin" },
  core:    { bg: "#1a1a2e", border: "#8b5cf6", text: "#e2e8f0", label: "Core" },
};

/* ── Nodes ────────────────────────────────────────────────────────────────────── */

export const labNodes: LabNode[] = [
  // Core
  {
    id: "pfsense",
    type: "firewall",
    label: "pfSense Firewall",
    zone: "core",
    position: { x: 400, y: 300 },
    icon: "🔥",
    description: "Central firewall — routing, NAT, DHCP, firewall rules between all zones",
  },

  // WAN
  {
    id: "wan",
    type: "wan",
    label: "WAN / Internet",
    zone: "wan",
    position: { x: 400, y: 50 },
    icon: "🌐",
    description: "External network — NAT gateway to the internet",
  },

  // LAN Users
  {
    id: "win10-1",
    type: "workstation",
    label: "Windows 10 PC 1",
    zone: "lan",
    position: { x: 80, y: 250 },
    icon: "🖥️",
    description: "Domain-joined workstation — GPO applied, WSUS client",
  },
  {
    id: "win10-2",
    type: "workstation",
    label: "Windows 10 PC 2",
    zone: "lan",
    position: { x: 80, y: 370 },
    icon: "🖥️",
    description: "Domain-joined workstation — GPO applied, WSUS client",
  },

  // Server Zone
  {
    id: "dc",
    type: "server",
    label: "DC — Windows Server 2022",
    zone: "servers",
    position: { x: 700, y: 180 },
    icon: "🏢",
    description: "Domain Controller — AD DS, DNS, DHCP, Group Policy management",
  },
  {
    id: "file-server",
    type: "server",
    label: "File Server",
    zone: "servers",
    position: { x: 700, y: 280 },
    icon: "📁",
    description: "SMB file shares — NTFS permissions, ACLs, audit policies",
  },
  {
    id: "wsus",
    type: "server",
    label: "WSUS Server",
    zone: "servers",
    position: { x: 700, y: 380 },
    icon: "🔄",
    description: "Windows Server Update Services — centralized patching",
  },
  {
    id: "wef-collector",
    type: "server",
    label: "WEF Collector",
    zone: "servers",
    position: { x: 700, y: 480 },
    icon: "📋",
    description: "Windows Event Forwarding — centralized log aggregation",
  },

  // DMZ
  {
    id: "vulnhub",
    type: "vuln",
    label: "VulnHub Machine",
    zone: "dmz",
    position: { x: 180, y: 530 },
    icon: "🎯",
    description: "Intentionally vulnerable machine for penetration testing practice",
  },

  // Admin Zone
  {
    id: "kali",
    type: "attacker",
    label: "Kali Linux",
    zone: "admin",
    position: { x: 550, y: 560 },
    icon: "🐉",
    description: "Offensive security workstation — Nmap, Metasploit, Nikto, Gobuster",
  },
  {
    id: "zabbix",
    type: "monitor",
    label: "Zabbix Server",
    zone: "admin",
    position: { x: 700, y: 600 },
    icon: "📊",
    description: "Infrastructure monitoring — SNMP, agents, dashboards, alerting",
  },

  // IDS/IPS (attached to pfSense)
  {
    id: "suricata",
    type: "ids",
    label: "Suricata IDS/IPS",
    zone: "core",
    position: { x: 250, y: 400 },
    icon: "🛡️",
    description: "Intrusion Detection & Prevention — inline on pfSense, ET Open rules",
  },
];

/* ── Edges ────────────────────────────────────────────────────────────────────── */

export const labEdges: LabEdge[] = [
  // WAN ↔ pfSense
  { id: "wan-pfsense", source: "wan", target: "pfsense", label: "NAT Gateway", animated: true },

  // pfSense ↔ LAN
  { id: "pfsense-win10-1", source: "pfsense", target: "win10-1", label: "LAN" },
  { id: "pfsense-win10-2", source: "pfsense", target: "win10-2", label: "LAN" },

  // pfSense ↔ Servers
  { id: "pfsense-dc", source: "pfsense", target: "dc", label: "Server VLAN" },
  { id: "pfsense-fileserver", source: "pfsense", target: "file-server" },
  { id: "pfsense-wsus", source: "pfsense", target: "wsus" },
  { id: "pfsense-wef", source: "pfsense", target: "wef-collector" },

  // pfSense ↔ DMZ
  { id: "pfsense-vulnhub", source: "pfsense", target: "vulnhub", label: "DMZ", style: "dashed" },

  // pfSense ↔ Admin
  { id: "pfsense-kali", source: "pfsense", target: "kali", label: "Admin" },
  { id: "pfsense-zabbix", source: "pfsense", target: "zabbix" },

  // Suricata attached to pfSense
  { id: "pfsense-suricata", source: "pfsense", target: "suricata", label: "Inline IDS/IPS", animated: true, style: "dashed" },

  // Monitoring connections (Zabbix monitors everything)
  { id: "zabbix-dc", source: "zabbix", target: "dc", label: "SNMP/Agent", style: "dashed" },
  { id: "zabbix-pfsense", source: "zabbix", target: "pfsense", style: "dashed" },

  // WEF log collection
  { id: "win10-1-wef", source: "win10-1", target: "wef-collector", label: "Event Logs", style: "dashed" },
  { id: "win10-2-wef", source: "win10-2", target: "wef-collector", style: "dashed" },
  { id: "dc-wef", source: "dc", target: "wef-collector", style: "dashed" },

  // Domain membership
  { id: "win10-1-dc", source: "win10-1", target: "dc", label: "Domain" },
  { id: "win10-2-dc", source: "win10-2", target: "dc", label: "Domain" },

  // Attack path
  { id: "kali-vulnhub", source: "kali", target: "vulnhub", label: "Pentest", animated: true, style: "dashed" },
];
