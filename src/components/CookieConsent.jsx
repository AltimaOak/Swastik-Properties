import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';

const STORAGE_KEY = 'swastik_cookie_consent';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const saveChoice = (choice) => {
    localStorage.setItem(STORAGE_KEY, choice);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:w-96 z-[60] bg-white border border-zinc-100 border-t-4 border-t-secondary rounded-2xl shadow-xl p-5"
    >
      <div className="flex items-center gap-2 mb-2">
        <Cookie size={18} className="text-secondary" />
        <h4 className="text-base font-bold text-zinc-900">Cookies on Swastik</h4>
      </div>

      <p className="text-sm text-zinc-600 leading-relaxed">
        We use cookies to improve browsing, show ads through Google AdSense and measure traffic.{' '}
        <Link to="/privacy-policy" className="underline text-secondary">
          Privacy Policy
        </Link>
      </p>

      <div className="flex justify-end gap-2 mt-4 text-sm font-semibold">
        <button
          onClick={() => saveChoice('declined')}
          className="px-5 py-2 rounded-full border border-zinc-300 text-zinc-700 hover:bg-zinc-100 transition-colors"
        >
          Decline
        </button>
        <button
          onClick={() => saveChoice('accepted')}
          className="px-5 py-2 rounded-full border border-secondary bg-secondary text-white hover:bg-red-900 transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;