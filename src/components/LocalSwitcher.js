'use client';

import { usePathname, useRouter } from '@/i18n/routing';
import { useParams } from 'next/navigation';
import { useState } from 'react';

export default function LocalSwitcher({ defaultValue = 'en' }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  // flags + names for your locales
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  ];

  const [active, setActive] = useState(false);
  const [selected, setSelected] = useState(
    languages.find(lang => lang.code === defaultValue) || languages[0]
  );

  const handleSelect = lang => {
    setSelected(lang);
    setActive(false);
    // locale change with next-intl
    router.replace({ pathname, params }, { locale: lang.code });
  };

  return (
    <div className={`select-menu ${active ? 'active' : ''}`}>
      {/* Button (show selected flag) */}
      <button
        type="button"
        className="nav-item search-icon"
        onClick={() => setActive(!active)}
      >
        {selected.flag}
      </button>

      {/* Options */}
      <ul className="options">
        {languages.map((opt, index) => (
          <li
            key={index}
            className={`option ${selected.code === opt.code ? 'active' : ''}`}
            onClick={() => handleSelect(opt)}
          >
            <span className="emoji">{opt.flag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
