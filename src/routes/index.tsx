import Keyword, { KeywordRenderer } from "#/components/Keyword.tsx";
import {
  exploring_hierarchy,
  exploring_hierarchy_in_array_form,
} from "#/constant/explorable.tsx";
import { cn } from "#/lib/utils.ts";
import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleBackward = () => {
    if (currentSlide !== 0) {
      setCurrentSlide((prev) => prev - 1);
      return;
    }
    if (currentIndex !== 0) {
      const totalSlidesInPreviousTopic =
        exploring_hierarchy_in_array_form[currentIndex - 1][1].slides.length;

      setCurrentIndex((prev) => prev - 1);
      setCurrentSlide(totalSlidesInPreviousTopic - 1);
    }
  };

  const handleForward = () => {
    const totalTopics = exploring_hierarchy_in_array_form.length;
    const totalSlides =
      exploring_hierarchy_in_array_form[currentIndex][1].slides.length;

    if (currentSlide + 1 < totalSlides) {
      setCurrentSlide((prev) => prev + 1);
      return;
    }
    if (currentIndex + 1 < totalTopics) {
      setCurrentIndex((prev) => prev + 1);
      setCurrentSlide(0);
    }
  };

  return (
    <main className="h-full w-full flex flex-col items-center justify-center">
      {/* <section className="introduction h-[60vh] w-full flex flex-col items-center justify-center p-8 border-b gap-y-4">
        <h1 className="text-4xl">Why something stand still while some fall?</h1>

        <div className="w-1/2 flex flex-row items-center justify-between">
          <img src="/public/introduction-1.png" alt="" />
          <img src="/public/introduction-2.png" alt="" />
        </div>
      </section> */}

      {Object.entries(exploring_hierarchy).map(
        ([key, { topic, slides }], i) => {
          return (
            <main
              key={i}
              className={cn(
                "h-full w-[99vw] flex flex-col",
                currentIndex === i ? "" : "hidden",
              )}
            >
              <h1 className="ml-auto border-t-0 border-r-0 border-2 border-dashed px-2 border-blue-500 w-fit">{topic}</h1>

              {slides.map((slide, j) => {
                const {
                  description,
                  next,
                  note,
                  previous,
                  src,
                  title,
                  use_keyword,
                } = slide;

                return (
                  <section
                    key={j}
                    className={cn(
                      "h-[calc(100vh-26px)] w-full flex flex-col",
                      currentSlide === j ? "" : "hidden",
                    )}
                  >
                    <div className="w-full h-full flex flex-col">
                      <h2 className="text-2xl line-clamp-2"><KeywordRenderer title={title} use_keyword={use_keyword} /></h2>
                      <p className="line-clamp-3"><KeywordRenderer title={description} use_keyword={use_keyword} /></p>
                    </div>

                    <div className="w-full h-[65vh] flex flex-row items-end justify-center">
                      <img className="h-[65vh]" src={src} alt="" />
                    </div>

                    <div className="w-full h-full flex flex-row items-end justify-between self-end pb-2">
                      <button
                        className="px-4 py-2 mr-4 border-2 cursor-pointer disabled:cursor-not-allowed rounded-2xl"
                        title="Previous"
                        type="button"
                        onClick={handleBackward}
                        disabled={currentIndex === 0 && currentSlide === 0}
                      >
                        {previous ? previous : <IoMdArrowRoundBack size={24} />}
                      </button>
                      <span className="mr-auto border-b-2 line-clamp-2"><KeywordRenderer title={note} use_keyword={use_keyword} /></span>
                      <button
                        className="px-4 py-2 ml-4 border-2 cursor-pointer disabled:cursor-not-allowed rounded-2xl"
                        title="Next"
                        type="button"
                        onClick={handleForward}
                        disabled={
                          currentIndex + 1 ===
                            exploring_hierarchy_in_array_form.length &&
                          currentSlide + 1 === slides.length
                        }
                      >
                        {next ? next : <IoMdArrowRoundForward size={24} />}
                      </button>
                    </div>
                  </section>
                );
              })}
            </main>
          );
        },
      )}
    </main>
  );
}
