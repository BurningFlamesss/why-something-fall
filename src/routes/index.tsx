import Keyword from "#/components/Keyword.tsx";
import { exploring_hierarchy } from "#/constant/explorable.tsx";
import { cn } from "#/lib/utils.ts";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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
      const hierarchy_in_array_form = Object.entries(exploring_hierarchy);
      const totalSlidesInPreviousTopic =
        hierarchy_in_array_form[currentIndex - 1][1].slides.length;

      setCurrentIndex((prev) => prev - 1);
      setCurrentSlide(totalSlidesInPreviousTopic - 1);
    }
  };

  const handleForward = () => {
    const hierarchy_in_array_form = Object.entries(exploring_hierarchy);
    const totalTopics = hierarchy_in_array_form.length;
    const totalSlides = hierarchy_in_array_form[currentIndex][1].slides.length;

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
              <h1>{topic}</h1>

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
                      "h-[calc(100vh-24px)] w-full flex flex-col",
                      currentSlide === j ? "" : "hidden",
                    )}
                  >
                    <div className="w-full h-full flex flex-col">
                      <h2 className="text-2xl line-clamp-2">{title}</h2>
                      <p className="line-clamp-3">{description}</p>
                    </div>

                    <div className="w-full h-full">
                      <img className="h-[65vh]" src={src} alt="" />
                    </div>

                    <div className="w-full h-full flex flex-row items-end justify-between self-end pb-2">
                      <button className="px-4 py-2 border-2 cursor-pointer rounded-2xl" type="button" onClick={handleBackward}>
                        {previous ? previous : <IoMdArrowRoundBack />}
                      </button>
                      <span>{note}</span>
                      <button className="px-4 py-2 border-2 cursor-pointer rounded-2xl" type="button" onClick={handleForward}>
                        {next ? next : <IoMdArrowRoundForward />}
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
