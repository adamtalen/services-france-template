import { Section } from '../components/ui/Section';
import { useTranslation } from '../lib/i18n';

export const Legal = () => {
    const { t } = useTranslation();

    return (
        <>
            <section className="bg-slate-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('legal.title')}</h1>
                </div>
            </section>

            <Section>
                <div className="max-w-4xl mx-auto space-y-12">
                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-4">{t('legal.sections.editor')}</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Votre Artisan Français (VAF)<br />
                            2 Rue Antoine Gautier, 06300 Nice<br />
                            SIRET : 980 385 868 00024<br />
                            Email : contact@vaf-plombier.fr<br />
                            Téléphone : 04 22 13 85 44
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-4">{t('legal.sections.hosting')}</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Ce site est hébergé par Vercel Inc.<br />
                            340 S Lemon Ave #4133<br />
                            Walnut, CA 91789<br />
                            USA
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-4">{t('legal.sections.ip')}</h2>
                        <p className="text-slate-600 leading-relaxed">
                            L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle.
                            Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-4">{t('legal.sections.data')}</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Les informations recueillies sur le formulaire de contact sont enregistrées dans un fichier informatisé par VAF pour la gestion de notre clientèle.
                            Elles sont conservées pendant 3 ans et sont destinées au service commercial.
                        </p>
                    </div>
                </div>
            </Section>
        </>
    );
};
