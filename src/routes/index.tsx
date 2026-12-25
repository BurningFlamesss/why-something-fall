import Keyword from "#/components/Keyword.tsx";
import { exploring_hierarchy } from "#/constant/explorable.tsx";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main className="h-full w-full flex flex-col items-center justify-center p-8">
      <section className="introduction h-[60vh] w-full flex flex-col items-center justify-center p-8 border-b gap-y-4">
        <h1 className="text-4xl">Why something stand still while some fall?</h1>

        <div className="w-1/2 flex flex-row items-center justify-between">
          <img src="/public/introduction-1.png" alt="" />
          <img src="/public/introduction-2.png" alt="" />
        </div>
      </section>

      {Object.entries(exploring_hierarchy).map(
        ([key, { topic, slides }], i) => {
          return (
            <main key={i}>
              <h1>{topic}</h1>

              {slides.map((slide, j) => {
                return (
                  <section key={j}>
                    <h2>{slide.title}</h2>
                    <p>{slide.description}</p>
                    <div>
                      <img src={slide.src} alt="" />
                    </div>
                    <div>
                      <button type="button">{slide.previous}</button>
                      <span>{slide.note}</span>
                      <button type="button">{slide.next}</button>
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
