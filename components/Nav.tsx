import Image from 'next/image';
import Link from 'next/link';

const labels:any={
  fr:{solutions:'Solutions',modules:'Modules',features:'Fonctionnalités',sectors:'Secteurs',resources:'Ressources',demo:'Démo',contact:'Contact'},
  en:{solutions:'Solutions',modules:'Modules',features:'Features',sectors:'Sectors',resources:'Resources',demo:'Demo',contact:'Contact'},
  ar:{solutions:'الحلول',modules:'الوحدات',features:'الخصائص',sectors:'القطاعات',resources:'الموارد',demo:'عرض',contact:'اتصال'}
};

export default function Nav({locale}:{locale:string}){
  const nav=labels[locale]||labels.fr;
  const routes=[['solutions',nav.solutions],['modules',nav.modules],['fonctionnalites',nav.features],['secteurs',nav.sectors],['ressources',nav.resources],['demo',nav.demo]];
  return <header className="nav"><div className="container navin"><Link href={`/${locale}`} aria-label="DMA Solutions"><Image src="/images/dma-logo.png" alt="DMA Solutions" width={260} height={54} className="logo" priority/></Link><nav className="links">{routes.map(([r,l])=><Link key={r} href={`/${locale}/${r}`}>{l}</Link>)}</nav><div className="rightNav"><Link className="miniCta" href={`/${locale}/contact`}>{nav.contact}</Link><div className="lang">{['fr','en','ar'].map(l=><Link key={l} className={l===locale?'active':''} href={`/${l}`}>{l.toUpperCase()}</Link>)}</div></div></div></header>;
}
