import type { Metadata } from 'next';
import CvView from './CvView';

export const metadata: Metadata = {
  title: 'CV — Rodrigue Balogou | Administrateur Systèmes & Sécurité',
  description: 'Curriculum Vitae de Rodrigue Balogou — Administrateur Systèmes & Sécurité Junior / SecOps. Compétences en Active Directory, pfSense, Zabbix, et défense réseau.',
};

export default function CvPage() {
  return <CvView />;
}
