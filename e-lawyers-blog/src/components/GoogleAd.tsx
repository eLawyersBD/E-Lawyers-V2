import { useEffect, useState, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export const GoogleAd = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!insRef.current) return;

    // Check if this specific element has already been processed
    if (insRef.current.getAttribute('data-adsbygoogle-status') === 'done') {
      return;
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      
      // Watch for ad status changes
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'attributes' && mutation.attributeName === 'data-ad-status') {
            const status = insRef.current?.getAttribute('data-ad-status');
            if (status === 'filled') {
              setIsLoaded(true);
            }
          }
        });
      });

      observer.observe(insRef.current, { attributes: true });

      return () => observer.disconnect();
    } catch (e: any) {
      // Ignore the specific "All 'ins' elements..." error as it's often benign in React dev mode
      if (e?.message?.includes("All 'ins' elements")) {
        return;
      }
      console.error("AdSense error:", e);
    }
  }, []);

  return (
    <div className={`my-8 flex justify-center ${isLoaded ? '' : 'hidden'}`}>
      <ins ref={insRef} className="adsbygoogle"
           style={{ display: 'inline-block', width: '728px', height: '90px' }}
           data-ad-client="ca-pub-9600817582555941"
           data-ad-slot="9296527438"></ins>
    </div>
  );
};
