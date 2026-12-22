"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useModalLenis } from "../lib/use-modal-lenis";
import { useThemeContext } from "../lib/theme-context";
import { PORTFOLIO_DATA, CertificationItem } from "../lib/portfolio-data";
import { Award, X, ExternalLink, Calendar, CheckCircle2, Maximize2 } from "lucide-react";
import { Badge, Button, LinkButton, Modal } from "./ui";

export const CertificationsModal: React.FC = () => {
  const { certificationsOpen, setCertificationsOpen } = useThemeContext();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useModalLenis(wrapperRef, contentRef, {
    enabled: certificationsOpen,
    wheelMultiplier: 0.8,
  });

  // Close lightbox on Escape before outer modal handles it
  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [selectedImage]);

  return (
    <>
      <Modal
        isOpen={certificationsOpen}
        onClose={() => {
          if (!selectedImage) setCertificationsOpen(false);
        }}
        maxWidth="4xl"
        className="bg-[#0e0f12] border-neutral-700 text-neutral-200 max-h-[90vh]"
        bodyClassName="p-0 overflow-hidden flex flex-col"
        icon={
          <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white">
            <Award className="w-5 h-5" />
          </div>
        }
        title={
          <div>
            <h2 className="text-base font-extrabold text-white tracking-tight font-sans truncate">
              Verified Certifications & Achievements
            </h2>
            <p className="text-[11px] text-neutral-400 font-mono font-normal truncate">
              Official credentials, hackathon recognitions & course completions
            </p>
          </div>
        }
        headerActions={
          <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[10px] text-neutral-400">
            ESC to exit
          </kbd>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Official documents verified & cataloged</span>
            <Button
              variant="default"
              size="sm"
              onClick={() => setCertificationsOpen(false)}
            >
              Close
            </Button>
          </div>
        }
      >
        <div
          ref={wrapperRef}
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6"
        >
          <div ref={contentRef} className="space-y-6">
            {PORTFOLIO_DATA.certifications.map((cert: CertificationItem) => (
              <div
                key={cert.id}
                className="rounded-xl bg-[#121419] border border-neutral-800 p-4 sm:p-5 space-y-4 hover:border-neutral-700 transition-all shadow-md group"
              >
                {/* Top Info Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                      <h3 className="text-sm sm:text-base font-bold text-white font-sans">
                        {cert.title}
                      </h3>
                    </div>
                    <p className="text-xs text-neutral-400 font-medium pl-6">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-neutral-400 pl-6 sm:pl-0 shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* Certificate Image Preview Card */}
                <div
                  className="relative w-full rounded-lg overflow-hidden border border-neutral-800 bg-neutral-950 group/img cursor-pointer"
                  onClick={() => setSelectedImage(cert.imagePath)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.imagePath}
                    alt={cert.title}
                    className="w-full h-auto max-h-80 object-contain mx-auto transition-transform duration-300 group-hover/img:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold">
                    <Maximize2 className="w-4 h-4" />
                    <span>Click to Expand Full Screen</span>
                  </div>
                </div>

                {/* Description Details */}
                <div className="space-y-2 text-xs font-sans text-neutral-300 pl-1">
                  {cert.details.map((detail, idx) => (
                    <p key={idx} className="flex items-start gap-2">
                      <span className="text-neutral-500 font-bold">•</span>
                      <span>{detail}</span>
                    </p>
                  ))}
                </div>

                {/* Tags & External Credential Button */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.tags.map((tag) => (
                      <Badge key={tag} variant="subtle" className="text-[10px] px-2 py-0.5">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {cert.credentialUrl && (
                    <LinkButton
                      variant="secondary"
                      size="md"
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                    </LinkButton>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* High-Res Portaled Lightbox Overlay */}
      {selectedImage &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/95 animate-in fade-in duration-200 cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close full resolution image"
              className="absolute top-4 right-4 p-2 rounded-full bg-neutral-900 border border-neutral-800 text-white hover:bg-neutral-800 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedImage}
              alt="Full resolution certificate"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
          </div>,
          document.body
        )}
    </>
  );
};
