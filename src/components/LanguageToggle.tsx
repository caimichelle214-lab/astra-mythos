import { useLanguage } from '../i18n/LanguageContext';

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className = '' }: LanguageToggleProps) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`language-toggle ${className}`.trim()}
      role="group"
      aria-label="Language / 语言"
    >
      <button
        type="button"
        className={language === 'en' ? 'is-active' : ''}
        aria-pressed={language === 'en'}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
      <button
        type="button"
        className={language === 'zh-Hans' ? 'is-active' : ''}
        aria-pressed={language === 'zh-Hans'}
        onClick={() => setLanguage('zh-Hans')}
      >
        中文
      </button>
    </div>
  );
}
