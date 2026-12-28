import { useEffect, useState } from 'react';

/** Links get mangled when they are shared: a stray "%" must not take the page down. */
function readHash() {
  const raw = location.hash.slice(1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/** Current location hash without the leading '#'. */
export function useHash() {
  const [hash, setHash] = useState(readHash);
  useEffect(() => {
    const on = () => setHash(readHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash;
}

/** Replace the hash without adding a history entry or jumping the page. */
export function setHashQuietly(value: string) {
  const url = value ? `#${value}` : location.pathname + location.search;
  history.replaceState(null, '', url);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

export function shareUrl(hash: string) {
  return `${location.origin}${location.pathname}#${hash}`;
}

/** Share through the phone's share sheet when available, otherwise copy the link. */
export async function shareLink(title: string, hash: string): Promise<'shared' | 'copied' | 'failed'> {
  const url = shareUrl(hash);
  try {
    if (navigator.share) {
      await navigator.share({ title, url });
      return 'shared';
    }
    await navigator.clipboard.writeText(url);
    return 'copied';
  } catch {
    return 'failed';
  }
}
