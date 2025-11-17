import { useTranslation } from 'react-i18next';

interface PageHeaderProps {
  titleKey: string;
  subtitleKey: string;
  backgroundImage?: string;
}

export default function PageHeader({ titleKey, subtitleKey, backgroundImage }: PageHeaderProps) {
  const { t } = useTranslation();

  return (
    <div className="relative h-96 flex items-center justify-center mt-16 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: backgroundImage 
            ? `url(${backgroundImage})` 
            : 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-purple-900/70" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          {t(titleKey)}
        </h1>
        <p className="text-xl md:text-2xl text-white/90">
          {t(subtitleKey)}
        </p>
      </div>
    </div>
  );
}