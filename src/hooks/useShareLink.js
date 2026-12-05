import { useState, useCallback, useMemo } from 'react';
import { SITE_CONFIG } from '../data/showroomData';

/**
 * Provides cross-platform showroom sharing links (LinkedIn, X, Email),
 * clipboard copy state, and native Web Share API invocation.
 */
export function useShareLink() {
  const [copied, setCopied] = useState(false);

  const shareUrl = SITE_CONFIG.canonicalUrl;
  const shareTitle = `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`;
  const shareText =
    'Discover Lishishi Showroom in Seoul — elite contemporary luxury fashion representation, wholesale distribution, and South Korean market expansion.';

  const shareTargets = useMemo(() => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(shareTitle);
    const encodedText = encodeURIComponent(`${shareTitle}\n${shareText}`);

    return {
      linkedInShare: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      xShare: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      emailShare: `mailto:?subject=${encodedTitle}&body=${encodedText}%0A%0A${encodedUrl}`,
    };
  }, [shareUrl, shareTitle, shareText]);

  const copyShowroomLink = useCallback(async () => {
    if (typeof navigator === 'undefined') return false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const input = document.createElement('input');
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
      return true;
    } catch {
      return false;
    }
  }, [shareUrl]);

  const triggerNativeShare = useCallback(async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        return true;
      } catch {
        return false;
      }
    }
    return copyShowroomLink();
  }, [shareTitle, shareText, shareUrl, copyShowroomLink]);

  return {
    shareUrl,
    shareTargets,
    copied,
    copyShowroomLink,
    triggerNativeShare,
  };
}
