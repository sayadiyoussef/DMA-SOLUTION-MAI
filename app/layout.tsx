import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'DMA Solutions - ERP médical 360', description: 'ERP médical modulaire pour cliniques, hôpitaux, laboratoires, cabinets, officines et assurances.' };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body>{children}</body></html>}
