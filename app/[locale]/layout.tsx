import Nav from '@/components/Nav'; import Footer from '@/components/Footer'; import { locales } from '@/dictionaries';
export function generateStaticParams(){return locales.map(locale=>({locale}))}
export default function LocaleLayout({children,params}:{children:React.ReactNode,params:{locale:string}}){const rtl=params.locale==='ar';return <html lang={params.locale} dir={rtl?'rtl':'ltr'}><body className={rtl?'rtl':''}><Nav locale={params.locale}/>{children}<Footer/></body></html>}
