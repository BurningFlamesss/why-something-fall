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
	second_law_of_motion: (
		<>
			The acceleration of a system is directly proportional to and in the
			direction of the net external force, and inversely proportional to its
			mass.
		</>
	),
	how_mechanics_works: (
		<>
			an object at rest stays at rest, and an object in motion stays in motion
			with the same speed and in the same direction, unless acted upon by an
			unbalanced (net external) force.
		</>
	),
	trigonometry: <>Study of triangle</>,
	triangle_law: <></>,
	parallelogram_law: <></>,
	gravitational_force: <></>,
	theory_of_general_relavity: <></>,
	vander_waal_force: <></>,
	relative_motion: <></>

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
				next: "Wow! It moved.",
				previous: "Apply force in opposite direction",
				use_keyword: [["Second Law of Motion", "second_law_of_motion"]],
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
				description: `Let us take two objects, one is approaching the other one`,
				note: `The real answer turns out to be extremely complex demanding knowledge
                        on topics like Electrostatic force of repulsion, Pauli's exclusion principle, etc. So, in this session, we will use macroscopic mechanical understanding rather than Quantum mechanics.`,
				next: "move it",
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
				title: `When an object reaches the another object`,
				description: ``,
				next: "turn on microscope",
				previous: "move back",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/why-force-makes-motion-3.png",
				title: `Their molecules (or atoms) gets to interact`,
				description: ``,
				next: "apply force",
				previous: "turn off microscope",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/why-force-makes-motion-4.png",
				title: `Since, The blue one already is in motion, it pushes the red one`,
				description: ``,
				next: "make blue move",
				previous: "undo",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/why-force-makes-motion-5.png",
				title: `Due to first law of motion, red changes its state from rest to motion`,
				description: ``,
				next: "in real?",
				previous: "undo",
				note: `More accurately, the probability of those atom being on a single point is zero (0), so the red one exerts counter force on blue but since blue's force is high, red slides to create room for blue one to occupy that space.`,
				use_keyword: [["first law of motion", "how_mechanics_works"]],
			},
			{
				src: "/public/why-force-makes-motion-6.png",
				title: `This happens with each and every atoms, as result another object comes into motion and continues staying in motion`,
				description: ``,
				next: "so force contribute to motion?",
				previous: "go back to atoms",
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
				title: `Not every force contribute to motion`,
				description: `Actually, net force is term
          that contributes in motion. And, to understand the concept of net
          force, we need to understand that unlike quantities like mass, time
          which are scalar quantities, Force is a vector quantity i.e. It needs
          magnitude and direction to explain it completely.`,
				next: "whaaat is vector?",
				previous: "",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-2.png",
				title: `Let us assume, I throw this ball to the ground`,
				description: ``,
				next: "Throw the ball",
				previous: "don't throw",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-3.png",
				title: `Try to see, the ball fell to the ground little bit farther than my original position`,
				description: `Obviously, due to force`,
				next: "How much distance",
				previous: "can I undo?",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-4.png",
				title: `Just like we can break the real distance between me and the ball as Height and Length`,
				description: ``,
				next: "Yup! I learnt that on grade 1",
				previous: "I liked earlier drawing",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-5.png",
				title: `We can also split the force into components`,
				description: `Considering the trajectory of ball made an angle theta, component associated (touching) that angle takes "cos" while other takes "sin"`,
				next: "Wow!",
				previous: "Ain't distance cool",
				note: `The rule of choosing "cos" and "sin" comes solely from Trigonometry`,
				use_keyword: [["Trigonometry", "trigonometry"]],
			},
			{
				src: "/public/vector-6.png",
				title: `But, that arenot the only forces acting on the ball`,
				description: `It also experiences another force called "Gravity" due to earth, which is also responsible for making that ball fall.`,
				next: "Is that an Apple?",
				previous: "God! 'mg' was magnesium in chemistry",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-7.png",
				title: `And, the fun part is we can add them up just like 2 + 2`,
				description: `The vectors can be moved without rotating`,
				next: "zoom it in",
				previous: "'mg' was here",
				note: `In physics, we usually use movable vectors.`,
				use_keyword: [],
			},
			{
				src: "/public/vector-8.png",
				title: `The forces which lines up in the same direction gets added`,
				description: ``,
				next: "Add it now",
				previous: "zoom out",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-9.png",
				title: `We generally use Triangle law or Parallelogram law of vector addition`,
				description: ``,
				next: "Got it",
				previous: "Don't add",
				note: ``,
				use_keyword: [
					["Triangle law", "triangle_law"],
					["Parallelogram law", "parallelogram_law"],
				],
			},
			           {
                src: "/public/vector-10.png",
                title: `Let's again take an example of a glass being acted with F1 and F2 forces`,
                description: ``,
                next: "Take F1",
                previous: "Didn't get it",
                note: ``,
                use_keyword: []
            },
			{
                src: "/public/vector-11.png",
                title: `Taking F1 in our observation`,
                description: `F1 can be splitted into its two components`,
                next: "Move its component",
                previous: "Give F1",
                note: `When splitting, we can take any reference point to make an angle, but we generally take a point through which the Maths could be done in more elegant way.`,
                use_keyword: []
            },
			{
                src: "/public/vector-12.png",
                title: `Those vectors can be moved freely in space without any rotations`,
                description: ``,
                next: "Take F2",
                previous: "I like original position",
                note: `Not all vectors can be moved. In physics, we usually take movable vectors.`,
                use_keyword: []
            },
			{
                src: "/public/vector-13.png",
                title: `Taking F2 in our observation`,
                description: `F2 can be splitted into its two components`,
                next: "Yeah! θ = 0",
                previous: "Take F1",
                note: `Here, we chose a reference point where the angle made is 0`,
                use_keyword: []
            },
			{
                src: "/public/vector-14.png",
                title: `Putting theta as 0`,
                description: ``,
                next: "Put θ as 0",
                previous: "θ != 0?",
                note: ``,
                use_keyword: []
            },
			{
                src: "/public/vector-15.png",
                title: `sin0 = 0, cos0 = 1`,
                description: ``,
                next: "Eliminate F2 x 0",
                previous: "Don't put it now",
                note: ``,
                use_keyword: []
            },
			{
                src: "/public/vector-16.png",
                title: `So, F2 splitted into components stays F2 and 0`,
                description: ``,
                next: "See F1 and F2",
                previous: "Everybody deserves 2nd chance",
                note: ``,
                use_keyword: []
            },
			{
                src: "/public/vector-17.png",
                title: `This is the net force acting on the glass represented in a very neat way`,
                description: `So, doing Maths could be easy. F2 and F1cosθ can be added easily.`,
                next: "F2 and F1cosθ can be added" ,
                previous: "Single F2 was better",
                note: `We are completely ignoring gravity, normal reaction, friction force or any other forces for simplicity`,
                use_keyword: []
            },
			{
                src: "/public/vector-18.png",
                title: `F2 and F1cosθ aligns in same direction so we can add them just like 2+2`,
                description: `I want you to guess what will happen to the motion of the glass`,
                next: "It will move?",
                previous: "That vector looked like 'T'",
                note: ``,
                use_keyword: []
            },
			{
                src: "/public/vector-19.png",
                title: `Yup! The glass will start moving`,
                description: `If you're wondering, why the glass didn't went down? Well, In next lesson we are going to learn exactly that.`,
                next: "Can I zoom out",
                previous: "I prefer rest",
                note: ``,
                use_keyword: []
            },
		],
	},
	different_forces: {
		topic: "Different Forces",
		slides: [
			{
				src: "/public/different-forces-1.png",
				title: `Let's talk about different forces that we witness on a day-to-day basis.`,
				description: `First one is Gravitational Force.`,
				next: "2nd?",
				previous: "zoom in",
				note: `We are using classical definitions which doesnot explain the whole picture. To understand Gravity well, we must understand Einstein's Theory of General Relavity, which claims Gravity isnot even a Force. Yes, I know it's a bit wierd.`,
				use_keyword: [["Gravitational Force", "gravitational_force"], ["Einstein's Theory of General Relavity", "theory_of_general_relavity"]],
			},
			           {
                src: "/public/different-forces-2.png",
                title: `Second one is Normal Reaction.`,
                description: `It is caused due to Newton's third law of motion. It's actually an "effect" of a cause (which is Gravity)`,
                next: "It's very normal",
                previous: "It's not very normal",
                note: ``,
                use_keyword: [["Normal Reaction", "normal_reaction"], ["Newton's third law of motion", "third_law_of_motion"]]
            },
			{
                src: "/public/different-forces-3.png",
                title: `You can think a Table has a lot of atoms, and so does the Glass.`,
                description: `The atoms in Table doesnot let the atoms in Glass share the same space as Pauli's exclusion Principle forbids that. As so, one of two cases must be true: (1) Table breaks and Glass falls down, (2) Glass stays on top of the table. One of any case is possible depending on situation.`,
                next: "3rd?",
                previous: "normal",
                note: `You might be thinking about (2) case that what is holding the Table stay on ground. Well that's the Normal reaction from the Ground to Table. In fact, Every atoms on table apply force on every other atoms resulting in the structure to remain intact. However, if huge external force is applied, Table might loose its structure too.`,
                use_keyword: [["Pauli's exclusion Principle", "pauli_exclusion_principle"]]
            },
			{
                src: "/public/different-forces-4.png",
                title: `Third one is Frictional Force (btw not a fiction force)`,
                description: `When the glass was on rest on the table. The atoms of glass and table had created a weak Vander Waal's force. When glass starts to move, that force needs to be broken, and thus glass experiences a force opposing its relative motion. Even in motion, the process of creation and destruction of Vander Waal's force doesnot stop. Hence, Friction force is experienced in motion`,
                next: "Got it!",
                previous: "pls normal pls",
                note: ``,
                use_keyword: [["Vander Waal's force", "vander_waal_force"], ["relative motion", "relative_motion"]]
            },
		],
	},
	line_of_action: {
		topic: "line of action and torque",
		slides: [
			{
				src: "/public/line-of-action-1.png",
				title: `Consider F1 and F2 are acting parallely but doesnot coincide, in opposite direction`,
				description: ``,
				next: "Okay! Considered",
				previous: "Why consider?",
				note: ``,
				use_keyword: [["coincidently", "coincide"]],
			},
			{
				src: "/public/line-of-action-2.png",
				title: `The dotted line represents line of action`,
				description: `Basically, used to represented where the action from force takes place.`,
				next: "Increase F1",
				previous: "remove dots",
				note: `Those dotted lines would be the place where those vectors can be slided (Notice! Now, those vectors can only be slided)`,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-3.png",
				title: `The glass moves forward`,
				description: ``,
				next: "Increase F2",
				previous: "Decrease F1",
				note: `The glass can also rotate (easily). But, we are ignoring that for now. If you're thinking why would it rotate? We will come to that later`,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-4.png",
				title: `The glass moves backward`,
				description: ``,
				next: "Make F1 = F2",
				previous: "Increase F1",
				note: `Same as earlier, The glass can also rotate (difficulty). Well, that's because of 'Torque' which we will discuss later`,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-5.png",
				title: `The glass stays in rest linearly.`,
				description: ``,
				next: "will in rest?",
				previous: "Increase F2",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-6.png",
				title: `No, The glass will rotate (Most likely if enough force is applied)`,
				description: ``,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-7.png",
				title: `Torque is the rotational equivalent of force. `,
				description: `It measures a force's tendency to cause rotation about an axis. T = r x F (cross product of lever arm distance and force)`,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-8.png",
				title: `Line of action`,
				description: `Shows in what path did force was applied`,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-9.png",
				title: `We can visualize the glass having atoms both in top and bottom`,
				description: `Due to F1, blue atoms try going forward while red atoms try going backward. Resulting in the rotation of the glass.`,
				next: "",
				previous: "",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-10.png",
				title: `When line of action coincide (i.e. in same line) in opposite direction,`,
				description: `that eliminates the effect of making the glass's top and bottom part going in opposite directions, and hence stops it from rotating quite easily`,
				next: "",
				previous: "",
				note: `However, the glass can still rotate if either force is higher, and that force can't surpass frictional force.`,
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
