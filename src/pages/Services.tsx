
import { Droplets, Flame, Hammer, Search, Wrench } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { useTranslation } from '../lib/i18n';

export const Services = () => {
    const { t } = useTranslation();

    const services = [
        {
            icon: <Droplets className="w-10 h-10 text-primary" />,
            title: t('services.items.repair.title'),
            description: t('services.items.repair.desc'),
            features: [
                t('services.items.repair.features.0'),
                t('services.items.repair.features.1'),
                t('services.items.repair.features.2'),
                t('services.items.repair.features.3')
            ]
        },
        {
            icon: <Flame className="w-10 h-10 text-secondary" />,
            title: t('services.items.heating.title'),
            description: t('services.items.heating.desc'),
            features: [
                t('services.items.heating.features.0'),
                t('services.items.heating.features.1'),
                t('services.items.heating.features.2'),
                t('services.items.heating.features.3')
            ]
        },
        {
            icon: <Search className="w-10 h-10 text-primary" />,
            title: t('services.items.leak.title'),
            description: t('services.items.leak.desc'),
            features: [
                t('services.items.leak.features.0'),
                t('services.items.leak.features.1'),
                t('services.items.leak.features.2'),
                t('services.items.leak.features.3')
            ]
        },
        {
            icon: <Hammer className="w-10 h-10 text-secondary" />,
            title: t('services.items.unclog.title'),
            description: t('services.items.unclog.desc'),
            features: [
                t('services.items.unclog.features.0'),
                t('services.items.unclog.features.1'),
                t('services.items.unclog.features.2'),
                t('services.items.unclog.features.3')
            ]
        },
        {
            icon: <Wrench className="w-10 h-10 text-primary" />,
            title: t('services.items.reno.title'),
            description: t('services.items.reno.desc'),
            features: [
                t('services.items.reno.features.0'),
                t('services.items.reno.features.1'),
                t('services.items.reno.features.2'),
                t('services.items.reno.features.3')
            ]
        }
    ];

    return (
        <>
            {/* Hero */}
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20">
                    <img
                        src="https://www.vaf-plombier.fr/wp-content/uploads/2025/09/Depannage-plombier-Nice.webp"
                        alt="Services Plomberie Nice"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('services.hero.title')}</h1>
                    <p className="text-xl text-slate-300 max-w-2xl">
                        {t('services.hero.subtitle')}
                    </p>
                </div>
            </section>

            {/* Services List */}
            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <Card key={index} className="p-8 flex flex-col h-full">
                            <div className="mb-6">{service.icon}</div>
                            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                            <p className="text-slate-600 mb-6 flex-grow">{service.description}</p>
                            <ul className="space-y-2 mb-8">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                                        <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Button variant="outline" className="w-full sm:w-auto self-start" onClick={() => window.location.href = '/contact'}>
                                {t('nav.quote')}
                            </Button>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* CTA */}
            <Section className="bg-slate-50 text-center">
                <h2 className="text-3xl font-bold mb-6">{t('services.cta.title')}</h2>
                <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
                    {t('services.cta.subtitle')}
                </p>
                <Button size="lg" onClick={() => window.location.href = '/contact'}>
                    {t('services.cta.btn')}
                </Button>
            </Section>
        </>
    );
};
