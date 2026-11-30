'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GalleryModal from '@/components/ui/GalleryModal';
import { projects } from '@/data/projects';
import type { ProjectImage } from '@/types/project';

interface DetailedProjectSpecs {
  overview: { en: string; fr: string };
  architecture: {
    title: { en: string; fr: string };
    nodes: { label: string; role: { en: string; fr: string }; ip?: string }[];
  };
  implementations: {
    category: { en: string; fr: string };
    items: { en: string; fr: string }[];
  }[];
  verifications: { en: string; fr: string }[];
  screenshots: ProjectImage[];
}

const detailedSpecs: Record<string, DetailedProjectSpecs> = {
  'active-directory': {
    overview: {
      en: 'Deployment of a centralized Windows Server 2022 Active Directory domain controller: OU structuring, security baseline enforcement via Group Policy Objects (GPOs), and a compartmentalized SMB file server with strict NTFS ACLs.',
      fr: 'Déploiement d’un contrôleur de domaine Windows Server 2022 : structuration d’OU, application de règles de durcissement via GPO, et mise en place d’un serveur de fichiers SMB avec permissions NTFS strictes.',
    },
    architecture: {
      title: { en: 'Core Domain Infrastructure', fr: 'Infrastructure Fondamentale du Domaine' },
      nodes: [
        { label: 'SRV-DC01', role: { en: 'Domain Controller (AD DS, DNS, Kerberos)', fr: 'Contrôleur de Domaine (AD DS, DNS, Kerberos)' }, ip: '192.168.10.10/24' },
        { label: 'SRV-FILE01', role: { en: 'File Server & NTFS Storage Shares', fr: 'Serveur de Fichiers & Partages NTFS' }, ip: '192.168.10.20/24' },
        { label: 'CLIENT-WIN10', role: { en: 'Domain-Joined Workstation (GPO Target)', fr: 'Poste Client Intégré au Domaine' }, ip: '192.168.10.50/24' },
      ],
    },
    implementations: [
      {
        category: { en: 'Active Directory & Identity', fr: 'Active Directory & Gestion des Identités' },
        items: [
          { en: 'Structured Organizational Units (OU): Direction, Finance, IT, Operations with delegated administration.', fr: 'Arborescence d’Unités Organisationnelles (OU) : Direction, Finance, IT, Opérations.' },
          { en: 'Automated user and security group provisioning via PowerShell scripts.', fr: 'Création automatisée d’utilisateurs et groupes de sécurité via scripts PowerShell.' },
          { en: 'Password policies: minimum 12 chars, complexity, lockout after 5 failed attempts.', fr: 'Politique de mot de passe : 12 caractères min, complexité, verrouillage après 5 échecs.' },
        ],
      },
      {
        category: { en: 'Group Policy Hardening (GPO)', fr: 'Durcissement par Stratégies de Groupe (GPO)' },
        items: [
          { en: 'Disabled USB mass storage on standard workstation OUs.', fr: 'Désactivation des périphériques de stockage USB sur les postes standard.' },
          { en: 'Disabled administrative command prompts and PowerShell for unprivileged users.', fr: 'Blocage de l’invite de commandes et de PowerShell pour les utilisateurs non-privilégiés.' },
          { en: 'Enforced Windows Defender real-time protection and auto-definition updates.', fr: 'Activation forcée de Windows Defender et mises à jour automatiques.' },
          { en: 'Centralized logon banners and screen lock after 10 minutes of inactivity.', fr: 'Bannière d’avertissement légal et verrouillage d’écran après 10 min d’inactivité.' },
        ],
      },
      {
        category: { en: 'File Server & NTFS Permissions', fr: 'Serveur de Fichiers & Permissions NTFS' },
        items: [
          { en: 'AGDLP design pattern: Accounts → Global Groups → Domain Local Groups → Permissions.', fr: 'Modèle de permissions AGDLP : Comptes → Groupes Globaux → Groupes Locaux → Permissions.' },
          { en: 'Access-Based Enumeration (ABE) enabled to hide unauthorized directories.', fr: 'Énumération basée sur l’accès (ABE) pour masquer les dossiers sans droits.' },
          { en: 'Auditing enabled on sensitive shares for read/write/delete forensics.', fr: 'Audit activé sur les répertoires sensibles pour traçabilité médico-légale.' },
        ],
      },
    ],
    verifications: [
      { en: 'Verified GPO replication using gpresult /r and Event Viewer logs on client workstations.', fr: 'Vérification de la bonne application des GPOs via gpresult /r et journaux d’événements.' },
      { en: 'Simulated brute-force login attempts to confirm account lockout threshold triggers.', fr: 'Simulation de force brute pour valider le déclenchement du verrouillage de compte.' },
      { en: 'Validated NTFS restriction by attempting unauthorized file tampering from non-admin accounts.', fr: 'Validation des restrictions NTFS en tentant des accès non autorisés depuis un compte standard.' },
    ],
    screenshots: [
      { src: '/images/adstructure.png', title: 'AD Structure', desc: 'Organizational Units and Group design' },
      { src: '/images/group-policy.png', title: 'Group Policy Objects', desc: 'Applied GPO security baselines' },
      { src: '/images/console-gpo.png', title: 'GPO Console', desc: 'Group Policy Management Editor' },
      { src: '/images/acl.png', title: 'NTFS Permissions', desc: 'Granular Access Control Lists' },
      { src: '/images/smb-audit.png', title: 'SMB File Audit', desc: 'Successful and failed file access logging' },
    ],
  },
  'pfsense-architecture': {
    overview: {
      en: 'Implementation of an enterprise perimeter firewall using pfSense: 5 isolated network interfaces (WAN, LAN, Servers, DMZ, Admin) with default-deny rules, stateful inspection, and NAT/PAT.',
      fr: 'Mise en place d’un pare-feu de périmètre avec pfSense : 5 interfaces réseau isolées (WAN, LAN, Serveurs, DMZ, Admin) avec règles de blocage par défaut, inspection d’état et NAT/PAT.',
    },
    architecture: {
      title: { en: '5-Interface Perimeter Segmentation', fr: 'Segmentation 5 Interfaces Périmétriques' },
      nodes: [
        { label: 'WAN', role: { en: 'Internet Gateway & Upstream Connection', fr: 'Passerelle Internet & Connexion Amont' }, ip: 'DHCP Uplink' },
        { label: 'LAN', role: { en: 'Internal Corporate Workstations (VLAN 10)', fr: 'Postes de Travail Internes (VLAN 10)' }, ip: '10.0.10.0/24' },
        { label: 'SERVERS', role: { en: 'Infrastructure & Directory Services (VLAN 20)', fr: 'Serveurs d’Infrastructure & Annuaire (VLAN 20)' }, ip: '10.0.20.0/24' },
        { label: 'DMZ', role: { en: 'Exposed Services & VulnHub Target Lab (VLAN 30)', fr: 'Services Exposés & Cibles VulnHub (VLAN 30)' }, ip: '10.0.30.0/24' },
        { label: 'ADMIN', role: { en: 'Privileged Management & Kali Linux (VLAN 99)', fr: 'Administration Privilégiée & Kali Linux (VLAN 99)' }, ip: '10.0.99.0/24' },
      ],
    },
    implementations: [
      {
        category: { en: 'Firewall Policy & NAT', fr: 'Règles de Pare-feu & NAT' },
        items: [
          { en: 'Default Deny-All rule on all inbound and inter-interface matrices.', fr: 'Règle Deny-All par défaut sur toutes les matrices inter-interfaces.' },
          { en: 'LAN can access SVR only on specific ports (Kerberos 88, DNS 53, SMB 445, LDAP 389).', fr: 'Le LAN accède aux serveurs uniquement sur les ports stricts (88, 53, 445, 389).' },
          { en: 'DMZ is completely isolated from LAN and SERVERS; strictly one-way egress.', fr: 'La DMZ est totalement isolée du LAN et des serveurs ; aucun accès sortant.' },
          { en: 'Outbound NAT/PAT configured for safe internet access with egress filtering.', fr: 'NAT sortant avec filtrage des ports non autorisés.' },
        ],
      },
      {
        category: { en: 'Services & High Availability', fr: 'Services & Haute Disponibilité' },
        items: [
          { en: 'pfSense DHCP server configured per zone with reserved MAC leases.', fr: 'Serveur DHCP configuré par zone avec réservations statiques.' },
          { en: 'DNS Resolver (Unbound) with DNSSEC validation and local override zones.', fr: 'Résolveur DNS (Unbound) avec validation DNSSEC et redirection locale.' },
          { en: 'Encrypted management web GUI restricted exclusively to the ADMIN VLAN.', fr: 'Interface web d’administration restreinte exclusivement au VLAN ADMIN.' },
        ],
      },
    ],
    verifications: [
      { en: 'Nmap port scans from DMZ confirming inability to discover LAN or SERVERS hosts.', fr: 'Scans Nmap depuis la DMZ confirmant l’impossibilité de joindre les serveurs internes.' },
      { en: 'Penetration testing from Kali in ADMIN zone targeting VulnHub in DMZ.', fr: 'Tests d’intrusion contrôlés depuis Kali Linux ciblant la DMZ.' },
      { en: 'Firewall system logs inspected in real-time to verify blocked spoofing and probes.', fr: 'Inspection des logs pfSense pour valider le blocage des paquets non sollicités.' },
    ],
    screenshots: [
      { src: '/images/pfsense-topologie.png', title: 'Topology Plan', desc: '5-Interface network addressing scheme' },
      { src: '/images/pfsense-rules-admin.png', title: 'Admin Rules', desc: 'Privileged administration firewall matrix' },
      { src: '/images/pfsense-rules-user.png', title: 'LAN Rules', desc: 'Internal user outbound and service rules' },
      { src: '/images/pfsense-rules-server.png', title: 'Server Rules', desc: 'Infrastructure VLAN access policies' },
      { src: '/images/pfsense-rules-dmz.png', title: 'DMZ Rules', desc: 'Isolated DMZ and honey target policies' },
    ],
  },
  'ad-segmented': {
    overview: {
      en: 'Full integration of Active Directory inside the segmented pfSense multi-tier topology: WSUS centralized updates, Windows Event Forwarding (WEF) log aggregation, AppLocker whitelisting, and Zabbix telemetry.',
      fr: 'Intégration complète d’Active Directory dans l’architecture réseau pfSense segmentée : WSUS pour les mises à jour centralisées, collecte de logs WEF, whitelisting AppLocker et supervision Zabbix.',
    },
    architecture: {
      title: { en: 'Integrated Directory & SOC Telemetry', fr: 'Annuaire Intégré & Télémétrie SOC' },
      nodes: [
        { label: 'pfSense IDS/IPS', role: { en: 'Perimeter Inspection with Suricata Inline Engine', fr: 'Inspection Périmétrique avec Suricata Inline' }, ip: '10.0.1.1' },
        { label: 'SRV-DC01', role: { en: 'Active Directory DS + DNS + Group Policy Server', fr: 'Contrôleur de Domaine AD DS + DNS + GPO' }, ip: '10.0.20.10' },
        { label: 'SRV-WSUS', role: { en: 'Windows Server Update Services Patch Depot', fr: 'Dépôt de Mises à Jour Windows WSUS' }, ip: '10.0.20.15' },
        { label: 'SRV-WEF', role: { en: 'Windows Event Forwarding Log Aggregator', fr: 'Collecteur Centralisé de Journaux WEF' }, ip: '10.0.20.25' },
        { label: 'SRV-ZABBIX', role: { en: 'Zabbix Real-time Infrastructure Monitoring', fr: 'Serveur de Supervision Temps Réel Zabbix' }, ip: '10.0.99.10' },
      ],
    },
    implementations: [
      {
        category: { en: 'Telemetry & Event Collection (WEF)', fr: 'Télémétrie & Collecte de Logs (WEF)' },
        items: [
          { en: 'Source-Initiated subscription pushing critical security event IDs (4624, 4625, 4688, 4720).', fr: 'Abonnements initiés par la source pour les événements clés (4624, 4625, 4688, 4720).' },
          { en: 'Command line process execution logging (Event ID 4688) enabled via GPO.', fr: 'Audit d’exécution de processus en ligne de commande activé par GPO.' },
          { en: 'Encrypted Kerberos event transmission between clients and the WEF collector.', fr: 'Chiffrement Kerberos des flux d’événements entre clients et collecteur.' },
        ],
      },
      {
        category: { en: 'Patch Compliance (WSUS)', fr: 'Gestion des Mises à Jour (WSUS)' },
        items: [
          { en: 'GPO targeting assigning workstations to pilot and production patch rings.', fr: 'Ciblage GPO pour anneaux de déploiement (pilote vs production).' },
          { en: 'Automated approval rules for critical and security hotfixes.', fr: 'Règles d’approbation automatique pour les correctifs critiques.' },
          { en: 'Bandwidth optimization eliminating direct internet download from endpoints.', fr: 'Optimisation de bande passante éliminant les téléchargements individuels.' },
        ],
      },
      {
        category: { en: 'Endpoint Whitelisting (AppLocker)', fr: 'Contrôle d’Applications (AppLocker)' },
        items: [
          { en: 'Default-deny rule on executable files outside C:\\Program Files and C:\\Windows.', fr: 'Blocage par défaut des exécutables hors des répertoires système protégés.' },
          { en: 'Script rules blocking unauthorized PowerShell and VBScript execution.', fr: 'Blocage des scripts PowerShell et VBS non signés.' },
          { en: 'Initial audit mode transitioned to strict enforcement after validation.', fr: 'Mode audit préalable avant bascule en blocage strict.' },
        ],
      },
      {
        category: { en: 'Network IDS/IPS & Monitoring (Suricata + Zabbix)', fr: 'IDS/IPS & Supervision (Suricata + Zabbix)' },
        items: [
          { en: 'Suricata ET Open rules inspecting inter-VLAN and DMZ traffic.', fr: 'Règles ET Open inspectant les flux inter-VLAN et DMZ.' },
          { en: 'Zabbix Agent monitoring CPU, memory, event logs and service status on all servers.', fr: 'Agent Zabbix surveillant les métriques et services sur tous les serveurs.' },
        ],
      },
    ],
    verifications: [
      { en: 'Generated failed login attempts and verified immediate alert in WEF collector.', fr: 'Génération d’échecs de connexion et vérification de la remontée immédiate dans le collecteur WEF.' },
      { en: 'Tested unauthorized malware payload execution blocked instantly by AppLocker.', fr: 'Test de lancement d’un exécutable non autorisé bloqué net par AppLocker.' },
      { en: 'Simulated network port scan from DMZ flagged by Suricata with alert in dashboard.', fr: 'Scan réseau depuis la DMZ détecté par Suricata avec alerte dans le tableau de bord.' },
    ],
    screenshots: [
      { src: '/images/ad-complet.png', title: 'Complete Infrastructure', desc: 'Integrated AD and pfSense multi-tier lab' },
      { src: '/images/wef-collector.jpg', title: 'WEF Subscriptions', desc: 'Centralized event collection policies' },
      { src: '/images/wsus-console.png', title: 'WSUS Console', desc: 'Centralized update approval status' },
      { src: '/images/dashboard-suricata.png', title: 'Suricata Dashboard', desc: 'Intrusion detection events and alerts' },
      { src: '/images/dashboard-zabbix.png', title: 'Zabbix Dashboard', desc: 'Real-time host and service health' },
    ],
  },
};

export default function ProjectDetailClient({
  slug,
}: {
  slug: string;
}) {
  const { locale, t } = useI18n();
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedGalleryImages, setSelectedGalleryImages] = useState<ProjectImage[]>([]);

  const project = projects.find((p) => p.slug === slug);
  const specs = detailedSpecs[slug];

  if (!project || !specs) {
    notFound();
  }

  const handleOpenGallery = () => {
    setSelectedGalleryImages(specs.screenshots);
    setGalleryOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      <main className="pt-28 pb-24 px-6 max-w-6xl mx-auto">
        {/* Back Link */}
        <Link
          href="/#projets"
          className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-white transition-colors mb-8"
        >
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          <span>{t({ en: '← Return to All Projects', fr: '← Retour à tous les projets' })}</span>
        </Link>

        {/* Project Header Header */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-violet-400 bg-violet-400/10 px-3 py-1 rounded-full border border-violet-400/20">
              {project.category || 'Security Engineering'}
            </span>
            <span className="font-mono text-xs text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
              ● {project.status}
            </span>
            <span className="font-mono text-xs text-white/40">
              PROJ-{project.number}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t(project.title)}
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-3xl leading-relaxed">
            {t(project.description)}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-white/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Hero Featured Visual */}
        <div className="relative h-72 sm:h-[420px] rounded-3xl overflow-hidden border border-white/[0.08] mb-16 shadow-2xl">
          <Image
            src={project.image}
            alt={project.title[locale]}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={handleOpenGallery}
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs tracking-wider uppercase transition-colors flex items-center gap-2 shadow-lg"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              <span>{t({ en: 'View Technical Captures (5)', fr: 'Voir les Captures Techniques (5)' })}</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl border border-white/20 bg-black/50 backdrop-blur-md text-white font-mono text-xs hover:border-violet-400 transition-all flex items-center gap-2"
                >
                  <span>GitHub</span>
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              )}
              {project.youtubeUrl && (
                <a
                  href={project.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl border border-rose-500/40 bg-rose-950/60 backdrop-blur-md text-rose-200 font-mono text-xs hover:border-rose-400 transition-all flex items-center gap-2"
                >
                  <span>YouTube</span>
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Content Section 1: Overview */}
        <section className="space-y-6 mb-16">
          <div className="border-l-2 border-violet-500 pl-4">
            <span className="font-mono text-xs text-violet-400 uppercase tracking-widest">
              {t({ en: 'OBJECTIVES & SCOPE', fr: 'OBJECTIFS & PÉRIMÈTRE' })}
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">
              {t({ en: 'Project Genesis & Problem Solved', fr: 'Genèse du Projet & Problématique Résolue' })}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-4xl">
            {t(specs.overview)}
          </p>
        </section>

        {/* Content Section 2: Architecture Nodes */}
        <section className="space-y-6 mb-16">
          <div className="border-l-2 border-cyan-400 pl-4">
            <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest">
              {t({ en: 'TOPOLOGY BREAKDOWN', fr: 'DÉCOUPAGE TOPOLOGIQUE' })}
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">
              {t(specs.architecture.title)}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {specs.architecture.nodes.map((node) => (
              <div
                key={node.label}
                className="p-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] space-y-2 hover:border-violet-500/30 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-violet-300">
                    {node.label}
                  </span>
                  {node.ip && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-cyan-400">
                      {node.ip}
                    </span>
                  )}
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  {t(node.role)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Content Section 3: Technical Implementations */}
        <section className="space-y-8 mb-16">
          <div className="border-l-2 border-violet-500 pl-4">
            <span className="font-mono text-xs text-violet-400 uppercase tracking-widest">
              {t({ en: 'TECHNICAL CONFIGURATIONS', fr: 'CONFIGURATIONS TECHNIQUES' })}
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">
              {t({ en: 'Core Implementation Modules', fr: 'Modules de Configuration Détaillés' })}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specs.implementations.map((impl, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] space-y-4"
              >
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-violet-500" />
                  {t(impl.category)}
                </h3>
                <ul className="space-y-2.5">
                  {impl.items.map((item, iIdx) => (
                    <li
                      key={iIdx}
                      className="text-xs sm:text-sm text-white/60 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="text-violet-400 mt-1">▸</span>
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Content Section 4: Security Verification & Audit */}
        <section className="space-y-6 mb-20 p-8 rounded-3xl border border-emerald-500/20 bg-emerald-500/[0.02]">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{t({ en: 'SECURITY VERIFICATION & TESTS', fr: 'VÉRIFICATION SÉCURITÉ & TESTS' })}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white">
            {t({
              en: 'How this implementation was attacked and validated',
              fr: 'Comment cette architecture a été éprouvée et validée',
            })}
          </h2>

          <ul className="space-y-3">
            {specs.verifications.map((v, idx) => (
              <li
                key={idx}
                className="text-xs sm:text-sm text-white/70 flex items-start gap-3 leading-relaxed"
              >
                <span className="text-emerald-400 font-mono font-bold mt-0.5">✓</span>
                <span>{t(v)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Next / Previous Projects navigation */}
        <div className="border-t border-white/[0.08] pt-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projets"
            className="px-5 py-3 rounded-xl border border-white/10 hover:border-violet-500 text-xs font-mono text-white/80 hover:text-white transition-colors"
          >
            {t({ en: '← View Other Projects', fr: '← Voir les Autres Projets' })}
          </Link>

          <a
            href="mailto:Balogourodrigue2@gmail.com"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-opacity"
          >
            {t({ en: 'Discuss this architecture with me', fr: 'Échanger sur cette architecture' })}
          </a>
        </div>
      </main>

      <Footer />

      {/* Gallery Modal */}
      <GalleryModal
        images={selectedGalleryImages}
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        locale={locale}
      />
    </div>
  );
}
