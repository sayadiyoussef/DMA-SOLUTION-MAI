import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DMA Solutions – ERP médical modulaire 360° pour cliniques, hôpitaux et cabinets',
  description: 'DMA Solutions est un ERP médical modulaire 360° qui unifie le parcours patient, l’activité médicale, la facturation et le pilotage décisionnel des établissements de santé.',
  keywords: ['ERP médical', 'logiciel de gestion hospitalière', 'ERP santé', 'logiciel clinique', 'gestion parcours patient', 'système d’information médical', 'ERP santé modulaire'],
  openGraph: {
    title: 'DMA Solutions – ERP médical modulaire 360°',
    description: 'Unifiez le parcours patient, l’activité médicale, la facturation et le pilotage décisionnel.',
    url: 'https://direct-medical.net/fr/dma-solutions',
    siteName: 'DMA Solutions',
    locale: 'fr_FR',
    type: 'website'
  }
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="fr"><body>{children}</body></html>;
}
