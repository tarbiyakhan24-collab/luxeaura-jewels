export const truncate = (str, len = 80) =>
  str && str.length > len ? str.slice(0, len) + '...' : str;

export const getImageUrl = (img) => {
  if (!img) return 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800';
  if (img.startsWith('http')) return img;
  return `/uploads/${img}`;
};

export const slugify = (str) =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const CATEGORIES = ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Watches', 'Pendants', 'Sets'];

export const SORT_OPTIONS = [
  { value: '-createdAt', label: 'Newest First' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
  { value: '-rating', label: 'Top Rated' },
  { value: '-numReviews', label: 'Most Reviewed' },
];
