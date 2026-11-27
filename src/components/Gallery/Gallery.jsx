import { useState } from 'react';

import arrowLeft from '../../assets/icons/arrow-left.svg';
import arrowRight from '../../assets/icons/arrow-right.svg';
import { toCssSize } from '../../utils/format.js';
import './Gallery.css';

/**
 * images: [{ src }]
 * width / height: tamanho máximo do slide, em pixels
 * radius: arredondamento das imagens (ex.: "4px")
 * showThumbs: exibe as miniaturas
 */
function Gallery({ images, className = '', width, height, radius, showThumbs = false }) {
  const [current, setCurrent] = useState(0);
  const isFirst = current === 0;
  const isLast = current === images.length - 1;

  // Com largura e altura, a proporção é mantida em telas menores.
  const ratio = parseFloat(width) / parseFloat(height);
  const frameStyle = {
    maxWidth: toCssSize(width),
    borderRadius: radius,
    ...(ratio ? { aspectRatio: ratio } : { height: toCssSize(height) }),
  };

  return (
    <div className={`gallery ${className}`}>
      <div className="gallery__frame" style={frameStyle}>
        {/* Todas as imagens ficam lado a lado; mover o trilho cria o efeito de deslizar. */}
        <div className="gallery__track" style={{ transform: `translateX(-${current * 100}%)` }}>
          {images.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={`Imagem ${index + 1} de ${images.length}`}
              aria-hidden={index !== current}
              style={{ borderRadius: radius }}
            />
          ))}
        </div>

        <button
          type="button"
          className="gallery__arrow gallery__arrow--left"
          onClick={() => setCurrent(current - 1)}
          disabled={isFirst}
          aria-label="Imagem anterior"
        >
          <img src={arrowLeft} alt="" />
        </button>
        <button
          type="button"
          className="gallery__arrow gallery__arrow--right"
          onClick={() => setCurrent(current + 1)}
          disabled={isLast}
          aria-label="Próxima imagem"
        >
          <img src={arrowRight} alt="" />
        </button>
      </div>

      {showThumbs && (
        <ul className="gallery__thumbs" style={{ maxWidth: toCssSize(width) }}>
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                className={index === current ? 'gallery__thumb is-selected' : 'gallery__thumb'}
                style={{ borderRadius: radius }}
                onClick={() => setCurrent(index)}
                aria-label={`Ver imagem ${index + 1}`}
                aria-pressed={index === current}
              >
                <img src={image.src} alt="" style={{ borderRadius: radius }} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Gallery;
