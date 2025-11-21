import { Check, Award, Users, ThumbsUp } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { useTranslation } from '../lib/i18n';

export const About = () => {
    const { t } = useTranslation();

    return (
        <>
            {/* Hero */}
            <section className="bg-slate-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('about.hero.title')}</h1>
                    <p className="text-xl text-slate-300 max-w-2xl">
                        {t('about.hero.subtitle')}
                    </p>
                </div>
            </section>

            {/* Story & Values */}
            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-primary mb-6">{t('about.history.title')}</h2>
                        <div className="space-y-4 text-slate-600 leading-relaxed">
                            <p>{t('about.history.p1')}</p>
                            <p>{t('about.history.p2')}</p>
                            <p>{t('about.history.p3')}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Card className="p-6 text-center">
                            <Award className="w-10 h-10 text-secondary mx-auto mb-4" />
                            <div className="text-3xl font-bold text-primary mb-1">Nice</div>
                            <div className="text-sm text-slate-500">{t('about.stats.area')}</div>
                        </Card>
                        <Card className="p-6 text-center">
                            <Users className="w-10 h-10 text-secondary mx-auto mb-4" />
                            <div className="text-3xl font-bold text-primary mb-1">24/7</div>
                            <div className="text-sm text-slate-500">{t('about.stats.availability')}</div>
                        </Card>
                        <Card className="p-6 text-center">
                            <Check className="w-10 h-10 text-secondary mx-auto mb-4" />
                            <div className="text-3xl font-bold text-primary mb-1">100%</div>
                            <div className="text-sm text-slate-500">{t('about.stats.guarantee')}</div>
                        </Card>
                        <Card className="p-6 text-center">
                            <ThumbsUp className="w-10 h-10 text-secondary mx-auto mb-4" />
                            <div className="text-3xl font-bold text-primary mb-1">5.0</div>
                            <div className="text-sm text-slate-500">{t('about.stats.reviews')}</div>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* Team Image */}
            <Section className="bg-slate-50">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-primary mb-4">{t('about.team.title')}</h2>
                    <p className="text-slate-600">
                        {t('about.team.subtitle')}
                    </p>
                </div>
                <div className="max-w-4xl mx-auto">
                    <img
                        src="https://www.vaf-plombier.fr/wp-content/uploads/2025/09/Plombier-Nice-fiable.webp"
                        alt="Equipe Plombier Nice"
                        className="rounded-xl shadow-2xl w-full h-auto"
                    />
                </div>
            </Section>
        </>
    );
};
