'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function CvView() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen print:min-h-0 bg-slate-900 text-slate-100 py-6 sm:py-10 px-3 sm:px-6 print:bg-white print:text-slate-900 print:p-0">
      {/* Top Floating Actions Bar (Hidden on Print) */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 bg-slate-800/80 backdrop-blur border border-slate-700/70 p-3.5 rounded-xl print:hidden shadow-xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-white transition-colors"
        >
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>{lang === 'fr' ? 'Retour au portfolio' : 'Back to portfolio'}</span>
        </Link>

        <div className="flex items-center gap-2.5">
          {/* Language Toggle */}
          <div className="flex bg-slate-900/80 p-0.5 rounded-lg border border-slate-700 text-xs font-mono">
            <button
              onClick={() => setLang('fr')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                lang === 'fr' ? 'bg-violet-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                lang === 'en' ? 'bg-violet-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Download existing PDF */}
          <a
            href="/CV_Rodrigue_BALOGOU.pdf"
            download
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-600 hover:border-slate-400 text-slate-200 text-xs font-medium transition-all"
          >
            <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>PDF</span>
          </a>

          {/* Print to PDF button */}
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 hover:opacity-90 text-white text-xs font-semibold shadow-md shadow-violet-500/20 transition-all"
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>{lang === 'fr' ? 'Imprimer / Enregistrer en PDF' : 'Print / Save as PDF'}</span>
          </button>
        </div>
      </div>

      {/* Main Resume Paper Document (A4 Ratio Standard) */}
      <article className="max-w-4xl mx-auto bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden print:shadow-none print:rounded-none print:max-w-none print:m-0 border border-slate-200 print:border-none print:text-[11px] print:leading-snug">
        
        {/* HEADER BLOCK */}
        <header className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white p-5 sm:p-7 print:p-3 print:bg-slate-950 print:text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] mb-1 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse print:hidden" />
                <span>{lang === 'fr' ? 'DISPONIBLE — INFRASTRUCTURE, SYSTÈMES & SOC' : 'AVAILABLE — INFRASTRUCTURE, SYSTEMS & SOC'}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Rodrigue BALOGOU
              </h1>
              <p className="text-violet-300 font-mono text-xs sm:text-sm font-semibold mt-0.5">
                {lang === 'fr'
                  ? 'Administrateur Systèmes & Sécurité | SecOps'
                  : 'Systems & Security Administrator | SecOps'}
              </p>
              <p className="text-slate-300 text-[11px] sm:text-xs max-w-2xl mt-1 leading-relaxed font-normal">
                {lang === 'fr'
                  ? 'J’aide les équipes IT à maintenir des infrastructures disponibles, cloisonnées et supervisées. Expérience terrain en milieu hospitalier (CHUD-B/A) et support (CIFIE), complétée par un lab d’entreprise documenté (pfSense, Active Directory, WEF, Zabbix, Suricata).'
                  : 'I help IT teams keep infrastructures available, segmented, and monitored. Field experience in hospital IT (CHUD-B/A) and support (CIFIE), backed by a documented enterprise lab (pfSense, Active Directory, WEF, Zabbix, Suricata).'}
              </p>
            </div>

            {/* Direct Contact Badges */}
            <div className="flex flex-col gap-1 text-[11px] font-mono text-slate-300 shrink-0 border-t sm:border-t-0 sm:border-l border-slate-700/80 pt-2 sm:pt-0 sm:pl-4">
              <a href="mailto:Balogourodrigue2@gmail.com" className="hover:text-cyan-300 flex items-center gap-1.5">
                <span className="text-cyan-400">✉</span> Balogourodrigue2@gmail.com
              </a>
              <a href="tel:+2290161866950" className="hover:text-cyan-300 flex items-center gap-1.5">
                <span className="text-cyan-400">✆</span> +229 01 61 86 69 50
              </a>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="text-cyan-400">📍</span> Parakou, Bénin (Mobilité & Remote)
              </span>
              <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px]">
                <a
                  href="https://linkedin.com/in/rodrigue-balogou-73329a349"
                  target="_blank"
                  rel="noreferrer"
                  className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 hover:bg-slate-700 border border-slate-700"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Rodrigue-BALOGOU"
                  target="_blank"
                  rel="noreferrer"
                  className="px-1.5 py-0.5 rounded bg-slate-800 text-violet-300 hover:bg-slate-700 border border-slate-700"
                >
                  GitHub
                </a>
                <a
                  href="https://youtube.com/@CyberRodrigue"
                  target="_blank"
                  rel="noreferrer"
                  className="px-1.5 py-0.5 rounded bg-slate-800 text-rose-300 hover:bg-slate-700 border border-slate-700"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* 2-COLUMN LAYOUT BODY */}
        <div className="grid grid-cols-1 md:grid-cols-12 print:grid-cols-12 gap-0 divide-y md:divide-y-0 md:divide-x print:divide-y-0 print:divide-x divide-slate-200">
          
          {/* LEFT MAIN COLUMN: EXPERIENCES & LAB PROJECTS (Col 8) */}
          <main className="md:col-span-8 print:col-span-8 p-5 sm:p-6 print:p-2 space-y-4 print:space-y-1.5">
            
            {/* SECTION 1: EXPÉRIENCES TERRAIN (PROFESSIONAL FIELD) */}
            <section>
              <h2 className="text-[11px] font-mono font-bold tracking-widest text-indigo-700 uppercase flex items-center gap-1.5 border-b border-indigo-100 pb-1 mb-2.5">
                <span>01</span>
                <span>{lang === 'fr' ? 'Expériences Professionnelles Terrain' : 'Professional Field Experience'}</span>
              </h2>

              <div className="space-y-3 print:space-y-2">
                {/* Stage CHUD-B/A */}
                <div className="relative pl-3 border-l-2 border-indigo-500">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                      {lang === 'fr' ? 'Stagiaire Infrastructure Réseau & Systèmes' : 'Infrastructure & Network Intern'}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-500 font-medium">
                      {lang === 'fr' ? 'Juil. 2026 — Sept. 2026' : 'Jul. 2026 — Sep. 2026'}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-indigo-600 mb-1">
                    {lang === 'fr'
                      ? 'Centre Hospitalier Universitaire Départemental (CHUD-B/A) — Parakou'
                      : 'University Teaching Hospital (CHUD-B/A) — Parakou'}
                  </p>
                  <ul className="text-[11px] text-slate-700 space-y-0.5 list-disc list-outside ml-3 leading-relaxed">
                    <li>
                      {lang === 'fr'
                        ? 'Maintien de la continuité réseau en milieu hospitalier critique pour éviter toute interruption des services médicaux.'
                        : 'Maintained network continuity in a critical hospital environment to prevent downtime across medical departments.'}
                    </li>
                    <li>
                      {lang === 'fr'
                        ? 'Segmentation et sécurisation d’accès sur commutateurs Cisco Catalyst 2960 (VLANs, trunks, port security, brassage).'
                        : 'Segmented and secured switch access on Cisco Catalyst 2960 (VLANs, trunks, port security, patching).'}
                    </li>
                    <li>
                      {lang === 'fr'
                        ? 'Résolution rapide des incidents IP/DHCP et support direct aux équipes médicales et administratives.'
                        : 'Resolved IP/DHCP incidents rapidly and provided frontline support to medical and administrative teams.'}
                    </li>
                  </ul>
                </div>

                {/* Stage CIFIE */}
                <div className="relative pl-3 border-l-2 border-slate-300">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                      {lang === 'fr' ? 'Stagiaire Support Informatique & Développement' : 'IT Support & Developer Intern'}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-500 font-medium">
                      {lang === 'fr' ? 'Juin 2025 — Août 2025' : 'Jun. 2025 — Aug. 2025'}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-600 mb-1">
                    CIFIE — Parakou
                  </p>
                  <ul className="text-[11px] text-slate-700 space-y-0.5 list-disc list-outside ml-3 leading-relaxed">
                    <li>
                      {lang === 'fr'
                        ? 'Déploiement et filtrage de routeurs MikroTik (RouterOS, Winbox) pour fiabiliser les accès clients.'
                        : 'Configured MikroTik routers (RouterOS, Winbox) with routing and filtering rules to stabilize client networks.'}
                    </li>
                    <li>
                      {lang === 'fr'
                        ? 'Réduction des pannes matérielles et remise en service rapide du parc (diagnostic, réinstallation OS, câblage RJ45).'
                        : 'Reduced workstation downtime through preventive maintenance, OS recovery, and structured RJ45 cabling.'}
                    </li>
                    <li>
                      {lang === 'fr'
                        ? 'Digitalisation de processus internes via deux applications livrées (billetterie PLANIFY et suivi des rapports de stage).'
                        : 'Digitized internal workflows with two delivered web apps (PLANIFY event platform and internship report tracker).'}
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* SECTION 2: HOME LAB & PROJETS TECHNIQUES CLÉS */}
            <section>
              <h2 className="text-[11px] font-mono font-bold tracking-widest text-indigo-700 uppercase flex items-center gap-1.5 border-b border-indigo-100 pb-1 mb-2.5">
                <span>02</span>
                <span>{lang === 'fr' ? 'Home Lab Entreprise & Réalisations Clés' : 'Enterprise Home Lab & Key Technical Projects'}</span>
              </h2>

              <div className="space-y-2.5 print:space-y-1.5">
                {/* Projet 1: pfSense & Segmentation */}
                <div className="bg-slate-50 rounded-lg p-2.5 print:p-2 border border-slate-200">
                  <div className="flex items-baseline justify-between gap-1 mb-0.5">
                    <h3 className="text-[11px] sm:text-xs font-bold text-slate-900">
                      {lang === 'fr'
                        ? 'Architecture Réseau 5 Zones & Pare-feu pfSense'
                        : '5-Zone Network Architecture & pfSense Firewall'}
                    </h3>
                    <span className="text-[9px] font-mono text-indigo-600 bg-indigo-50 px-1 py-0.5 rounded border border-indigo-200 font-medium">
                      pfSense • VLAN • DMZ
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-600 mb-1 leading-relaxed print:leading-snug">
                    {lang === 'fr'
                      ? 'Cloisonnement étanche en 5 zones (WAN, LAN, SERVEURS, DMZ, ADMIN) pour isoler les flux critiques.'
                      : 'Strict 5-zone segmentation (WAN, LAN, SERVERS, DMZ, ADMIN) to isolate critical traffic.'}
                  </p>
                  <ul className="text-[10.5px] text-slate-700 space-y-0.5 list-disc list-outside ml-3 leading-relaxed print:leading-snug">
                    <li>{lang === 'fr' ? 'Politique Deny-All par défaut et filtrage inter-VLANs granulaire.' : 'Default Deny-All inbound policy and granular inter-VLAN access control.'}</li>
                    <li>{lang === 'fr' ? 'Règles NAT/PAT, baux DHCP statiques et résolveur DNS Unbound avec DNSSEC.' : 'Outbound NAT/PAT rules, static DHCP leases, and Unbound DNS with DNSSEC.'}</li>
                  </ul>
                </div>

                {/* Projet 2: Active Directory & GPO */}
                <div className="bg-slate-50 rounded-lg p-2.5 print:p-2 border border-slate-200">
                  <div className="flex items-baseline justify-between gap-1 mb-0.5">
                    <h3 className="text-[11px] sm:text-xs font-bold text-slate-900">
                      {lang === 'fr'
                        ? 'Active Directory Durci & Gestion des Identités (IAM)'
                        : 'Hardened Active Directory & IAM Architecture'}
                    </h3>
                    <span className="text-[9px] font-mono text-indigo-600 bg-indigo-50 px-1 py-0.5 rounded border border-indigo-200 font-medium">
                      Windows Server 2022 • GPO
                    </span>
                  </div>
                  <ul className="text-[10.5px] text-slate-700 space-y-0.5 list-disc list-outside ml-3 leading-relaxed print:leading-snug">
                    <li>{lang === 'fr' ? 'Réduction de surface d’attaque par GPO : blocage USB, restriction PowerShell, verrouillage auto.' : 'Attack surface reduction via GPOs: USB block, non-admin PowerShell restrictions, auto-lock.'}</li>
                    <li>{lang === 'fr' ? 'Partages SMB cloisonnés (AGDLP), permissions NTFS granulaires et Access-Based Enumeration (ABE).' : 'Compartmentalized SMB shares (AGDLP), granular NTFS ACLs, Access-Based Enumeration.'}</li>
                    <li>{lang === 'fr' ? 'Automatisation du provisionnement d’utilisateurs et groupes via scripts PowerShell.' : 'Automated user and group provisioning via PowerShell scripts.'}</li>
                  </ul>
                </div>

                {/* Projet 3: Télémétrie, WSUS, WEF & Suricata */}
                <div className="bg-slate-50 rounded-lg p-2.5 print:p-2 border border-slate-200">
                  <div className="flex items-baseline justify-between gap-1 mb-0.5">
                    <h3 className="text-[11px] sm:text-xs font-bold text-slate-900">
                      {lang === 'fr'
                        ? 'Supervision, Télémétrie & Détection (Zabbix, WEF, Suricata)'
                        : 'Monitoring, Telemetry & Detection (Zabbix, WEF, Suricata)'}
                    </h3>
                    <span className="text-[9px] font-mono text-indigo-600 bg-indigo-50 px-1 py-0.5 rounded border border-indigo-200 font-medium">
                      Zabbix • WEF • IDS/IPS
                    </span>
                  </div>
                  <ul className="text-[10.5px] text-slate-700 space-y-0.5 list-disc list-outside ml-3 leading-relaxed print:leading-snug">
                    <li>{lang === 'fr' ? 'Visibilité temps réel sous Zabbix : métriques hôtes, sondes SNMP et alertes sur seuils.' : 'Real-time Zabbix visibility: host telemetry, SNMP probes, and threshold alerting.'}</li>
                    <li>{lang === 'fr' ? 'Centralisation WEF des événements critiques (IDs 4624, 4625, 4688) pour audit et traçabilité.' : 'Centralized WEF security logs (IDs 4624, 4625, 4688) for auditing and forensics.'}</li>
                    <li>{lang === 'fr' ? 'Détection et blocage d’intrusions Suricata sur pfSense (règles ET Open, trafic inter-zones).' : 'Suricata IDS/IPS on pfSense (ET Open rulesets and inter-zone packet inspection).'}</li>
                  </ul>
                </div>
              </div>
            </section>
          </main>

          {/* RIGHT SIDEBAR: COMPETENCES, FORMATION, LANGUES (Col 4) */}
          <aside className="md:col-span-4 print:col-span-4 p-5 sm:p-6 print:p-3 bg-slate-50/50 print:bg-white space-y-4 print:space-y-2.5">
            
            {/* COMPÉTENCES OPÉRATIONNELLES (VALEUR AJOUTÉE) */}
            <section>
              <h2 className="text-[11px] font-mono font-bold tracking-widest text-indigo-700 uppercase flex items-center gap-1.5 border-b border-indigo-100 pb-1 mb-2">
                <span>03</span>
                <span>{lang === 'fr' ? 'Ce que j’apporte' : 'Operational Value'}</span>
              </h2>

              <div className="space-y-2 text-[10.5px] leading-snug">
                <div>
                  <p className="font-bold text-slate-800 text-[10px] uppercase tracking-wider">
                    {lang === 'fr' ? 'Sécuriser les accès & postes' : 'Access & Endpoint Hardening'}
                  </p>
                  <p className="text-slate-600 text-[9.5px]">
                    {lang === 'fr'
                      ? 'Structuration AD DS, GPO restrictives, droits NTFS (AGDLP), AppLocker, PowerShell.'
                      : 'AD DS design, hardening GPOs, NTFS ACLs (AGDLP), AppLocker, PowerShell.'}
                  </p>
                </div>

                <div>
                  <p className="font-bold text-slate-800 text-[10px] uppercase tracking-wider">
                    {lang === 'fr' ? 'Cloisonner & maintenir le réseau' : 'Network Segmentation & Uptime'}
                  </p>
                  <p className="text-slate-600 text-[9.5px]">
                    {lang === 'fr'
                      ? 'Pare-feu pfSense, VLAN 802.1Q, Cisco 2960, MikroTik, NAT/DHCP/DNSSEC.'
                      : 'pfSense firewalling, 802.1Q VLANs, Cisco 2960, MikroTik, NAT/DHCP/DNSSEC.'}
                  </p>
                </div>

                <div>
                  <p className="font-bold text-slate-800 text-[10px] uppercase tracking-wider">
                    {lang === 'fr' ? 'Rendre les incidents visibles' : 'Visibility & Incident Detection'}
                  </p>
                  <p className="text-slate-600 text-[9.5px]">
                    {lang === 'fr'
                      ? 'Supervision Zabbix, centralisation WEF, IDS/IPS Suricata, patchs WSUS.'
                      : 'Zabbix monitoring, WEF log forwarding, Suricata IDS/IPS, WSUS patching.'}
                  </p>
                </div>

                <div>
                  <p className="font-bold text-slate-800 text-[10px] uppercase tracking-wider">
                    {lang === 'fr' ? 'Tester, documenter & supporter' : 'Testing, Docs & Support'}
                  </p>
                  <p className="text-slate-600 text-[9.5px]">
                    {lang === 'fr'
                      ? 'Linux Ubuntu/Debian, VMware, Nmap/Kali, Git/GitHub, Python/Bash, support N1/N2.'
                      : 'Ubuntu/Debian Linux, VMware, Nmap/Kali, Git/GitHub, Python/Bash, L1/L2 support.'}
                  </p>
                </div>
              </div>
            </section>

            {/* FORMATION & CERTIFICATIONS */}
            <section>
              <h2 className="text-[11px] font-mono font-bold tracking-widest text-indigo-700 uppercase flex items-center gap-1.5 border-b border-indigo-100 pb-1 mb-2">
                <span>04</span>
                <span>{lang === 'fr' ? 'Formation' : 'Education'}</span>
              </h2>

              <div className="space-y-2">
                <div>
                  <h3 className="text-[11px] font-bold text-slate-900 leading-tight">
                    {lang === 'fr' ? 'Licence Sécurité des Systèmes & Réseaux' : "Bachelor's in Systems & Network Security"}
                  </h3>
                  <p className="text-[10px] text-indigo-600 font-medium">
                    Les Cours Sonou — Parakou, Bénin
                  </p>
                  <p className="text-[9.5px] font-mono text-slate-500">
                    2024 — 2027 (En cours)
                  </p>
                </div>

                <div className="pt-1.5 border-t border-slate-200">
                  <h3 className="text-[10.5px] font-bold text-slate-900 mb-0.5">
                    Certifications & Formations
                  </h3>
                  <ul className="text-[10px] text-slate-700 space-y-0.5">
                    <li className="flex items-start gap-1">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span><strong>Cisco Networking Academy :</strong> Networking Basics</span>
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span><strong>Cisco Networking Academy :</strong> Introduction to Cybersecurity</span>
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span><strong>Cisco Networking Academy :</strong> English for IT</span>
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span><strong>Plateformes CTF :</strong> Root-Me &amp; PicoCTF</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ENGAGEMENT TECHNIQUE & CONTENU (YOUTUBE / GITHUB) */}
            <section>
              <h2 className="text-[11px] font-mono font-bold tracking-widest text-indigo-700 uppercase flex items-center gap-1.5 border-b border-indigo-100 pb-1 mb-1.5">
                <span>05</span>
                <span>{lang === 'fr' ? 'Partage Technique' : 'Community & Proof'}</span>
              </h2>

              <div className="space-y-1.5 text-[10.5px] text-slate-700 leading-relaxed">
                <div>
                  <p className="font-semibold text-slate-900 text-[10.5px]">Chaîne YouTube @CyberRodrigue</p>
                  <p className="text-slate-600 text-[9.5px]">
                    {lang === 'fr'
                      ? '15+ vidéos expliquant Windows Server, pfSense et détection.'
                      : '15+ practical video walkthroughs explaining Windows Server & pfSense.'}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-[10.5px]">Dépôts GitHub Documentés</p>
                  <p className="text-slate-600 text-[9.5px]">
                    {lang === 'fr'
                      ? 'Architectures documentées pas à pas et scripts PowerShell.'
                      : 'Documented lab repos with automated PowerShell scripts.'}
                  </p>
                </div>
              </div>
            </section>

            {/* LANGUES */}
            <section>
              <h2 className="text-[11px] font-mono font-bold tracking-widest text-indigo-700 uppercase flex items-center gap-1.5 border-b border-indigo-100 pb-1 mb-1.5">
                <span>06</span>
                <span>{lang === 'fr' ? 'Langues' : 'Languages'}</span>
              </h2>

              <div className="text-[10.5px] text-slate-700 space-y-0.5">
                <div className="flex justify-between">
                  <span className="font-medium">{lang === 'fr' ? 'Français' : 'French'} :</span>
                  <span className="text-slate-500">{lang === 'fr' ? 'Courant' : 'Native'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">{lang === 'fr' ? 'Anglais' : 'English'} :</span>
                  <span className="text-slate-500">{lang === 'fr' ? 'Technique (B1)' : 'Technical (B1)'}</span>
                </div>
              </div>
            </section>

            {/* CENTRES D'INTÉRÊT / PASSIONS */}
            <section>
              <h2 className="text-[11px] font-mono font-bold tracking-widest text-indigo-700 uppercase flex items-center gap-1.5 border-b border-indigo-100 pb-1 mb-1.5">
                <span>07</span>
                <span>{lang === 'fr' ? 'Centres d’intérêt' : 'Interests'}</span>
              </h2>

              <ul className="text-[10px] text-slate-700 space-y-0.5">
                <li className="flex items-start gap-1">
                  <span className="text-indigo-500 font-bold shrink-0">•</span>
                  <span>{lang === 'fr' ? 'Conduite automobile' : 'Driving'}</span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-indigo-500 font-bold shrink-0">•</span>
                  <span>{lang === 'fr' ? 'Veille cybersécurité & Labs' : 'Cybersecurity Watch & Labs'}</span>
                </li>
              </ul>
            </section>

          </aside>
        </div>

        {/* FOOTER BAR */}
        <footer className="bg-slate-100 border-t border-slate-200 px-5 py-2 print:py-1 text-center text-[9.5px] font-mono text-slate-500 print:text-[8.5px]">
          <span>Portfolio en ligne : </span>
          <span className="font-semibold text-indigo-600">rodrigue-balogou.dev</span>
          <span className="mx-2">•</span>
          <span>Mis à jour en 2026</span>
          <span className="mx-2">•</span>
          <span>Disponible immédiatement</span>
        </footer>

      </article>

      {/* Print Specific CSS Rules */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          html, body {
            background-color: white !important;
            color: black !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            margin: 0 !important;
            padding: 0 !important;
            font-size: 11px !important;
          }
          article {
            border: none !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}
