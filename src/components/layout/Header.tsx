import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { useTranslation } from '../../lib/i18n';

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { t } = useTranslation();

    const navItems = [
        { label: t('nav.home'), href: '/' },
        { label: t('nav.services'), href: '/services' },
        { label: t('nav.about'), href: '/about' },
        { label: t('nav.contact'), href: '/contact' },
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center space-x-2">
                            <img src="/vaf-logo.png" alt="VAF Plombier Nice" className="h-10 w-auto" />
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-primary leading-none">VAF</span>
                                <span className="hidden sm:inline-block text-sm font-medium text-slate-600 leading-none">Plombier Nice</span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                to={item.href}
                                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Button size="sm" className="gap-2" onClick={() => window.location.href = 'tel:0422138544'}>
                            <Phone className="h-4 w-4" />
                            04 22 13 85 44
                        </Button>
                        <LanguageSwitcher />
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <LanguageSwitcher />
                        <button
                            className="text-slate-600 hover:text-primary"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="md:hidden border-t bg-white">
                    <div className="container mx-auto px-4 py-4 space-y-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                to={item.href}
                                className="block text-base font-medium text-slate-600 hover:text-primary"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Button className="w-full gap-2" onClick={() => window.location.href = 'tel:0422138544'}>
                            <Phone className="h-4 w-4" />
                            04 22 13 85 44
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
};
