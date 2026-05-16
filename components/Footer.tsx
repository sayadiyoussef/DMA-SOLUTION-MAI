import Link from 'next/link';

export default function Footer(){
  return <footer className="footer"><div className="container footerGrid"><div><b>DMA Solutions</b><p>ERP médical modulaire 360° pour cliniques, hôpitaux, cabinets, laboratoires, officines, pharmacies et assurances.</p></div><div><b>Pages clés</b><Link href="/fr/modules">Modules</Link><Link href="/fr/secteurs">Secteurs</Link><Link href="/fr/parcours-patient">Parcours patient</Link><Link href="/fr/demo">Demander une démonstration</Link></div><div><b>Contact</b><p>contact@direct-medical.net</p><p>© {new Date().getFullYear()} DMA Solutions.</p></div></div></footer>;
}
