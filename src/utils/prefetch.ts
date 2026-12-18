let prefetched = false;

/**
 * Preloads the Builder route chunk on hover/idle so opening /app feels instant.
 */
export function prefetchBuilderRoute(): void {
  if (prefetched) return;
  prefetched = true;
  void import('../pages/BuilderPage');
}
