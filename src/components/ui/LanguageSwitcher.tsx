import { useTranslation } from '../../lib/i18n';
import { Button } from './Button';

export const LanguageSwitcher = () => {
    const { language, setLanguage } = useTranslation();

    return (
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            <Button
                variant={language === 'fr' ? 'primary' : 'ghost'}
                size="sm"
                className={`px-2 py-1 h-auto text-xs ${language === 'fr' ? 'shadow-sm' : 'text-slate-500'}`}
                onClick={() => setLanguage('fr')}
            >
                FR
            </Button>
            <Button
                variant={language === 'en' ? 'primary' : 'ghost'}
                size="sm"
                className={`px-2 py-1 h-auto text-xs ${language === 'en' ? 'shadow-sm' : 'text-slate-500'}`}
                onClick={() => setLanguage('en')}
            >
                EN
            </Button>
        </div>
    );
};
