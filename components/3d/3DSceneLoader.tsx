"use client";

import dynamic from "next/dynamic";

// Loading fallback component for 3D scenes
function LoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

/**
 * Lazy-loaded HeroScene component
 * Prevents blocking main thread during initial page load
 * SSR disabled for Three.js compatibility
 */
export const HeroSceneLazy = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <LoadingFallback />,
});

/**
 * Lazy-loaded ContactScene component
  * Prevents blocking main thread during initial page load
 * SSR disabled for Three.js compatibility
 */
export const ContactSceneLazy = dynamic(() => import("./ContactScene"), {
  ssr: false,
  loading: () => <LoadingFallback />,
});
