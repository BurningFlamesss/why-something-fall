import Keyword from "#/components/Keyword.tsx";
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

      <section>
        <h2>
          To understand that, we first need to understand what is{" "}
          <Keyword title="Force">
            Force is a pull or push that changes or tends to change the motion
            of an object.
          </Keyword>
          ?
        </h2>

        <div>
          <img src="/public/force-1.png" alt="" />
          <img src="/public/force-2.png" alt="" />
        </div>
      </section>

      <section>
        <h2>
          Now, the question arises, why force contribute in motion at first
          place?
        </h2>
        <p>
          The real answer turns out to be extremely complex demanding knowledge
          on topics like{" "}
          <Keyword title="Electrostatic force of repulsion">
            Everything is made of up very tiny particles called Atoms, and
            electrons are the particles which constitute the most space of the
            Atom. Turns out that electrons donot like itself to be touched by
            another electron and hence it repel other electron.
          </Keyword>{" "}
          ,{" "}
          <Keyword title="Pauli's exclusion principle">
            In simple words, electrons donot like stacking on top of one
            another.
          </Keyword>, etc.
        </p>

        <div>
          <img src="/public/why-force-makes-motion-1.png" alt="" />
          <img src="/public/why-force-makes-motion-2.png" alt="" />
          <img src="/public/why-force-makes-motion-3.png" alt="" />
          <img src="/public/why-force-makes-motion-4.png" alt="" />
          <img src="/public/why-force-makes-motion-5.png" alt="" />
          <img src="/public/why-force-makes-motion-6.png" alt="" />
        </div>
      </section>

      <section>
        <h2>But, not every force contribute to motion. Actually, net force is term that contributes in motion. And, to understand the concept of net force, we need to understand that unlike quantities like mass, time which are scalar quantities, Force is a vector quantity i.e. It needs magnitude and direction to explain it completely.</h2>
        <p>Now, You might be wondering, Direction? Yes, Direction. </p>

        <div>
          <img src="/public/vector-1.png" alt="" />
          <img src="/public/vector-2.png" alt="" />
          <img src="/public/vector-3.png" alt="" />
          <img src="/public/vector-4.png" alt="" />
          <img src="/public/vector-5.png" alt="" />
          <img src="/public/vector-6.png" alt="" />
          <img src="/public/vector-7.png" alt="" />
        </div>
      </section>
    </main>
  );
}
