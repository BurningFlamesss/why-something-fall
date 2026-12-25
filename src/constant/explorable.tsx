import type React from "react";

type Exploring_hierarchy = Record<
	string,
	{
		topic: string;
		slides: Array<{
			src: string;
			title: string;
			description: string;
			note: string;
			next: string;
			previous: string;
			use_keyword: Array<[string, string]>;
		}>;
	}
>;

export const keywords: Record<string, React.ReactNode> = {
	force: (
		<>
			Force is a <span className="text-blue-500">pull or push</span> that
			changes or tends to change the motion of an object.
		</>
	),
	electrostatic_force_of_repulsion: (
		<>
			Everything is made of up very tiny particles called Atoms, and electrons
			are the particles which constitute the most space of the Atom. Turns out
			that electrons donot like itself to be touched by another electron and
			hence it repel other electron.
		</>
	),
	pauli_exclusion_principle: (
		<>In simple words, electrons donot like stacking on top of one another.</>
	),
};

export const exploring_hierarchy: Exploring_hierarchy = {
	force: {
		topic: "What is Force?",
		slides: [
			{
				src: "/public/force-1.png",
				title:
					"To understand that, we first need to understand what is Force ?",
				description: "",
				note: "",
				next: "Apply Force",
				previous: "",
				use_keyword: [["Force", "force"]],
			},
			{
				src: "/public/force-2.png",
				title: "a = F / m. where, a = acceleration F = force, m = mass",
				description: "",
				note: "F = ma is Newton's Second Law of Motion",
				next: "",
				previous: "Back to original position",
				use_keyword: [],
			},
		],
	},
	why_force_makes_motion: {
		topic: "Why Force makes motion?",
		slides: [
			{
				src: "/public/why-force-makes-motion-1.png",
				title: `Now, the question arises, why force contribute in motion at first
                        place?`,
				description: ``,
				note: `The real answer turns out to be extremely complex demanding knowledge
                        on topics like Electrostatic force of repulsion, Pauli's exclusion principle, etc`,
				next: "",
				previous: "",
				use_keyword: [
					[
						"Electrostatic force of repulsion",
						"electrostatic_force_of_repulsion",
					],
					["Pauli's exclusion principle", "pauli_exclusion_principle"],
				],
			},
			{
				src: "/public/why-force-makes-motion-2.png",
				title: ``,
				description: ``,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
		],
	},
	vector: {
		topic: "Force is vector",
		slides: [
			{
				src: "/public/vector-1.png",
				title: `But, not every force contribute to motion`,
				description: `Actually, net force is term
          that contributes in motion. And, to understand the concept of net
          force, we need to understand that unlike quantities like mass, time
          which are scalar quantities, Force is a vector quantity i.e. It needs
          magnitude and direction to explain it completely.`,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
		],
	},
	different_forces: {
		topic: "Different Forces",
		slides: [
			{
				src: "/public/different-forces-1.png",
				title: ``,
				description: ``,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
		],
	},
	line_of_action: {
		topic: "line-of-action",
		slides: [
			{
				src: "/public/line-of-action-1.png",
				title: ``,
				description: ``,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
		],
	},
	center_of_mass: {
		topic: "center-of-mass",
		slides: [
			{
				src: "/public/center-of-mass-1.png",
				title: ``,
				description: ``,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
		],
	},
	center_of_gravity: {
		topic: "center-of-gravity",
		slides: [
			{
				src: "/public/center-of-gravity-1.png",
				title: ``,
				description: ``,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
		],
	},
	clarity: {
		topic: "Get more clarity",
		slides: [
			{
				src: "/public/clarity-1.png",
				title: ``,
				description: ``,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
		],
	},
	inclined_plane: {
		topic: "inclined-plane",
		slides: [
			{
				src: "/public/inclined-plane-1.png",
				title: ``,
				description: ``,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
		],
	},
};

export const exploring_hierarchy_in_array_form =
	Object.entries(exploring_hierarchy);
