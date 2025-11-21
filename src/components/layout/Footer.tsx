import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useTranslation } from '../../lib/i18n';

export const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="bg-primary text-slate-300">
            <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white">VAF</h3>
                        <p className="text-sm leading-relaxed">
                            {t('footer.brand_desc')}
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">{t('footer.services_title')}</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/services" className="hover:text-white transition-colors">{t('services.items.repair.title')}</Link></li>
                            <li><Link to="/services" className="hover:text-white transition-colors">{t('services.items.heating.title')}</Link></li>
                            <li><Link to="/services" className="hover:text-white transition-colors">{t('services.items.leak.title')}</Link></li>
                            <li><Link to="/services" className="hover:text-white transition-colors">{t('services.items.reno.title')}</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">{t('footer.contact_title')}</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-secondary" />
                                <span>04 22 13 85 44</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-secondary" />
                                <span>contact@vaf-plombier.fr</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-secondary" />
                                <span>2 Rue Antoine Gautier, 06300 Nice</span>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">{t('footer.legal_title')}</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/legal" className="hover:text-white transition-colors">{t('footer.legal_mentions')}</Link></li>
                            <li><Link to="/legal" className="hover:text-white transition-colors">{t('footer.privacy')}</Link></li>
                            <li><Link to="/legal" className="hover:text-white transition-colors">{t('footer.terms')}</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs">
                    <p>&copy; {new Date().getFullYear()} Votre Artisan Français. {t('footer.rights')}</p>
                </div>
            </div>
        </footer>
    );
};
