import { Academy } from '../components/Academy';
import { Practice } from '../components/Practice';
import { MultiLanguage } from '../components/MultiLanguage';
import type { IndicLanguage } from '../data/keymaps';

interface PageProps {
  setFocusMode: (focused: boolean) => void;
  currentView: 'academy' | 'practice' | 'languages';
  selectedLanguage: IndicLanguage;
  onLanguageChange: (language: IndicLanguage) => void;
}

export default function Page({ setFocusMode, currentView, selectedLanguage, onLanguageChange }: PageProps) {
  if (currentView === 'practice') {
    return <Practice setFocusMode={setFocusMode} />;
  }
  if (currentView === 'languages') {
    return (
      <MultiLanguage
        setFocusMode={setFocusMode}
        selectedLanguage={selectedLanguage}
        onLanguageChange={onLanguageChange}
      />
    );
  }
  return <Academy setFocusMode={setFocusMode} />;
}
