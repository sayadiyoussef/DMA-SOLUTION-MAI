import type { ReactNode } from 'react';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import { locales } from '../../dictionaries';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const rtl = params.locale === 'ar';

  return (
    <div className={rtl ? 'rtl' : ''} dir={rtl ? 'rtl' : 'ltr'}>
      <Nav locale={params.locale} />
      {children}
      <Footer />
    </div>
  );
}