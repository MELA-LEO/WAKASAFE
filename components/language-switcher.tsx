'use client';

import { useLanguage } from '@/lib/context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-2"
        >
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline text-sm font-medium">
            {language === 'en' && 'EN'}
            {language === 'ig' && 'IG'}
            {language === 'pid' && 'PID'}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setLanguage('en')}>
          {t('language.english')}
          {language === 'en' && ' ✓'}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('ig')}>
          {t('language.igbo')}
          {language === 'ig' && ' ✓'}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('pid')}>
          {t('language.pidgin')}
          {language === 'pid' && ' ✓'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
