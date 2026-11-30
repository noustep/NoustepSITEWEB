import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Hook to track page changes in Microsoft Clarity for SPA
 * Automatically notifies Clarity when the route changes
 */
export const useClarityPageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    // Check if Clarity is loaded
    if (typeof window !== 'undefined' && window.clarity) {
      // Notify Clarity of the page change
      // Use the full pathname + search + hash for accurate tracking
      const fullPath = `${location.pathname}${location.search}${location.hash}`;
      
      console.log('[Clarity] Page tracked:', fullPath);
      
      // Set the current page in Clarity
      window.clarity('set', 'page', fullPath);
    }
  }, [location.pathname, location.search, location.hash]);
};

// Extend Window interface to include clarity
declare global {
  interface Window {
    clarity?: (action: string, ...args: any[]) => void;
  }
}
