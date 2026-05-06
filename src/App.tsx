import { useState } from 'react';
import { Layout } from './app/layout';
import Page from './app/page';
import type { IndicLanguage } from './data/keymaps';

function App() {
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [currentView, setCurrentView] = useState<'academy' | 'practice' | 'languages'>('academy');
  const [selectedLanguage, setSelectedLanguage] = useState<IndicLanguage>('hindi');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('typemaster_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('typemaster_theme', next);
      return next;
    });
  };

  return (
    <Layout
      isFocusMode={isFocusMode}
      currentView={currentView}
      onNavigate={setCurrentView}
      selectedLanguage={selectedLanguage}
      onLanguageChange={setSelectedLanguage}
      theme={theme}
      onToggleTheme={toggleTheme}
    >
      <Page
        setFocusMode={setIsFocusMode}
        currentView={currentView}
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
      />
    </Layout>
  );
}

export default App;

