
// Hero background images for Carbon County Golf Carts - New professional showroom images
export const HERO_BACKGROUND_IMAGES = [
  '/attached_assets/a-photograph-of-a-bright-modern-golf-car_u6D-irm-RomC9mf5uMth3g_a7tYq6ZKR1OnepiIFEfJBg_1753809417446.png',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_sufJKDCRRdSp-eEPty6hVA_a7tYq6ZKR1OnepiIFEfJBg_1753809417447.png',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_sTyTxPqASveZcJBie2Fg0g_a7tYq6ZKR1OnepiIFEfJBg_1753809417447.png',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_G9b7ybQHSTeiN4qyVJ1Kkg_a7tYq6ZKR1OnepiIFEfJBg_1753809417447.png',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_QSNn4HeARLeAI14rpyl8Dw_9xjSwy6eTpy0urOeGOZzFw_1753809417447.png',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_B5oBzd3YRtOsEGxOh5CbJw_9xjSwy6eTpy0urOeGOZzFw_1753809417448.png',
  '/attached_assets/a-photograph-showcasing-a-bright-and-mod_j7clSZ4QQV64UvoXuzkElw_X4G12-7lSBK0VDHDYkTBEA_1753809417448.png',
  '/attached_assets/a-photograph-of-a-bright-and-airy-dealer_Ctb79ev8Rkmz4JiuA8kWzQ_X4G12-7lSBK0VDHDYkTBEA_1753809417448.png',
  '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_7zUe5Lu4Q5y7tCLWthTNUg_X4G12-7lSBK0VDHDYkTBEA_1753809417448.png'
];

/**
 * Get a random hero background image
 * Uses a simple hash of the page path to ensure consistent selection per page
 * but different images across different pages
 */
export function getRandomHeroBackground(seed?: string): string {
  if (seed) {
    // Use seed to ensure consistent selection for the same page
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      const char = seed.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    const index = Math.abs(hash) % HERO_BACKGROUND_IMAGES.length;
    return HERO_BACKGROUND_IMAGES[index];
  }
  
  // Random selection if no seed provided
  const randomIndex = Math.floor(Math.random() * HERO_BACKGROUND_IMAGES.length);
  return HERO_BACKGROUND_IMAGES[randomIndex];
}

/**
 * Get a random background image with CSS gradient overlay
 */
export function getHeroBackgroundStyle(seed?: string): React.CSSProperties {
  const backgroundImage = getRandomHeroBackground(seed);
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.8), rgba(29, 78, 216, 0.8)), url('${backgroundImage}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
}
