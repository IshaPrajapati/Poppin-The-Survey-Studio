const EXTRA_FONTS_ID = 'poppin-builder-fonts';
const EXTRA_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,400..700;1,400..700&family=Merriweather:ital,wght@0,400;0,700;1,400;1,700&family=Montserrat:ital,wght@0,400..700;1,400..700&family=Nunito:ital,wght@0,400..700;1,400..700&family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Roboto:ital,wght@0,400;0,500;0,700;1,400;1,700&family=Source+Code+Pro:ital,wght@0,400..700;1,400..700&family=Space+Grotesk:wght@400;500;600;700&display=swap';

let loaded = false;

/**
 * Lazily injects secondary preview/builder Google Fonts after first paint so
 * initial landing load only blocks on the 3 core editorial fonts.
 */
export function loadBuilderFonts(): void {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  if (document.getElementById(EXTRA_FONTS_ID)) return;
  const link = document.createElement('link');
  link.id = EXTRA_FONTS_ID;
  link.rel = 'stylesheet';
  link.href = EXTRA_FONTS_HREF;
  document.head.appendChild(link);
}
