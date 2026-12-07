import { createImageUrlBuilder } from '@sanity/image-url';
import type { ImageLoaderProps } from 'next/image';

const builder = createImageUrlBuilder({
  projectId: 'no50snex',
  dataset: 'production',
});

// Låter Sanitys CDN skala och konvertera bilden i stället för Vercels bildoptimering.
// auto('format') ger AVIF/WebP när webbläsaren klarar det, fit('max') förstorar aldrig.
const sanityImageLoader = ({ src, width, quality }: ImageLoaderProps) =>
  builder
    .image(src)
    .width(width)
    .quality(quality ?? 80)
    .fit('max')
    .auto('format')
    .url();

export default sanityImageLoader;
