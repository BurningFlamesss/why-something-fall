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
			are the particles which constitute the most space of the Atom. <br />
			Turns out that electrons donot like itself to be touched by another
			electron and hence it repel other electron. <br />
			actually: "mutual push between two like charges (both positive or both
			negative)"
		</>
	),
	pauli_exclusion_principle: (
		<>
			In simple words, atoms cannot occupy same space. <br />
			actually: "no two identical fermions can simultaneously occupy the same
			quantum state"
		</>
	),
	second_law_of_motion: (
		<>
			The acceleration of a system is directly proportional to and in the
			direction of the net external force, and inversely proportional to its
			mass.
		</>
	),
	first_law_of_motion: (
		<>
			an object at rest stays at rest, and an object in motion stays in motion
			with the same speed and in the same direction, unless acted upon by an
			unbalanced (net external) force.
		</>
	),
	trigonometry: (
		<>
			Branch of mathematics that studies triangles and the relationships between
			their sides and the angles between these sides
		</>
	),
	triangle_law: (
		<>
			when two vectors are represented by two sides of a triangle taken in
			order, their resultant is given by the third side taken in the opposite
			order.
		</>
	),
	parallelogram_law: (
		<>
			If two vectors are represented by the adjacent sides of a parallelogram
			drawn from a point, their resultant is given by the diagonal passing
			through that same point.
		</>
	),
	gravitational_force: (
		<>
			the attractive force between any two objects with mass, described by
			Newton's law of universal gravitation.
		</>
	),
	theory_of_general_relativity: (
		<>
			describes gravity as the curvature of four-dimensional spacetime caused by
			mass and energy.
		</>
	),
	vander_waal_force: (
		<>
			weak intermolecular attractions between atoms or molecules caused by
			temporary or permanent electric dipoles.
		</>
	),
	relative_motion: (
		<>
			describes how an object's movement appears differently depending on the
			observer's frame of reference.
		</>
	),
	acceleration_due_to_gravity: (
		<>
			the acceleration an object gains falling freely under gravity alone, with
			a standard value of 9.80665 m/s² on Earth.{" "}
		</>
	),
	normal_reaction: (
		<>
			the perpendicular contact force a surface exerts on an object resting
			against it, preventing the object from passing through.
		</>
	),
	third_law_of_motion: (
		<>
			whenever one object exerts a force on a second object, the second object
			exerts an equal and opposite force back on the first.
		</>
	),
	static_friction_force: (
		<>
			the self-adjusting force that prevents two surfaces at rest from sliding,
			bounded by f ≤ μN.
		</>
	),
	kinetic_friction_force: (
		<>
			the resistive force opposing relative sliding motion between two surfaces,
			calculated as f = μN.
		</>
	),
	nature_of_friction_force: (
		<>
			a larger apparent contact area spreads the same load thinner, so the true
			contact area stays constant regardless of how much surface you "see."
		</>
	),
	coincide: <> to occupy the same place</>,
	center_of_mass: (
		<>
			the unique point where the weighted relative position of a distributed
			mass sums to zero, allowing an object's entire mass to be treated as
			concentrated at one location for analyzing motion.
		</>
	),
	center_of_gravity: (
		<>
			the point where an object's entire weight can be considered to act,
			allowing it to balance in any position.
		</>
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
				use_keyword: [["first law of motion", "first_law_of_motion"]],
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
				use_keyword: [],
			},
			{
				src: "/public/vector-11.png",
				title: `Taking F1 in our observation`,
				description: `F1 can be splitted into its two components`,
				next: "Move its component",
				previous: "Give F1",
				note: `When splitting, we can take any reference point to make an angle, but we generally take a point through which the Maths could be done in more elegant way.`,
				use_keyword: [],
			},
			{
				src: "/public/vector-12.png",
				title: `Those vectors can be moved freely in space without any rotations`,
				description: ``,
				next: "Take F2",
				previous: "I like original position",
				note: `Not all vectors can be moved. In physics, we usually take movable vectors.`,
				use_keyword: [],
			},
			{
				src: "/public/vector-13.png",
				title: `Taking F2 in our observation`,
				description: `F2 can be splitted into its two components`,
				next: "Yeah! θ = 0",
				previous: "Take F1",
				note: `Here, we chose a reference point where the angle made is 0`,
				use_keyword: [],
			},
			{
				src: "/public/vector-14.png",
				title: `Putting theta as 0`,
				description: ``,
				next: "Put θ as 0",
				previous: "θ != 0?",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-15.png",
				title: `sin0 = 0, cos0 = 1`,
				description: ``,
				next: "Eliminate F2 x 0",
				previous: "Don't put it now",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-16.png",
				title: `So, F2 splitted into components stays F2 and 0`,
				description: ``,
				next: "See F1 and F2",
				previous: "Everybody deserves 2nd chance",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-17.png",
				title: `This is the net force acting on the glass represented in a very neat way`,
				description: `So, doing Maths could be easy. F2 and F1cosθ can be added easily.`,
				next: "F2 and F1cosθ can be added",
				previous: "Single F2 was better",
				note: `We are completely ignoring gravity, normal reaction, friction force or any other forces for simplicity`,
				use_keyword: [],
			},
			{
				src: "/public/vector-18.png",
				title: `F2 and F1cosθ aligns in same direction so we can add them just like 2+2`,
				description: `I want you to guess what will happen to the motion of the glass`,
				next: "It will move?",
				previous: "That vector looked like 'T'",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/vector-19.png",
				title: `Yup! The glass will start moving`,
				description: `If you're wondering, why the glass didn't went down? Well, In next lesson we are going to learn exactly that.`,
				next: "Can I zoom out",
				previous: "I prefer rest",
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
				title: `Let's talk about different forces that we witness on a day-to-day basis.`,
				description: `First one is Gravitational Force. F or W = mg. Where, m = mass of the body, g = acceleration due to gravity`,
				next: "2nd?",
				previous: "zoom in",
				note: `We are using classical definitions which doesnot explain the whole picture. To understand Gravity well, we must understand Einstein's Theory of General Relativity, which claims Gravity isnot even a Force. Yes, I know it's a bit wierd.`,
				use_keyword: [
					["Gravitational Force", "gravitational_force"],
					["acceleration due to gravity", "acceleration_due_to_gravity"],
					[
						"Einstein's Theory of General Relativity",
						"theory_of_general_relativity",
					],
				],
			},
			{
				src: "/public/different-forces-2.png",
				title: `Second one is Normal Reaction.`,
				description: `It is caused due to Newton's third law of motion. It's actually an "effect" of a cause (which is Gravity)`,
				next: "It's very normal",
				previous: "It's not very normal",
				note: ``,
				use_keyword: [
					["Normal Reaction", "normal_reaction"],
					["Newton's third law of motion", "third_law_of_motion"],
				],
			},
			{
				src: "/public/different-forces-3.png",
				title: `You can think a Table has a lot of atoms, and so does the Glass.`,
				description: `The atoms in Table doesnot let the atoms in Glass share the same space as Pauli's exclusion Principle forbids that. As so, one of two cases must be true: (1) Table breaks and Glass falls down, (2) Glass stays on top of the table. One of any case is possible depending on situation.`,
				next: "3rd?",
				previous: "normal",
				note: `You might be thinking about (2) case that what is holding the Table stay on ground. Well that's the Normal reaction from the Ground to Table. In fact, Every atoms on table apply force on every other atoms resulting in the structure to remain intact. However, if huge external force is applied, Table might loose its structure too.`,
				use_keyword: [
					["Pauli's exclusion Principle", "pauli_exclusion_principle"],
				],
			},
			{
				src: "/public/different-forces-4.png",
				title: `Third one is Frictional Force (btw not a fiction force)`,
				description: `When the glass was on rest on the table. The atoms of glass and table had created a weak Vander Waal's force. When glass starts to move, that force needs to be broken, and thus glass experiences a force opposing its relative motion. Even in motion, the process of creation and destruction of Vander Waal's force doesnot stop. Hence, Friction force is experienced in motion`,
				next: "Got it!",
				previous: "pls normal pls",
				note: `Frictional Force is of two types: Static and Kinetic. Frictional Force doesnot depend upon mass of the object.`,
				use_keyword: [
					["Vander Waal's force", "vander_waal_force"],
					["relative motion", "relative_motion"],
					["Static", "static_friction_force"],
					["Kinetic.", "kinetic_friction_force"],
					["doesnot depend upon mass", "nature_of_friction_force"],
				],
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
				next: "due to what?",
				previous: "make it rest",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-7.png",
				title: `Torque is the rotational equivalent of force. `,
				description: `It measures a force's tendency to cause rotation about an axis. T = r x F (cross product of lever arm distance and force)`,
				next: "how this works?",
				previous: "I like mysteries",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-8.png",
				title: `Line of action`,
				description: `Shows in what path did force was applied`,
				next: "show me microscopically",
				previous: "lemme see torque",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-9.png",
				title: `We can visualize the glass having atoms both in top and bottom`,
				description: `Due to F1, blue atoms try going forward while red atoms try going backward. Resulting in the rotation of the glass.`,
				next: "what if line of action coincide?",
				previous: "turn off microscope",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/line-of-action-10.png",
				title: `When line of action coincide (i.e. in same line) in opposite direction,`,
				description: `that eliminates the effect of making the glass's top and bottom part going in opposite directions, and hence stops it from rotating quite easily`,
				next: "wow!",
				previous: "don't",
				note: `However, the glass can still rotate if either force is higher, and the applied torque (due to force) exceeds the maximum torque that static friction can provide to oppose rotation. We will touch this exact phenomenon later.`,
				use_keyword: [],
			},
		],
	},
	center_of_mass: {
		topic: "center-of-mass",
		slides: [
			{
				src: "/public/center-of-mass-1.png",
				title: `Let's now explore concept of center of mass just before exploring why something fall.`,
				description: ``,
				next: "did you mean center of gravity?",
				previous: "",
				note: ``,
				use_keyword: [["center of mass", "center_of_mass"]],
			},
			{
				src: "/public/center-of-mass-2.png",
				title: `If there's uniform gravitational field, Center of Gravity and Center of Mass can be used interchangeably as they both coincide.`,
				description: `However, under non-uniform G.F, Center of Gravity and Center of Mass maynot coincide.`,
				next: "how to know center of mass?",
				previous: "clutter-free",
				note: ``,
				use_keyword: [["Center of Gravity", "center_of_gravity"]],
			},
			{
				src: "/public/center-of-mass-3.png",
				title: `Let me consider a glass and visualize it as divided into small sections of masses, each at some x,y,z position in the space.`,
				description: `In 3D, we use X, Y, and Z as axis.`,
				next: "any formula?",
				previous: "back to box",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-mass-4.png",
				title: `Using a simple mathematical formula to find the point where we can visualize entire mass being concentrated. That's the Center of Mass.`,
				description: ``,
				next: "and center of gravity?",
				previous: "I hate formula",
				note: `Using summation won't be practical for real object. So, we prefer Integration over Summations.`,
				use_keyword: [],
			},
			{
				src: "/public/center-of-mass-5.jpeg",
				title: `Proof of Center of Mass = Center of Gravity`,
				description: `Under uniform gravitational field.`,
				next: "Handwriting OP",
				previous: "Handwriting Bad",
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
				title: `Analogous to the section of masses, we can visualize each mass experiencing Gravitational Force (W = mg)`,
				description: ``,
				next: "where's center of gravity?",
				previous: "",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-2.png",
				title: `Right at the red spot lies the center of gravity`,
				description: ``,
				next: "what it has to do with fall?",
				previous: "let me DIY",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-3.png",
				title: `Red dotted line represents Line of action of weight. While, the base of support means the part which touches a surface`,
				description: `Base of support is a part which experiences Normal Reaction.`,
				next: "'mg' is everywhere",
				previous: "Jellyfish mind?",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-4.png",
				title: `Line of action of Weight divides glass into two section`,
				description: `The particles in each section gets gravitational pull (due to earth)`,
				next: "tilt the glass",
				previous: "Line of action of weight",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-5.png",
				title: `When the glass is rotated, the distribution of the particles across Line of action of Weight becomes uneven.`,
				description: ``,
				next: "Add 'mg'",
				previous: "balance the glass",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-6.png",
				title: `Due to uneven distribution, different section of glass experience different amount force and hence torque`,
				description: ``,
				next: "I said add 'em all",
				previous: "maybe don't add",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-7.png",
				title: `It is evident that the "right" section experiences more force than that of "left"`,
				description: ``,
				next: "very evident",
				previous: "maybe don't add x2",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-8.png",
				title: `For a uniform mass distributed object like glass, center of mass lies in center`,
				description: `Since, dividing X, Y, and Z axis of glass equally from its mid-point.`,
				next: "I didn't thought that way",
				previous: "not evident",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-9.png",
				title: `Thus, "right" section experiences more torque since "right" section experienced more force whereas lever arm distance is same for both`,
				description: ``,
				next: "may I subtract torque",
				previous: "how L/2?",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-10.png",
				title: `We can visualize Torque 1 cancelling the rotatory effect of Torque 2 to some extent`,
				description: ``,
				next: "get net torque",
				previous: "not subtact torque",
				note: `In reality, we can't really drag Torque pseudo-vector and subtract it out as show in the image. However, it's good enough to visualize effective effect of torque.`,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-11.png",
				title: `Now, the net torque makes the glass rotate`,
				description: ``,
				next: "rotate it now",
				previous: "don't rotate",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/center-of-gravity-12.png",
				title: `If there is no table or thing that can provide Normal reaction,`,
				description: `The glass continues to experience torque until net Torque experienced is zero.`,
				next: "get some questions",
				previous: "undo rotation",
				note: ``,
				use_keyword: [],
			},
		],
	},
	clarity: {
		topic: "Get more clarity",
		slides: [
			{
				src: "/public/clarity-0.png",
				title: `Will glass not rotate further, once torque due to gravity is balanced?`,
				description: `No. Remember Newton's 1st law of motion. Once, the glass starts rotating, it won't stop unless net external torque is acted. In real-life, air resistance produces a torque that opposes the glass's rotation while, Meanwhile, gravitational torque may also change as the glass changes its orientation, depending on the reference point about which torque is considered.`,
				next: "got it!",
				previous: "",
				note: `Physically, It is possible for a falling & rotating body to stop rotating after a certain time. I want you to think about "How is that possible?" Hint is given in the image.`,
				use_keyword: [],
			},
			{
				src: "/public/clarity-1.png",
				title: `Why glass doesnot fall perfectly?`,
				description: `When a rotating glass is falling, it experiences both gravity and air resistance. As the glass rotates, its orientation constantly changes, changing how air resistance acts on it. This changes the torque acting on the glass, which further changes its rotational motion and orientation`,
				next: "conquered!",
				previous: "didn't get it",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/clarity-2.png",
				title: `Why every tilted object doesnot rotate to fall?`,
				description: ``,
				next: "another one!",
				previous: "not conquered",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/clarity-3.png",
				title: `Why not every mechanical force contribute in rotation?`,
				description: `The simple answer is for every mechanical force whose magnitude is less than the static friction force, that static friction force provides enough torque to cancel the rotatory motion.`,
				next: "I mastered 'em all",
				previous: "previous one",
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
				title: `Consider an inclined plane making an angle theta with ground.`,
				description: `The glass will be experiencing forces of Weight = "mg" and Normal reaction = "N". However, the glass won't rotate as Line of action of Weight intersects with Base of support.`,
				next: "the next step?",
				previous: "",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-2.png",
				title: `Drawing a line parallel to the ground`,
				description: `Alternate angle property suggests that angle made will be θ`,
				next: "I see something",
				previous: "I said all",
				note: `This parallel line makes an angle of 90 (degree) with "mg"`,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-3.png",
				title: `Sketching another line parallel to the inclined plane`,
				description: `Corresponding angle property suggests that angle made will be θ`,
				next: "let's break components",
				previous: "let's vanish 'em all",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-4.png",
				title: `Breaking "mg" into its sine and cosine components`,
				description: `If you know, sinθ  and cosθ components makes an angle of 90 (degree) with each other and that parallel line makes an angle 90 (degree) with "mg". Thus, "mg" was splitted into mgsinθ and mgcosθ based on that fact. (Try to think about it in a paper)`,
				next: "where's frictional force",
				previous: "let's reunite",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-5.png",
				title: `Since, the net force is along mgsinθ which implies potential motion is along mgsinθ, friction force tries to oppose that motion`,
				description: ``,
				next: "Let mgsinθ = F",
				previous: "don't show me friction",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-6.png",
				title: `If mgsinθ = F, net force is zero (0). Hence, no motion.`,
				description: ``,
				next: "Let mgsinθ > F",
				previous: "detail mode on",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-7.png",
				title: `If mgsinθ > F, net force is non-zero. Hence, motion.`,
				description: ``,
				next: "Let mgsinθ = F. But, I wanted to make glass rotate",
				previous: "move it up",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-8.png",
				title: `If Line of action of Weight lies outside the base of support, and mgsinθ = F`,
				description: ``,
				next: "rotate it",
				previous: "slide it down",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-9.png",
				title: `It will rotate, while remains linear stationary`,
				description: ``,
				next: "Let mgsinθ > F. But, I wanted to make glass rotate",
				previous: "unrotate",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-10.png",
				title: `If Line of action of Weight lies outside the base of support, and mgsinθ > F`,
				description: ``,
				next: "rotate",
				previous: "rotate (wait what)",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-11.png",
				title: `It will not only rotate`,
				description: ``,
				next: "move",
				previous: "unrotate",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/inclined-plane-12.png",
				title: `But also moves linearly`,
				description: ``,
				next: "Let's exercise",
				previous: "unmove",
				note: ``,
				use_keyword: [],
			},
		],
	},
	workout_with_examples: {
		topic: "Exercise",
		slides: [
			{
				src: "/public/workout-with-examples-1.png",
				title: `Guess what will happen`,
				description: `(1) Glass will fall. (2) Glass will not fall`,
				next: "Next question",
				previous: "",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/workout-with-examples-2.png",
				title: `Guess what will happen`,
				description: `(1) Glass will fall. (2) Glass will not fall`,
				next: "Next question",
				previous: "Previous question",
				note: ``,
				use_keyword: [],
			},
			{
				src: "/public/workout-with-examples-3.png",
				title: `Guess what will happen`,
				description: `(1) Glass will fall. (2) Glass will not fall`,
				next: "COMPLETED",
				previous: "Previous question",
				note: ``,
				use_keyword: [],
			},
		],
	},
};

export const exploring_hierarchy_in_array_form =
	Object.entries(exploring_hierarchy);
