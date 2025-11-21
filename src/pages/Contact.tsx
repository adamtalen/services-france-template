import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { useTranslation } from '../lib/i18n';

export const Contact = () => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: 'depannage',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock submission
        alert(t('contact.form.success'));
        setFormData({ name: '', email: '', phone: '', service: 'depannage', message: '' });
    };

    return (
        <>
            {/* Hero */}
            <section className="bg-slate-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('contact.hero.title')}</h1>
                    <p className="text-xl text-slate-300 max-w-2xl">
                        {t('contact.hero.subtitle')}
                    </p>
                </div>
            </section>

            <Section>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div>
                        <img src="/vaf-logo.png" alt="VAF Plombier Nice" className="h-16 mb-6" />
                        <h2 className="text-3xl font-bold text-primary mb-8">{t('contact.info.title')}</h2>

                        <div className="space-y-8 mb-12">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Phone className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{t('contact.info.phone_label')}</h3>
                                    <p className="text-slate-600 mb-2">{t('contact.info.phone_desc')}</p>
                                    <a href="tel:0422138544" className="text-xl font-bold text-secondary hover:underline">
                                        04 22 13 85 44
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Mail className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{t('contact.info.email_label')}</h3>
                                    <p className="text-slate-600 mb-2">{t('contact.info.email_desc')}</p>
                                    <a href="mailto:contact@vaf-plombier.fr" className="text-lg font-medium text-primary hover:underline">
                                        contact@vaf-plombier.fr
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{t('contact.info.address_label')}</h3>
                                    <p className="text-slate-600">
                                        2 Rue Antoine Gautier<br />
                                        06300 Nice
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Google Maps Button */}
                        <div className="mb-6">
                            <Button
                                className="w-full bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors py-6"
                                onClick={() => window.open('https://maps.app.goo.gl/g2SeX3FMRuCn8Quc9', '_blank')}
                            >
                                <MapPin className="w-5 h-5 mr-2" />
                                {t('contact.info.google_maps_btn')}
                            </Button>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-slate-100 rounded-lg h-64 w-full flex items-center justify-center text-slate-400 overflow-hidden">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.373538866634!2d7.280150212318056!3d43.69866575715766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12cddb6f5ade93f9%3A0x5e4d7f84078dfa04!2s2%20Rue%20Antoine%20Gautier%2C%2006300%20Nice!5e0!3m2!1sen!2sfr!4v1716300000000!5m2!1sen!2sfr"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <Card className="p-8">
                        <h2 className="text-2xl font-bold text-primary mb-6">{t('contact.form.title')}</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.name')}</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.email')}</label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.phone')}</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        required
                                        className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.service')}</label>
                                <select
                                    id="service"
                                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                                    value={formData.service}
                                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                >
                                    <option value="depannage">{t('contact.form.options.repair')}</option>
                                    <option value="installation">{t('contact.form.options.install')}</option>
                                    <option value="entretien">{t('contact.form.options.maintenance')}</option>
                                    <option value="autre">{t('contact.form.options.other')}</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">{t('contact.form.message')}</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    required
                                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                ></textarea>
                            </div>

                            <Button type="submit" className="w-full">
                                {t('contact.form.submit')}
                            </Button>
                        </form>
                    </Card>
                </div>
            </Section>
        </>
    );
};
