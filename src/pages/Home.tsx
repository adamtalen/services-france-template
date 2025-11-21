import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Shield, Wrench, MapPin, Check } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { useTranslation } from '../lib/i18n';

export const Home = () => {
    const { t } = useTranslation();

    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-white overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Hero Content (2/3) */}
                        <div className="lg:col-span-2 relative rounded-2xl overflow-hidden min-h-[500px] flex items-center">
                            <div className="absolute inset-0 z-0">
                                <img
                                    src="/plombier-nice.webp"
                                    alt="Plombier Nice Intervention"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-primary/40 mix-blend-multiply"></div>
                                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
                            </div>
                            <div className="relative z-10 p-8 md:p-12 max-w-2xl text-white">
                                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                                    {t('home.hero.title')}
                                </h1>
                                <p className="text-lg md:text-xl text-slate-100 mb-8 leading-relaxed font-medium">
                                    {t('home.hero.subtitle')}
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
                                    <Button size="lg" variant="secondary" onClick={() => window.location.href = '/contact'}>
                                        {t('home.hero.cta_quote')}
                                    </Button>
                                    <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10" onClick={() => window.location.href = 'tel:0422138544'}>
                                        {t('home.hero.cta_call')}
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Service Cards (1/3) */}
                        <div className="lg:col-span-1 flex flex-col gap-4 h-full">
                            <div className="flex-1 bg-white border-2 border-blue-500 rounded-xl p-6 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-xl font-bold text-primary mb-2">{t('home.hero_services.emergency_title')}</h3>
                                <p className="text-slate-600 mb-4 text-sm">
                                    {t('home.hero_services.emergency_desc')}
                                </p>
                                <Link to="/services" className="text-secondary font-medium hover:underline inline-flex items-center gap-1 mt-auto">
                                    {t('home.hero_services.learn_more')} <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>

                            <div className="flex-1 bg-white border-2 border-blue-500 rounded-xl p-6 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-xl font-bold text-primary mb-2">{t('home.hero_services.install_title')}</h3>
                                <p className="text-slate-600 mb-4 text-sm">
                                    {t('home.hero_services.install_desc')}
                                </p>
                                <Link to="/services" className="text-secondary font-medium hover:underline inline-flex items-center gap-1 mt-auto">
                                    {t('home.hero_services.learn_more')} <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>

                            <div className="flex-1 bg-white border-2 border-blue-500 rounded-xl p-6 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-xl font-bold text-primary mb-2">{t('home.hero_services.maintenance_title')}</h3>
                                <p className="text-slate-600 mb-4 text-sm">
                                    {t('home.hero_services.maintenance_desc')}
                                </p>
                                <Link to="/services" className="text-secondary font-medium hover:underline inline-flex items-center gap-1 mt-auto">
                                    {t('home.hero_services.learn_more')} <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Google Maps Button - Below the grid */}
                    <div className="mt-8 flex justify-center">
                        <Button
                            size="lg"
                            className="bg-blue-600 text-white hover:bg-blue-700 shadow-md transition-colors"
                            onClick={() => window.open('https://maps.app.goo.gl/g2SeX3FMRuCn8Quc9', '_blank')}
                        >
                            <MapPin className="w-5 h-5 mr-2" />
                            {t('home.hero.google_maps_btn')}
                        </Button>
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <Section className="bg-slate-50">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-primary mb-4">{t('home.services_overview.title')}</h2>
                    <p className="text-slate-600">
                        {t('home.services_overview.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card hover className="text-center p-8">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Clock className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">{t('home.services_overview.emergency_title')}</h3>
                        <p className="text-slate-600 mb-6">
                            {t('home.services_overview.emergency_desc')}
                        </p>
                        <Link to="/services" className="text-secondary font-medium hover:underline inline-flex items-center gap-1">
                            {t('home.services_overview.learn_more')} <ArrowRight className="w-4 h-4" />
                        </Link>
                    </Card>

                    <Card hover className="text-center p-8">
                        <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Wrench className="w-8 h-8 text-secondary" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">{t('home.services_overview.install_title')}</h3>
                        <p className="text-slate-600 mb-6">
                            {t('home.services_overview.install_desc')}
                        </p>
                        <Link to="/services" className="text-secondary font-medium hover:underline inline-flex items-center gap-1">
                            {t('home.services_overview.learn_more')} <ArrowRight className="w-4 h-4" />
                        </Link>
                    </Card>

                    <Card hover className="text-center p-8">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Shield className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">{t('home.services_overview.maintenance_title')}</h3>
                        <p className="text-slate-600 mb-6">
                            {t('home.services_overview.maintenance_desc')}
                        </p>
                        <Link to="/services" className="text-secondary font-medium hover:underline inline-flex items-center gap-1">
                            {t('home.services_overview.learn_more')} <ArrowRight className="w-4 h-4" />
                        </Link>
                    </Card>
                </div>
            </Section>

            {/* Why Choose Us (USP) */}
            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <img
                            src="https://www.vaf-plombier.fr/wp-content/uploads/2025/09/Plombier-Nice-fiable.webp"
                            alt="Plombier Nice Fiable"
                            className="rounded-lg shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-primary mb-6">{t('home.usp.title')}</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{t('home.usp.qualified_title')}</h3>
                                    <p className="text-slate-600">{t('home.usp.qualified_desc')}</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{t('home.usp.quote_title')}</h3>
                                    <p className="text-slate-600">{t('home.usp.quote_desc')}</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{t('home.usp.reactive_title')}</h3>
                                    <p className="text-slate-600">{t('home.usp.reactive_desc')}</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                            <Button onClick={() => window.location.href = '/about'}>
                                {t('home.usp.about_btn')}
                            </Button>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Frequent Interventions */}
            <Section className="bg-slate-50">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-4">{t('home.frequent_interventions.title')}</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {(t('home.frequent_interventions.list') as unknown as string[]).map((item, index) => (
                        <div key={index} className="flex items-center gap-2 p-3 bg-white rounded-lg shadow-sm border border-slate-100 hover:border-primary/20 transition-colors">
                            <Check className="w-4 h-4 text-secondary flex-shrink-0" />
                            <span className="text-sm text-slate-700 font-medium">{item}</span>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Intervention Zones */}
            <Section>
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary mb-6">{t('home.zones.title')}</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mb-12">
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 mb-3">{t('home.zones.intro_title')}</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {t('home.zones.intro_desc')}
                                </p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 mb-3">{t('home.zones.availability_title')}</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {t('home.zones.availability_desc')}
                                </p>
                            </div>
                        </div>

                        <div className="bg-primary/5 p-6 rounded-lg border border-primary/10 mb-16">
                            <p className="text-lg font-medium text-primary">
                                {t('home.zones.cta_text')}
                            </p>
                        </div>
                    </div>

                    <h3 className="text-2xl font-bold text-center text-slate-800 mb-8">{t('home.zones.districts_title')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Hardcoded districts as per request to ensure specific titles and styling */}
                        <Card className="p-6 bg-sky-50 border-sky-100">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-lg text-primary mb-2">Artisan Plombier Nice Center</h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        Place Masséna – Jean Médecin – Quartier Wilson – Carré d’Or – Zone Piétonne – Quartier Des Musiciens – Quartier Des Fleurs – Baumettes – Quartier de la Libération – Gambetta – Cimiez – Carabacele – Garibaldi – Centre Ville – Parc Impérial – Negresco – Saint Philippe – Promenade Des Anglais – Magnan – La Madeleine – Saint-Pierre-De-Feric
                                    </p>
                                </div>
                            </div>
                        </Card>
                        <Card className="p-6 bg-sky-50 border-sky-100">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-lg text-primary mb-2">Artisan Plombier Nice Est</h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        Riquier – Pasteur – Saint Roch – l’Ariane – Mont Boron – Mont Alban – Le Port – Bonvoyage – l’Acropolis
                                    </p>
                                </div>
                            </div>
                        </Card>
                        <Card className="p-6 bg-sky-50 border-sky-100">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-lg text-primary mb-2">Artisan Plombier Nice Nord</h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        Poètes -Chambrun – Gairaut – Rimiez – Saint Pancrace – Corniche des Oliviers – Pessicart
                                    </p>
                                </div>
                            </div>
                        </Card>
                        <Card className="p-6 bg-sky-50 border-sky-100">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-lg text-primary mb-2">Artisan Plombier Nice Ouest</h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        L’Archet Saint Antoine – Fabron – Carras – Californie – Les Moulins – Corniche Fleurie – Cremat – Saint-Roman-De-Bellet – Ventabrun – Arenas – Meridas – Saint Isidore – Lingostière
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* CTA Section */}
            <section className="bg-primary py-16">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h2 className="text-3xl font-bold text-white mb-6">{t('home.cta_section.title')}</h2>
                    <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                        {t('home.cta_section.subtitle')}
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Button size="lg" variant="secondary" onClick={() => window.location.href = '/contact'}>
                            {t('home.cta_section.btn_contact')}
                        </Button>
                        <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10" onClick={() => window.location.href = 'tel:0422138544'}>
                            04 22 13 85 44
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
};
