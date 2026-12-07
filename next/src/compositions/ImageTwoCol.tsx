import classNames from 'classnames';
import Image from 'next/image';
import sanityImageLoader from '@/sanity/imageLoader';

type TwoColImage = {
  url: string;
  dimensions: { width: number; height: number };
  alt?: string;
  caption?: string;
  showCaption?: boolean;
};

type ImageTwoColProps = {
  imageLeft?: TwoColImage;
  imageRight?: TwoColImage;
  // Gammal gemensam alt-text, reserv för bilder som saknar egen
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

  // Varje figure delar rader med grannen via subgrid: bilderna hamnar i samma rad och blir
  // lika höga även när bara en av dem har bildtext. gap-y-0 så att en tom bildtextrad inte tar plats.
  const renderImage = (image?: TwoColImage) =>
    image?.url && (
      <figure className="row-span-2 grid grid-rows-subgrid gap-y-0">
        <Image
          loader={sanityImageLoader}
          src={image.url}
          alt={image.alt || props.alt || ''}
          width={image.dimensions.width}
          height={image.dimensions.height}
          sizes={SIZES}
          quality={80}
          priority={props.priority}
          className="w-full h-full object-cover"
        />
        {image.showCaption && image.caption && (
          <figcaption className="text-sm md:text-base mt-2 md:mt-3">
            {image.caption}
          </figcaption>
        )}
      </figure>
    );

  return (
    <div className={classes}>
      {renderImage(props.imageLeft)}
      {renderImage(props.imageRight)}
    </div>
  );
};

export default ImageTwoCol;
