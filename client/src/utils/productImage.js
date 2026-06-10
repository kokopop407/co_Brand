const IMAGE_FALLBACKS = {
  'premium colombian blend': '/products/colombian-blend.jpg',
  'ethiopian yirgacheffe': '/products/yirgacheffe.jpg',
  'italian roast ground': '/products/italian-roast.jpg',
  'cold brew concentrate': '/products/cold-brew.jpg',
  'vanilla cream flavored': '/products/colombian-blend.jpg',
  'decaf swiss water process': '/products/yirgacheffe.jpg',
  'dark roast espresso beans': '/products/italian-roast.jpg',
  'single origin sumatra': '/products/cold-brew.jpg',
};

export const getProductImage = (product) => {
  if (!product) return '';

  const remoteImage = product.imageUrl || '';
  if (remoteImage.startsWith('/products/')) {
    return remoteImage;
  }

  return IMAGE_FALLBACKS[product.name?.toLowerCase()] || remoteImage;
};

export const getProductImageFallback = (name) =>
  IMAGE_FALLBACKS[name?.toLowerCase()] || '';
