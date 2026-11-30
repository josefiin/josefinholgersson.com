import classNames from 'classnames';
import Image from 'next/image';
import sanityImageLoader from '@/sanity/imageLoader';

type ImageTwoColProps = {
  imageLeft?: { url: string; dimensions: { width: number; height: number } };
  imageRight?: { url: string; dimensions: { width: number; height: number } };
  alt?: string;
  priority?: boolean;
  className?: string;
};

// En kolumn på mobil, två från md: halva innehållsbredden minus marginal och 20px gap
const SIZES =
  '(min-width: 1808px) 854px, (min-width: 768px) calc(50vw - 50px), calc(100vw - 32px)';

const ImageTwoCol = (props: ImageTwoColProps) => {
  const classes = classNames(
    'w-full grid grid-cols-1 md:grid-cols-2 gap-5',
    props.className,
  );

  return (
    <div className={classes}>
      {props.imageLeft?.url && (
        <Image
          loader={sanityImageLoader}
          src={props.imageLeft.url}
          alt={props.alt || ''}
          width={props.imageLeft.dimensions.width}
          height={props.imageLeft.dimensions.height}
          sizes={SIZES}
          quality={80}
          priority={props.priority}
          className="w-full h-full object-cover"
        />
      )}
      {props.imageRight?.url && (
        <Image
          loader={sanityImageLoader}
          src={props.imageRight.url}
          alt={props.alt || ''}
          width={props.imageRight.dimensions.width}
          height={props.imageRight.dimensions.height}
          sizes={SIZES}
          quality={80}
          priority={props.priority}
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
};

export default ImageTwoCol;
