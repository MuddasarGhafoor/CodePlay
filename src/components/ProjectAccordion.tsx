"use client";

import { useState } from "react";
import Image from "next/image";
import RichText from "./RichText";
import type { ProjectDetailSection } from "@/lib";

interface ProjectAccordionProps {
  sections: ProjectDetailSection[];
}

export default function ProjectAccordion({ sections }: ProjectAccordionProps) {
  /* the first screen starts open so the section never reads as empty */
  const [openId, setOpenId] = useState<string | null>(sections[0]?.id ?? null);

  return (
    <div className="accordion">
      {sections.map((section, index) => {
        const isOpen = section.id === openId;

        return (
          <div
            key={section.id}
            className={`accordion-item ${isOpen ? "is-open" : ""}`}
          >
            <button
              type="button"
              className="accordion-head"
              onClick={() => setOpenId(isOpen ? null : section.id)}
              aria-expanded={isOpen}
            >
              <span className="accordion-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="accordion-title">{section.screenTitle}</span>
              <i className="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>

            {/* kept mounted so the open and close can be animated */}
            <div className="accordion-panel">
              <div className="accordion-panel-inner">
                <div
                  className={`accordion-body ${
                    section.imageOnRight ? "image-right" : "image-left"
                  }`}
                >
                  <div className="accordion-media">
                    <Image
                      src={section.screenshot}
                      alt={section.screenTitle}
                      fill
                      sizes="(max-width: 900px) 90vw, 420px"
                      className="accordion-image"
                    />
                  </div>

                  <div className="accordion-text">
                    <RichText blocks={section.blocks} idPrefix={section.id} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
