import { useState } from 'react';
import { Modal, Button, Group } from '@mantine/core';
import { useDisclosure, useHotkeys } from '@mantine/hooks';
import './ContentImage.css';

export function ContentImage({
  src,
  alt,
  align = 'center',
  size = 'md',
  caption,
  images,
  children,
}) {
  const [opened, { open, close }] = useDisclosure(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullSize, setIsFullSize] = useState(false);

  const items =
    images && images.length > 0
      ? images
      : [{ src, alt, caption: children ?? caption }];

  const isGallery = items.length > 1;
  const previewItem = items[0];
  const currentItem = items[activeIndex] || previewItem;

  const handleOpen = () => {
    setActiveIndex(0);
    setIsFullSize(false);
    open();
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    setIsFullSize(false);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    setIsFullSize(false);
  };

  useHotkeys(
    opened && isGallery
      ? [
          ['ArrowLeft', handlePrev],
          ['ArrowRight', handleNext],
        ]
      : []
  );

  return (
    <>
      <figure className={`content-image content-image--${align} content-image--${size}`}>
        <button
          type="button"
          className="content-image__trigger"
          onClick={handleOpen}
          aria-label={
            isGallery
              ? `Open image gallery (${items.length} images): ${previewItem.alt}`
              : `Enlarge image: ${previewItem.alt}`
          }
        >
          <img
            src={previewItem.src}
            alt={previewItem.alt}
            className="content-image__img"
          />
          {isGallery && (
            <span className="content-image__badge">
              1 / {items.length} • Click to view gallery
            </span>
          )}
        </button>

        {previewItem.caption && (
          <figcaption className="content-image__caption">
            {previewItem.caption}
          </figcaption>
        )}
      </figure>

      <Modal
        opened={opened}
        onClose={close}
        size="90%"
        centered
        title={currentItem.alt}
      >
        <div
          className={`content-image-modal__stage ${
            isFullSize ? 'content-image-modal__stage--full' : ''
          }`}
        >
          <img
            src={currentItem.src}
            alt={currentItem.alt}
            onClick={() => setIsFullSize((prev) => !prev)}
            className={`content-image-modal__img ${
              isFullSize ? 'content-image-modal__img--full' : ''
            }`}
          />
        </div>

        {currentItem.caption && (
          <p className="content-image-modal__caption">{currentItem.caption}</p>
        )}

        <div className="content-image-modal__controls">
          <Group justify="space-between" align="center">
            {isGallery ? (
              <Button variant="default" size="xs" onClick={handlePrev}>
                ← Previous
              </Button>
            ) : (
              <div />
            )}

            <Group gap="sm">
              {isGallery && (
                <span className="content-image-modal__counter">
                  Image {activeIndex + 1} of {items.length}
                </span>
              )}
              <Button
                variant="default"
                size="xs"
                onClick={() => setIsFullSize((prev) => !prev)}
              >
                {isFullSize ? 'Fit to Screen' : 'Full Size (100%)'}
              </Button>
            </Group>

            {isGallery ? (
              <Button variant="default" size="xs" onClick={handleNext}>
                Next →
              </Button>
            ) : (
              <div />
            )}
          </Group>
        </div>
      </Modal>
    </>
  );
}