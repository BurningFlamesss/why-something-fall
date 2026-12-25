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

export const keywords = {
	force: `Force is a pull or push that changes or tends to change the motion of an object.`,
	electrostatic_force_of_repulsion: `Everything is made of up very tiny particles called Atoms, and
            electrons are the particles which constitute the most space of the
            Atom. Turns out that electrons donot like itself to be touched by
            another electron and hence it repel other electron.`,
	pauli_exclusion_principle: `In simple words, electrons donot like stacking on top of one
            another.`,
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
				title: "",
				description: "",
				note: "",
				next: "",
				previous: "",
				use_keyword: [],
			},
		],
	},
};
