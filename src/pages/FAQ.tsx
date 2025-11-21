import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../components/ui/Section';
import { useTranslation } from '../lib/i18n';

export const FAQ = () => {
    const { t } = useTranslation();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: t('faq.questions.q1'),
            answer: t('faq.questions.a1')
        },
        {
            question: t('faq.questions.q2'),
            answer: t('faq.questions.a2')
        },
        {
            question: t('faq.questions.q3'),
            answer: t('faq.questions.a3')
        },
        {
            question: t('faq.questions.q4'),
            answer: t('faq.questions.a4')
        }
    ];

    return (
        <>
            {/* Hero */}
            <section className="bg-slate-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('faq.hero.title')}</h1>
                    <p className="text-xl text-slate-300 max-w-2xl">
                        {t('faq.hero.subtitle')}
                    </p>
                </div>
            </section>

            <Section>
                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-slate-200 rounded-lg overflow-hidden"
                        >
                            <button
                                className="w-full flex items-center justify-between p-6 bg-white hover:bg-slate-50 transition-colors text-left"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="font-bold text-lg text-slate-800">{faq.question}</span>
                                {openIndex === index ? (
                                    <Minus className="w-5 h-5 text-primary flex-shrink-0" />
                                ) : (
                                    <Plus className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                )}
                            </button>

                            {openIndex === index && (
                                <div className="p-6 bg-slate-50 border-t border-slate-100 text-slate-600 leading-relaxed">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </Section>
        </>
    );
};
