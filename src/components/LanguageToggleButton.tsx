import { Languages, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface LanguageToggleButtonProps {
  /** Variante de style : 'light' pour fond clair, 'dark' pour fond sombre */
  variant?: 'light' | 'dark';
  className?: string;
  /** Masque le libellé de la langue en mobile (icône seule) */
  hideLabelOnMobile?: boolean;
}

type Lang = 'fr' | 'en' | 'es' | 'pt' | 'de' | 'it';

const LANG_LABELS: Record<Lang, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
  pt: 'Português',
  de: 'Deutsch',
  it: 'Italiano',
};

/**
 * Menu déroulant pour basculer entre les langues FR/EN/ES
 */
export const LanguageToggleButton = ({
  variant = 'light',
  className = '',
  hideLabelOnMobile = false
}: LanguageToggleButtonProps) => {
  const { language, setLanguage } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex items-center gap-2 text-base font-medium transition-colors hover:opacity-70",
            variant === 'dark'
              ? "text-white/80"
              : "text-muted-foreground",
            className
          )}
        >
          <Languages className="h-5 w-5" />
          <span className={hideLabelOnMobile ? "hidden md:inline" : undefined}>{LANG_LABELS[language as Lang]}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        {(Object.keys(LANG_LABELS) as Lang[]).map((lang) => (
          <DropdownMenuItem
            key={lang}
            onClick={() => setLanguage(lang)}
            className="cursor-pointer justify-between"
          >
            <span>{LANG_LABELS[lang]}</span>
            {language === lang && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
