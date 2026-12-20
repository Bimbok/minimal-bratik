"use client";

import React, { useEffect, useState } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Maximize2,
} from "lucide-react";
import { GALLERY_IMAGES, GalleryImage, SITE_URL } from "../lib/gallery-data";
import { audioEngine } from "../lib/audio";
import { Section, SectionHeader, Card, Badge, Modal, Button, LinkButton } from "./ui";

const GRID_SPAN: Record<string, string> = {
  "developer-portrait": "md:col-span-4",
  "keynote-speaker": "md:col-span-8",
  "stage-presentation": "md:col-span-8",
  "outdoor-portrait": "md:col-span-4",
};

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeImage: GalleryImage | null =
    selectedIndex !== null ? GALLERY_IMAGES[selectedIndex] : null;

  // Arrow key navigation when lightbox is open (Escape & scroll lock handled by <Modal>)
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        audioEngine.playKeyClick("down");
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
        );
      } else if (e.key === "ArrowLeft") {
        audioEngine.playKeyClick("down");
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const openPhoto = (idx: number) => {
    audioEngine.playKeyClick("enter");
    setSelectedIndex(idx);
  };

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
    );
  };

  return (
    <Section
      id="gallery"
      className="space-y-5"
      itemScope
      itemType="https://schema.org/ImageGallery"
    >
      <SectionHeader
        title="Gallery"
        icon={<Camera className="w-5 h-5 text-neutral-300" />}
        badge={`${GALLERY_IMAGES.length} Photos`}
        subtitle="Portraits, keynotes & talks — click any photo to expand"
      />
      <meta itemProp="name" content="Bratik Mukherjee (Bimbok) — Photo Gallery" />
      <meta
        itemProp="description"
        content="Official photo gallery of Bratik Mukherjee (Bimbok) featuring developer portraits, keynote talks, and stage presentations in Kolkata and West Bengal, India."
      />
      <meta itemProp="url" content={`${SITE_URL}/#gallery`} />

      {/* Editorial Bento Photo Grid (Always rendered in HTML for SEO indexing) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4">
        {GALLERY_IMAGES.map((photo, idx) => (
          <Card
            key={photo.id}
            variant="interactive"
            className={`${GRID_SPAN[photo.id] || "md:col-span-6"} relative bg-neutral-950 cursor-pointer`}
            onClick={() => openPhoto(idx)}
          >
            <figure
              itemProp="associatedMedia"
              itemScope
              itemType="https://schema.org/ImageObject"
              className="relative w-full h-72 sm:h-80 md:h-[310px] overflow-hidden"
            >
              <meta itemProp="url" content={`${SITE_URL}${photo.src}`} />
              <meta itemProp="contentUrl" content={`${SITE_URL}${photo.src}`} />
              <meta itemProp="name" content={`Bratik Mukherjee (Bimbok) - ${photo.title}`} />
              <meta itemProp="description" content={photo.description} />
              <meta itemProp="width" content={String(photo.width)} />
              <meta itemProp="height" content={String(photo.height)} />
              <meta itemProp="contentLocation" content={photo.location} />
              <div itemProp="author" itemScope itemType="https://schema.org/Person" className="hidden">
                <meta itemProp="name" content="Bratik Mukherjee" />
                <meta itemProp="alternateName" content="Bimbok" />
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                title={`Bratik Mukherjee (Bimbok) — ${photo.title}`}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover ${photo.objectPosition} group-hover:scale-105 transition-transform duration-500 ease-out`}
              />

              {/* Subtle Bottom Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

              {/* Category Pill */}
              <Badge
                variant="subtle"
                className="absolute top-3 left-3 bg-black/70 backdrop-blur-md border-neutral-700/70 text-neutral-200 uppercase tracking-wider"
              >
                {photo.category}
              </Badge>

              {/* Expand Hint Icon */}
              <span className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-neutral-700/70 text-neutral-300 opacity-80 group-hover:opacity-100 group-hover:text-white group-hover:scale-110 transition-all">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>

              {/* Visible Semantic Caption */}
              <figcaption
                itemProp="caption"
                className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-4 text-left"
              >
                <div className="text-sm font-bold text-white font-sans leading-snug">
                  {photo.title}
                </div>
                <div className="text-[11px] text-neutral-300 font-sans mt-0.5 line-clamp-1">
                  {photo.caption}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-neutral-400 font-mono mt-1">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>{photo.location}</span>
                </div>
              </figcaption>
            </figure>
          </Card>
        ))}
      </div>

      {/* Fullscreen Lightbox powered by reusable <Modal> */}
      <Modal
        isOpen={Boolean(activeImage)}
        onClose={() => setSelectedIndex(null)}
        maxWidth="4xl"
        icon={
          activeImage && (
            <Badge variant="subtle" className="uppercase">
              {activeImage.category}
            </Badge>
          )
        }
        title={
          activeImage && selectedIndex !== null ? (
            <span className="flex items-center gap-2">
              <span className="truncate">{activeImage.title}</span>
              <span className="text-neutral-500 font-mono text-[11px] font-normal shrink-0">
                {selectedIndex + 1} / {GALLERY_IMAGES.length}
              </span>
            </span>
          ) : null
        }
        headerActions={
          activeImage && (
            <LinkButton
              href={activeImage.src}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <span>Open Original</span>
              <ExternalLink className="w-3 h-3" />
            </LinkButton>
          )
        }
        bodyClassName="p-2 sm:p-4 bg-black flex items-center justify-center relative overflow-hidden"
        footer={
          activeImage && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
              <p className="text-xs text-neutral-300 font-sans">
                {activeImage.caption}
              </p>
              <div className="flex items-center gap-3 text-[10px] text-neutral-500 font-mono shrink-0">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {activeImage.location}
                </span>
                <span className="hidden sm:inline">← / → navigate · ESC close</span>
              </div>
            </div>
          )
        }
      >
        {activeImage && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              className="max-h-[68vh] w-auto max-w-full object-contain rounded-lg"
            />

            <Button
              variant="outline"
              size="icon"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/75 hover:bg-neutral-900 border-neutral-700/80 text-white shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/75 hover:bg-neutral-900 border-neutral-700/80 text-white shadow-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </>
        )}
      </Modal>
    </Section>
  );
};
