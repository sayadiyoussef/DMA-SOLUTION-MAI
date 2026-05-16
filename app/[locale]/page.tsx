import Image from 'next/image';
import Link from 'next/link';
import { getDictionary } from '../../dictionaries';
import { Activity, Blocks, Brain, CheckCircle2, FileText, LineChart, Package, Shield, Smartphone, Users } from 'lucide-react';

const moduleIcons=[Users,Activity,FileText,Package,Shield,LineChart];

export default async function Home({params}:{params:{locale:string}}){
  const d=await getDictionary(params.locale);
  return <main>
    <section className="hero">
      <div className="container heroGrid">
        <div>
          <span className="eyebrow">{d.home.eyebrow}</span>
          <h1>{d.home.title}</h1>
          <p className="lead">{d.home.lead}</p>
          <div className="actions"><Link className="btn" href={`/${params.locale}/demo`}>{d.home.primary}</Link><Link className="btn secondary" href={`/${params.locale}/modules`}>{d.home.secondary}</Link></div>
          <div className="stats">{d.home.stats.map((s:any)=><div className="stat" key={s[0]}><b>{s[0]}</b><span>{s[1]}</span></div>)}</div>
        </div>
        <div className="heroCard"><Image src="/images/healthcare-hero.png" alt="ERP médical modulaire 360 DMA Solutions" width={1024} height={768} priority/></div>
      </div>
    </section>

    <section className="section soft">
      <div className="container split">
        <div><h2>{d.home.problemTitle}</h2><p className="sub">{d.home.problemText}</p></div>
        <div className="flow">
          {[[Shield,'Médical','Dossier patient, consultation, prescriptions et examens.'],[FileText,'Finance','Facturation, caisse, assurances, paiements et comptabilité.'],[Brain,'Direction','Indicateurs, reporting et vision globale en temps réel.']].map(([Icon,title,text]:any)=><div className="flowItem" key={title}><Icon/><div><b>{title}</b><p>{text}</p></div></div>)}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container split">
        <div><span className="eyebrow"><CheckCircle2 size={16}/> Solution terrain</span><h2>{d.home.solutionTitle}</h2><p className="sub">{d.home.solutionText}</p></div>
        <div className="panelList">
          {['Parcours patient','Activité médicale','Facturation et assurances','Ressources humaines','Stocks et pharmacie','Pilotage stratégique'].map((x)=><div key={x}><CheckCircle2 size={18}/><span>{x}</span></div>)}
        </div>
      </div>
    </section>

    <section className="section soft">
      <div className="container split">
        <div><span className="eyebrow"><Blocks size={16}/> Modularité</span><h2>{d.home.legoTitle}</h2><p className="sub">{d.home.legoText}</p></div>
        <div className="lego">{d.home.bricks.map((b:string)=><div className="brick" key={b}><strong>{b}</strong><span>Connecté au cœur ERP</span></div>)}</div>
      </div>
    </section>

    <section className="section">
      <div className="container"><h2>{d.home.journeyTitle}</h2><p className="sub">{d.home.journeyText}</p><div className="timeline">{d.home.journeySteps.map((s:string,i:number)=><div className="timelineItem" key={s}><b>{String(i+1).padStart(2,'0')}</b><span>{s}</span></div>)}</div></div>
    </section>

    <section className="section soft">
      <div className="container"><h2>{d.home.modulesTitle}</h2><p className="sub">{d.home.modulesSub}</p><div className="grid3">{d.home.cards.map((c:any,i:number)=>{const I=moduleIcons[i]||Activity;return <article className="card" key={c[0]}><I className="icon"/><h3>{c[0]}</h3><p>{c[1]}</p></article>})}</div></div>
    </section>

    <section className="section">
      <div className="container split">
        <div><h2>{d.home.sectorsTitle}</h2><p className="sub">{d.home.sectorsText}</p><Link className="btn secondary" href={`/${params.locale}/secteurs`}>Voir les secteurs</Link></div>
        <div className="sectorCloud">{['Hôpitaux','Cliniques','Cabinets médicaux','Centres spécialisés','Laboratoires','Officines','Pharmacies'].map(x=><span key={x}>{x}</span>)}</div>
      </div>
    </section>

    <section className="section soft">
      <div className="container split">
        <div><span className="eyebrow"><Smartphone size={16}/> Application patient</span><h2>{d.home.patientAppTitle}</h2><p className="sub">{d.home.patientAppText}</p></div>
        <div className="phoneCard"><div>Rendez-vous</div><div>Résultats</div><div>Historique médical</div><div>Communication</div></div>
      </div>
    </section>

    <section className="section finalCta"><div className="container center"><h2>{d.home.finalTitle}</h2><p className="sub">{d.home.finalText}</p><Link className="btn" href={`/${params.locale}/demo`}>{d.home.primary}</Link></div></section>

    <section className="section trustSection"><div className="container"><h2>{d.home.trust}</h2><div className="trust"><div className="trustBox"><Image src="/images/pasteur.png" alt="Pasteur Network" width={340} height={110}/></div><div className="trustBox"><div className="cermes">CERMES</div></div></div></div></section>
  </main>;
}
