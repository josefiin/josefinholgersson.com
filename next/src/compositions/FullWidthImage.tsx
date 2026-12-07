import classNames from 'classnames';
import Image from 'next/image';
import sanityImageLoader from '@/sanity/imageLoader';

type FullWidthImageProps = {
  imageSrc: string;
  altText: string;
  imgWidth: number;
  imgHeight: number;
  caption?: string;
  showCaption?: boolean;
  priority?: boolean;
  className?: string;
};

// Matchar layouten: max 1728px innehåll, sidmarginal 16px på mobil och 40px från md
const SIZES =
  '(min-width: 1808px) 1728px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 32px)';

const FullWidthImage = (props: FullWidthImageProps) => {
  const classes = classNames('w-full mb-sm', props.className);

  return (
    <figure className={classes}>
      <Image
        loader={sanityImageLoader}
        src={props.imageSrc}
        alt={props.altText}
        width={props.imgWidth}
        height={props.imgHeight}
        sizes={SIZES}
        quality={80}
        priority={props.priority}
        className="w-full"
      />
      {props.showCaption && props.caption && (
        <figcaption className="text-sm md:text-base mt-2 md:mt-3">
          {props.caption}
        </figcaption>
      )}
    </figure>
  );
};

export default FullWidthImage;
