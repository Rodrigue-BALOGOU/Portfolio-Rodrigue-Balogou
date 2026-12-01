'use client';

import { useState, useMemo, useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useI18n } from '@/lib/i18n';
import SectionHeader from '@/components/ui/SectionHeader';
import { labNodes, labEdges, zoneColors, type LabNode } from '@/data/lab-diagram';

// Custom node component for cyber aesthetic
function CyberNode({ data }: { data: LabNode & { isSelected: boolean } }) {
  const zoneStyle = zoneColors[data.zone];

  return (
    <div
      className={`relative px-4 py-3 rounded-xl border backdrop-blur-md transition-all duration-300 min-w-[170px] ${
        data.isSelected
          ? 'scale-110 shadow-[0_0_25px_rgba(139,92,246,0.6)] ring-2 ring-violet-400 z-50'
          : 'hover:scale-105 hover:shadow-lg'
      }`}
      style={{
        backgroundColor: zoneStyle.bg,
        borderColor: data.isSelected ? '#8b5cf6' : zoneStyle.border,
      }}
    >
      {/* Corner indicator */}
      <div
        className="absolute top-1.5 right-2 w-2 h-2 rounded-full"
        style={{ backgroundColor: zoneStyle.border }}
      />

      <div className="flex items-center gap-2.5">
        <span className="text-xl shrink-0">{data.icon}</span>
        <div>
          <p
            className="text-xs font-bold font-mono tracking-tight leading-tight"
            style={{ color: zoneStyle.text }}
          >
            {data.label}
          </p>
          <span className="text-[9px] font-mono uppercase tracking-wider text-white/40 block mt-0.5">
            {zoneStyle.label}
          </span>
        </div>
      </div>
    </div>
  );
}

const nodeTypes = {
  firewall: CyberNode,
  wan: CyberNode,
  workstation: CyberNode,
  server: CyberNode,
  vuln: CyberNode,
  attacker: CyberNode,
  monitor: CyberNode,
  ids: CyberNode,
};

export default function LabDiagram() {
  const { locale, t } = useI18n();
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedNode, setSelectedNode] = useState<LabNode | null>(null);

  // Transform labNodes into ReactFlow format
  const initialNodes: Node[] = useMemo(() => {
    return labNodes.map((n) => ({
      id: n.id,
      type: n.type,
      position: n.position,
      data: { ...n, isSelected: selectedNode?.id === n.id },
    }));
  }, [selectedNode]);

  // Transform labEdges into ReactFlow format
  const initialEdges: Edge[] = useMemo(() => {
    return labEdges.map((e) => {
      const isAnimated = e.animated || selectedNode?.id === e.source || selectedNode?.id === e.target;
      return {
        id: e.id,
        source: e.source,
        target: e.target,
        animated: isAnimated,
        label: e.label,
        style: {
          stroke: e.style === 'dashed' ? '#f59e0b' : '#8b5cf6',
          strokeWidth: isAnimated ? 2.5 : 1.5,
          strokeDasharray: e.style === 'dashed' ? '5 5' : undefined,
        },
        labelStyle: { fill: '#cbd5e1', fontSize: 10, fontFamily: 'monospace' },
        labelBgStyle: { fill: '#0c0c1c', fillOpacity: 0.8 },
      };
    });
  }, [selectedNode]);

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    const raw = labNodes.find((n) => n.id === node.id);
    setSelectedNode(raw || null);
  }, []);

  const filteredNodes = useMemo(() => {
    if (selectedZone === 'all') return initialNodes;
    return initialNodes.filter((n) => {
      const raw = labNodes.find((ln) => ln.id === n.id);
      return raw?.zone === selectedZone || raw?.id === 'pfsense';
    });
  }, [initialNodes, selectedZone]);

  const zones = [
    { id: 'all', label: { en: 'All Zones', fr: 'Toutes les Zones' }, color: '#8b5cf6' },
    { id: 'core', label: { en: 'Core / Firewall', fr: 'Cœur / Pare-feu' }, color: '#8b5cf6' },
    { id: 'servers', label: { en: 'AD & Servers', fr: 'AD & Serveurs' }, color: '#a78bfa' },
    { id: 'lan', label: { en: 'LAN Workstations', fr: 'Postes Utilisateurs' }, color: '#3b82f6' },
    { id: 'dmz', label: { en: 'DMZ Targets', fr: 'Zone DMZ' }, color: '#f97316' },
    { id: 'admin', label: { en: 'SecOps & Kali', fr: 'Admin & Kali' }, color: '#22d3ee' },
  ];

  return (
    <section id="lab-architecture" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="03"
          label={{ en: 'LAB ARCHITECTURE', fr: 'ARCHITECTURE DU LAB' }}
          title={{
            en: 'Interactive Enterprise Lab Topology',
            fr: 'Topologie Interactive du Lab d’Entreprise',
          }}
          subtitle={{
            en: 'Click on any node to inspect firewall rules, access policies, telemetry flows and security posture.',
            fr: 'Cliquez sur n’importe quel nœud pour inspecter les règles de pare-feu, flux de télémétrie et configurations.',
          }}
          locale={locale}
        />

        {/* Zone Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest mr-2">
              {t({ en: 'Filter Zone:', fr: 'Filtrer Zone :' })}
            </span>
            {zones.map((z) => (
              <button
                key={z.id}
                onClick={() => setSelectedZone(z.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  selectedZone === z.id
                    ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/30'
                    : 'bg-white/[0.03] text-white/70 hover:text-white border border-white/[0.08]'
                }`}
              >
                {t(z.label)}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono text-cyan-400/80 bg-cyan-400/5 px-3 py-1.5 rounded-lg border border-cyan-400/20">
            {t({ en: '💡 Drag & Zoom canvas · Click node for details', fr: '💡 Glissez & zoomez · Cliquez pour détails' })}
          </div>
        </div>

        {/* Diagram Canvas Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 xl:col-span-9 h-[580px] rounded-2xl border border-white/[0.08] bg-[#070714] overflow-hidden relative shadow-2xl">
            <ReactFlow
              nodes={filteredNodes}
              edges={initialEdges}
              nodeTypes={nodeTypes}
              onNodeClick={onNodeClick}
              fitView
              minZoom={0.3}
              maxZoom={1.5}
            >
              <Background color="#1e1e4a" gap={20} size={1} variant={BackgroundVariant.Dots} />
              <Controls className="bg-[#0f0f23] border border-white/10 text-white fill-white rounded-lg" />
              <MiniMap
                nodeColor={(n) => {
                  const raw = labNodes.find((ln) => ln.id === n.id);
                  return raw ? zoneColors[raw.zone].border : '#8b5cf6';
                }}
                className="bg-[#050510] border border-white/10 rounded-lg hidden sm:block"
                maskColor="rgba(5, 5, 16, 0.7)"
              />
            </ReactFlow>
          </div>

          {/* Node Inspector Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3 rounded-2xl border border-white/[0.08] bg-[#0c0c1c] p-6 flex flex-col justify-between">
            {selectedNode ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <span className="text-3xl">{selectedNode.icon}</span>
                  <span
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full uppercase"
                    style={{
                      backgroundColor: `${zoneColors[selectedNode.zone].border}20`,
                      color: zoneColors[selectedNode.zone].text,
                      border: `1px solid ${zoneColors[selectedNode.zone].border}40`,
                    }}
                  >
                    {zoneColors[selectedNode.zone].label}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white mb-1">
                    {selectedNode.label}
                  </h4>
                  <p className="text-xs text-white/60 leading-relaxed">
                    {selectedNode.description}
                  </p>
                </div>

                {/* Technical Specs box */}
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs font-mono">
                  <div className="text-white/40 text-[10px] uppercase tracking-wider">
                    {t({ en: 'SECURITY CONFIGURATION', fr: 'CONFIGURATION SÉCURITÉ' })}
                  </div>
                  <div className="text-white/80">
                    {selectedNode.id === 'pfsense' && '• 5 interfaces: WAN, LAN, DMZ, SVR, ADM\n• Default deny-all posture\n• Stateful packet filtering\n• Suricata inline IPS'}
                    {selectedNode.id === 'dc' && '• Windows Server 2022 AD DS\n• GPO security baselines\n• Controlled DNS forwarding\n• Kerberos & LDAP policies'}
                    {selectedNode.id === 'wef-collector' && '• Source-Initiated subscriptions\n• Event IDs 4624, 4625, 4688, 4720\n• Kerberos authentication'}
                    {selectedNode.id === 'wsus' && '• Centralized patch rings\n• Auto-approval for critical/security\n• Client targeting via GPO'}
                    {selectedNode.id === 'suricata' && '• ET Open signature set\n• Lab exploit detection\n• Real-time alerting to SOC\n• Inline drop rules'}
                    {selectedNode.id === 'zabbix' && '• SNMPv3 + Zabbix Agent\n• Host reachability & metrics\n• Custom alert triggers\n• Web dashboard'}
                    {selectedNode.id === 'kali' && '• Attacking machine for simulations\n• Recon: Nmap NSE scripts\n• Exploits: Metasploit Framework\n• Web: Nikto / Gobuster'}
                    {selectedNode.id === 'vulnhub' && '• Vulnerable target machine in DMZ\n• Isolated from internal servers\n• Controlled exploit practice'}
                    {(selectedNode.id === 'win10-1' || selectedNode.id === 'win10-2') && '• Domain-joined Windows 10 Pro\n• AppLocker software restriction\n• WEF log agent enabled\n• Mapped network shares'}
                    {selectedNode.id === 'wan' && '• External internet gateway\n• Outbound NAT translation\n• Blocked unsolicited inbound'}
                    {selectedNode.id === 'file-server' && '• SMBv3 encrypted shares\n• Strict NTFS DACL permissions\n• Access tracking & audit logs'}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedNode(null)}
                  className="w-full py-2 rounded-lg border border-white/[0.08] hover:border-white/20 text-xs font-mono text-white/50 hover:text-white transition-colors"
                >
                  {t({ en: 'Clear Selection', fr: 'Effacer la sélection' })}
                </button>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 text-white/40 space-y-3">
                <span className="text-4xl">🖱️</span>
                <p className="text-sm font-semibold text-white/70">
                  {t({ en: 'No Node Selected', fr: 'Aucun Nœud Sélectionné' })}
                </p>
                <p className="text-xs max-w-xs leading-relaxed">
                  {t({
                    en: 'Click on any device or firewall node on the canvas to inspect its role, security parameters and traffic relations.',
                    fr: 'Cliquez sur n’importe quel équipement du schéma pour inspecter ses paramètres de sécurité et ses flux réseau.',
                  })}
                </p>
              </div>
            )}

            {/* Quick legend */}
            <div className="pt-4 border-t border-white/[0.06] text-[11px] font-mono text-white/40 space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-0.5 bg-violet-500 inline-block" />
                <span>{t({ en: 'Solid: Authorized VLAN Trunk', fr: 'Plein : Flux VLAN Autorisé' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-0.5 bg-amber-500 inline-block border-b border-dashed" />
                <span>{t({ en: 'Dashed: Telemetry / Pentest Path', fr: 'Tirets : Télémétrie / Test d’intrusion' })}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
