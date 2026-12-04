import { useEffect, useState } from 'react';

export const checkIsInvitation = (): boolean => {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = window.location.search.toLowerCase();
  return (
    path.includes('invitation') ||
    hash.includes('invitation') ||
    search.includes('invitation')
  );
};

export const useIsInvitation = (): boolean => {
  const [isInvitation, setIsInvitation] = useState<boolean>(checkIsInvitation);

  useEffect(() => {
    const handleUrlChange = () => {
      setIsInvitation(checkIsInvitation());
    };

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  return isInvitation;
};
