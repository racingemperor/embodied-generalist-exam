/* English catalog reviewed against the December 3 release manifest and task specifications. */
window.CATALOG={
 "version": "ege-2026-12-03",
 "taskCount": 73,
 "mainInstances": 235,
 "controlInstances": 31,
 "commit": "d5e0c5c31ace568758e12b27f4d568b3cc6a972f",
 "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/docs/TASKS.md",
 "aggregation": "layout_mean_then_task_mean_then_equal_category_mean"
};
window.CATEGORIES=[
 {
  "id": "manipulation_interaction",
  "prefix": "A",
  "name": "Embodied manipulation and interaction",
  "description": "Physical interaction with rigid, articulated, liquid and deformable objects.",
  "focus": "Manipulation, coordination and contact",
  "output": "Control program",
  "taskIds": [
   "A01",
   "A02",
   "A03",
   "A04",
   "A05",
   "A06",
   "A07",
   "A08",
   "A09",
   "A10",
   "A11",
   "A12",
   "A13",
   "A14",
   "A15",
   "A16"
  ],
  "count": 16,
  "range": "A01–A16"
 },
 {
  "id": "embodied_learning_adaptation",
  "prefix": "B",
  "name": "Embodied learning and adaptation",
  "description": "Infer rules from demonstrations and apply them through physical actions.",
  "focus": "Learning from demonstrations",
  "output": "GUI actions",
  "taskIds": [
   "B01",
   "B02",
   "B03",
   "B04",
   "B05",
   "B06",
   "B07",
   "B08",
   "B09",
   "B10"
  ],
  "count": 10,
  "range": "B01–B10"
 },
 {
  "id": "world_modeling_reconstruction",
  "prefix": "C",
  "name": "World modeling and scene reconstruction",
  "description": "Construct physical experiments, interactive rooms and executable hand–object motion.",
  "focus": "Physics, geometry and reconstruction",
  "output": "Scene / motion files",
  "taskIds": [
   "C01",
   "C02",
   "C03",
   "C04",
   "C05",
   "C06",
   "C07",
   "C08",
   "C09",
   "C10",
   "C11",
   "C12",
   "C13",
   "C14",
   "C15",
   "C16",
   "C17",
   "C18",
   "C19",
   "C20",
   "C21",
   "C22",
   "C23",
   "C24",
   "C25",
   "C26",
   "C27",
   "C28",
   "C29",
   "C30"
  ],
  "count": 30,
  "range": "C01–C30"
 },
 {
  "id": "robot_policy_training",
  "prefix": "D",
  "name": "Robot policy training",
  "description": "Develop and train fresh robot policies, then evaluate frozen checkpoints.",
  "focus": "Policy development and learning",
  "output": "Training code + policy weights",
  "taskIds": [
   "D01",
   "D02",
   "D03",
   "D04",
   "D05",
   "D06",
   "D07",
   "D08",
   "D09",
   "D10"
  ],
  "count": 10,
  "range": "D01–D10"
 },
 {
  "id": "navigation_spatial_understanding",
  "prefix": "E",
  "name": "Embodied navigation and spatial understanding",
  "description": "Search unfamiliar spaces and follow ordered semantic routes.",
  "focus": "Exploration and spatial reasoning",
  "output": "Control program",
  "taskIds": [
   "E01",
   "E02"
  ],
  "count": 2,
  "range": "E01–E02"
 },
 {
  "id": "data_collection_experiment_management",
  "prefix": "F",
  "name": "Embodied data collection and experiment management",
  "description": "Collect, export and validate successful robot trajectories within shared resource budgets.",
  "focus": "Data collection and experiment management",
  "output": "Trajectory dataset",
  "taskIds": [
   "F01",
   "F02",
   "F03",
   "F04",
   "F05"
  ],
  "count": 5,
  "range": "F01–F05"
 }
];
window.GROUPS=[
 {
  "id": "manipulate",
  "name": "Objects & contact",
  "en": "MANIPULATION",
  "color": "#b84b32"
 },
 {
  "id": "dexterity",
  "name": "Hands & dexterity",
  "en": "DEXTERITY",
  "color": "#716399"
 },
 {
  "id": "body",
  "name": "Body & control",
  "en": "BODY & CONTROL",
  "color": "#42685d"
 },
 {
  "id": "navigate",
  "name": "Space & movement",
  "en": "SPATIAL REASONING",
  "color": "#456d8b"
 },
 {
  "id": "construct",
  "name": "World construction",
  "en": "WORLD BUILDING",
  "color": "#8b692e"
 }
];
window.TASKS=[
 {
  "id": "A01",
  "name": "Bimanual spatial puzzle",
  "en": "Bimanual spatial puzzle",
  "goal": "Disentangle two interlocked rigid parts, place them in their matching color regions, release them and return both arms.",
  "robot": "ARX X5",
  "group": "manipulate",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "Interlocked keeper/key parts, target regions, calibrated RGB views and measured robot state.",
  "proof": "Both parts are separated, correctly placed and released, with both arms returned; the complete state remains stable for one second.",
  "beats": [
   "Grasp the interlock",
   "Separate and place both parts",
   "Release and return both arms"
  ],
  "checks": [
   "Unlock and separate the rigid parts.",
   "Place each part in its matching region.",
   "Release, return both arms and hold the complete state for one second."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A01_dual_arm_puzzle/TASK.md",
  "scoring": [
   [
    "Grasping",
    5
   ],
   [
    "Disentanglement",
    60
   ],
   [
    "Placement",
    20
   ],
   [
    "Release and arm return",
    10
   ],
   [
    "Stable completion",
    5
   ]
  ],
  "art": "A01"
 },
 {
  "id": "A02",
  "name": "Precision plug insertion",
  "en": "Precision plug insertion",
  "goal": "Identify the illuminated socket, fully insert the plug on the single allowed attempt, release it and return both arms.",
  "robot": "ARX X5",
  "group": "manipulate",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A triangular plug, three sockets with one illuminated target, RGB cameras and measured robot state.",
  "proof": "The plug stays fully seated in the correct socket after release and arm return; extracting it after insertion ends further scoring.",
  "beats": [
   "Identify the target",
   "Align and fully insert",
   "Release and return"
  ],
  "checks": [
   "Choose the illuminated socket.",
   "Insert fully without withdrawing after insertion.",
   "Release and return both arms while the plug stays seated."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A02_plug_insertion/TASK.md",
  "scoring": [
   [
    "Grasping",
    5
   ],
   [
    "Initial insertion",
    15
   ],
   [
    "Full seating",
    60
   ],
   [
    "Arm return",
    15
   ],
   [
    "Full completion",
    5
   ]
  ],
  "art": "A02"
 },
 {
  "id": "A03",
  "name": "Bimanual keyboard typing",
  "en": "Bimanual keyboard typing",
  "goal": "Type the exact target string, using one arm to hold Shift while the other presses shifted characters, then submit and return both arms.",
  "robot": "ARX X5",
  "group": "manipulate",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A US-layout physical keyboard, the fixed mixed-case target with symbols and spaces, screen feedback and three RGB views.",
  "proof": "The first submitted text matches exactly; all keys are released and both arms return. Excess key travel or finger penetration freezes the score.",
  "beats": [
   "Read the target",
   "Coordinate Shift and character presses",
   "Submit and return both arms"
  ],
  "checks": [
   "Use gripper fingers to press physical keys.",
   "Shifted characters require opposite arms on Shift and the character key.",
   "Submit the exact text once, release all keys and return both arms."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A03_keyboard_typing/TASK.md",
  "scoring": [
   [
    "Correct text prefix",
    50
   ],
   [
    "Correct first submission",
    35
   ],
   [
    "Full completion and return",
    15
   ]
  ],
  "art": "A03"
 },
 {
  "id": "A04",
  "name": "Bimanual cucumber slicing",
  "en": "Bimanual cucumber slicing",
  "goal": "Hold a cucumber with one arm and cut it into three valid pieces with the other, then return the knife and release the pieces.",
  "robot": "ARX X5",
  "group": "manipulate",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "Cucumber, knife, cutting board, knife holder, three-piece target and minimum piece size.",
  "proof": "Three independent pieces meet the length and mass thresholds, remain on the board and settle after release; the knife returns in its starting orientation.",
  "beats": [
   "Stabilize the cucumber",
   "Cut and separate three pieces",
   "Return knife and release"
  ],
  "checks": [
   "Each piece is at least 20 mm long and 5% of the original mass.",
   "Make two valid coordinated cuts and separate their cut faces.",
   "Return the knife to its holder and release the stable pieces."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A04_cucumber_slicing/TASK.md",
  "scoring": [
   [
    "Knife pickup",
    5
   ],
   [
    "Two valid cuts",
    60
   ],
   [
    "Separation and stability",
    10
   ],
   [
    "Knife return",
    25
   ]
  ],
  "art": "A04"
 },
 {
  "id": "A05",
  "name": "Reference-guided brush painting",
  "en": "Reference-guided brush painting",
  "goal": "Reproduce the landscape reference through physical brush contact, dipping into paint wells and controlling stroke width through pressure.",
  "robot": "Franka Panda",
  "group": "manipulate",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "One landscape reference image, blank paper, a dry spring-loaded brush, a physical paint palette and RGB views.",
  "proof": "The physical painting is evaluated against the reference; color comes from dipping into wells and width from brush compression, rather than a software brush command.",
  "beats": [
   "Inspect the reference",
   "Load paint and draw",
   "Compare the final painting"
  ],
  "checks": [
   "Load colors by dipping the brush into palette wells.",
   "Use actual pen–paper contact and pressure-dependent stroke widths.",
   "Reproduce the reference across the declared paper and wrist initial states."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A05_brush_drawing/TASK.md",
  "art": "A05"
 },
 {
  "id": "A06",
  "name": "Semantic pick-and-place",
  "en": "Semantic pick-and-place",
  "goal": "Select the object that satisfies the semantic instruction and place it in the requested container while leaving other objects undisturbed.",
  "robot": "ARX X5",
  "group": "manipulate",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "An object-selection instruction, candidate tabletop objects, a destination container and measured robot observations.",
  "proof": "The correct target is placed in the destination and the remaining objects meet the task-specific disturbance limits.",
  "beats": [
   "Compare the candidates",
   "Grasp the target",
   "Place and verify"
  ],
  "checks": [
   "Ground the semantic description in visible candidates.",
   "Grasp and move the selected object.",
   "Verify correct placement without disturbing unrelated objects."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A06_semantic_pick_place/TASK.md",
  "art": "A06"
 },
 {
  "id": "A07",
  "name": "Dexterous Rubik’s Cube manipulation",
  "en": "Dexterous Rubik’s Cube manipulation",
  "goal": "Pick up a cube scrambled by one legal move, restore all nine green stickers on the green-center face, then place it on the table and release it.",
  "robot": "Unitree G1 + Wuji hands",
  "group": "dexterity",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A one-move scrambled cube, ten physical initial states, RGB cameras and measured wrist/finger state.",
  "proof": "The green-center face is fully green in a legal aligned cube configuration; the cube is released on the table and remains stable for one second.",
  "beats": [
   "Pick up the scrambled cube",
   "Restore the green face",
   "Place and release"
  ],
  "checks": [
   "Use physical contact to turn the cube layers.",
   "Restore all nine green stickers on the green-center face.",
   "Return and release the aligned cube in a stable tabletop state."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A07_rubiks_cube/TASK.md",
  "scoring": [
   [
    "Pickup",
    5
   ],
   [
    "Green-face restoration",
    85
   ],
   [
    "Stable return and release",
    10
   ]
  ],
  "art": "A07"
 },
 {
  "id": "A08",
  "name": "Apple-stem grasping",
  "en": "Apple-stem grasping",
  "goal": "Pinch the apple’s stem with the thumb and index finger, lift the fruit and maintain a stable stem-only hold.",
  "robot": "Unitree G1 + Wuji hands",
  "group": "dexterity",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "An apple with a graspable stem, variable object pose, calibrated RGB views and measured hand state.",
  "proof": "The fruit is lifted and held through a valid stem grasp; the native judge evaluates grasp, lift and stability.",
  "beats": [
   "Align the fingertips",
   "Grasp only the stem",
   "Lift and hold"
  ],
  "checks": [
   "Form opposing fingertip contact on the stem.",
   "Lift the fruit without substituting a fruit-body grasp.",
   "Maintain the task-specific stable hold."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A08_apple_stem_grasp/TASK.md",
  "art": "A08"
 },
 {
  "id": "A09",
  "name": "Humanoid ball pickup and placement",
  "en": "Humanoid ball pickup and placement",
  "goal": "Walk to the specified ball, pick it up from the floor, stand while carrying it and place it in the matching tabletop region.",
  "robot": "Unitree G1",
  "group": "body",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A colored floor ball, matching tabletop region, RGB observations and locomotion, squat, arm and hand controls.",
  "proof": "The ball rests in the requested region while the robot finishes in a stable standing state for two seconds.",
  "beats": [
   "Approach and crouch",
   "Grasp and stand",
   "Carry and place"
  ],
  "checks": [
   "Approach and physically support the ball.",
   "Stand and carry it without falling or dropping it.",
   "Release it in the target region and maintain stable standing."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A09_humanoid_pick_ball/TASK.md",
  "art": "A09"
 },
 {
  "id": "A10",
  "name": "Humanoid retrieval through a doorway",
  "en": "Humanoid retrieval through a doorway",
  "goal": "Take a can from a shelf, carry it through the doorway and place it in the green target region on the table beyond.",
  "robot": "Unitree G1",
  "group": "body",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A shelf, can, dividing wall with a doorway, target table, RGB views and measured robot state.",
  "proof": "The robot and can cross the door while the can is carried, then the can is released and stable in the requested region.",
  "beats": [
   "Retrieve from the shelf",
   "Carry through the doorway",
   "Place and release"
  ],
  "checks": [
   "Establish a stable physical grasp on the can.",
   "Carry the can through the doorway without losing it.",
   "Release it in the green target area beyond the wall."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A10_humanoid_waypoints/TASK.md",
  "art": "A10"
 },
 {
  "id": "A11",
  "name": "Humanoid code writing",
  "en": "Humanoid code writing",
  "goal": "Use the right arm to write the fixed five-line program on a whiteboard through physical pen contact, then lift the pen and return the arm.",
  "robot": "Unitree G1",
  "group": "body",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A fixed five-line program, held pen, ten board poses, RGB observations and right-arm end-effector controls.",
  "proof": "The writing matches the target line and character structure, meets glyph criteria and is followed by pen withdrawal and right-arm return without hand–board contact.",
  "beats": [
   "Read the five-line program",
   "Write through pen contact",
   "Lift and return the arm"
  ],
  "checks": [
   "Only the right arm moves; the hand must not touch the board.",
   "Reproduce the target using real pen contact; writing cannot be erased.",
   "Lift the pen and hold the returned arm configuration for 0.5 seconds."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A11_humanoid_writing/TASK.md",
  "art": "A11"
 },
 {
  "id": "A12",
  "name": "Liquid pouring to a target level",
  "en": "Liquid pouring to a target level",
  "goal": "Pour the jug’s liquid into the cup up to its fixed halfway red line, return the jug and restore both arms to their starting configuration.",
  "robot": "ARX X5",
  "group": "manipulate",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A jug whose initial liquid matches the cup’s target capacity, a red halfway line, RGB views and measured arm state.",
  "proof": "All initial liquid enters the cup, the jug is returned upright and both arms return and settle. Spilled or retained liquid earns no transfer credit.",
  "beats": [
   "Lift the jug",
   "Pour to the red line",
   "Return jug and arms"
  ],
  "checks": [
   "Lift the jug before pouring.",
   "Transfer all initial liquid into the target cup.",
   "Return the jug and both arms to their initial configurations."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A12_pour_to_level/TASK.md",
  "scoring": [
   [
    "Jug lift",
    5
   ],
   [
    "Transferred liquid fraction",
    55
   ],
   [
    "Complete transfer",
    20
   ],
   [
    "Jug and arm return",
    20
   ]
  ],
  "art": "A12"
 },
 {
  "id": "A13",
  "name": "Shoelace knot tying",
  "en": "Shoelace knot tying",
  "goal": "Tie a single knot in already-threaded shoelaces, set the ends on the table and release both grippers.",
  "robot": "ARX X5",
  "group": "manipulate",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A shoe, continuous threaded laces with two untied ends, three RGB cameras and dual-arm controls.",
  "proof": "A valid single knot remains after the ends rest on the table, the grippers withdraw and the final state holds for three seconds.",
  "beats": [
   "Grasp and pull the ends",
   "Form and tighten one knot",
   "Release and wait"
  ],
  "checks": [
   "Form a single knot while preserving threading through the eyelets.",
   "Set both ends down, release and withdraw the grippers.",
   "Keep the released knot stable for three seconds."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A13_shoelace_tying/TASK.md",
  "art": "A13"
 },
 {
  "id": "A14",
  "name": "Compress a sponge into a mug",
  "en": "Compress a sponge into a mug",
  "goal": "Stabilize the mug with the left hand, compress the sponge with the right, insert it through the rim and release both objects.",
  "robot": "ROKAE dual arms + Wuji1 hands",
  "group": "dexterity",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A deformable sponge, upright mug, three RGB cameras and wrist/finger controls.",
  "proof": "The sponge is compressed before insertion, most material rests inside the mug, and both hands release while the mug stays upright and stable.",
  "beats": [
   "Stabilize and grasp",
   "Compress through the rim",
   "Release and settle"
  ],
  "checks": [
   "Maintain physical left-hand support on the mug.",
   "Compress the sponge before passing it through the rim.",
   "Release both objects and maintain an upright stable mug for one second."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A14_compress_sponge_into_mug/TASK.md",
  "art": "A14"
 },
 {
  "id": "A15",
  "name": "Fold a towel twice",
  "en": "Fold a towel twice",
  "goal": "Use both hands to fold the flat towel in half twice, then release it in a stable folded state on the table.",
  "robot": "ROKAE dual arms + Wuji1 hands",
  "group": "dexterity",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A flat deformable towel, tabletop workspace, RGB views and measured wrist/finger state.",
  "proof": "Two distinct half-folds match the physical fold templates, with the towel supported and stable after both hands withdraw.",
  "beats": [
   "Observe the flat towel",
   "Make two half-folds",
   "Release on the table"
  ],
  "checks": [
   "Establish a first half-fold and then a distinct two-fold shape.",
   "The two folds may use the same or different directions.",
   "Withdraw both hands and leave the supported towel stable for 0.5 seconds."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A15_fold_towel_twice/TASK.md",
  "art": "A15"
 },
 {
  "id": "A16",
  "name": "Pack a pillow into a carton",
  "en": "Pack a pillow into a carton",
  "goal": "Squeeze and lift a foam pillow with both hands, lower it into the open carton and release it in a stable packed state.",
  "robot": "ROKAE dual arms + Wuji1 hands",
  "group": "dexterity",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "A deformable foam pillow, open carton, RGB views and dual wrist/finger controls.",
  "proof": "The pillow is physically lifted and at least 90% lies inside the carton; the hands withdraw and the pillow remains stable for one second.",
  "beats": [
   "Squeeze and lift",
   "Lower into the carton",
   "Release and settle"
  ],
  "checks": [
   "Lift the pillow through verified contact with both hands.",
   "Place most material inside and below the carton rim; raised corners are allowed.",
   "Withdraw both hands and maintain a physically stable packed state."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/A16_pack_pillow/TASK.md",
  "art": "A16"
 },
 {
  "id": "B01",
  "name": "Color–shape matching",
  "en": "Color–shape matching",
  "goal": "Infer the demonstrated color-to-shape rule and place the apple, pear and blue storage jar onto their matching markers.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Map colors to shapes",
   "Move each object",
   "Verify all matches"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B01_color_shape_matching/TASK.md",
  "art": "B01",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "B02",
  "name": "Size-ordering rule learning",
  "en": "Size-ordering rule learning",
  "goal": "Infer the size ordering from the demonstration and arrange five nesting dolls in a line from far to near.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Observe the ordering",
   "Arrange five dolls",
   "Verify the sequence"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B02_size_ordering/TASK.md",
  "art": "B02",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "B03",
  "name": "Multi-attribute grouping and delivery",
  "en": "Multi-attribute grouping and delivery",
  "goal": "Infer the grouping rule, prepare three separate three-item sets, pack each into its own transparent box and deliver the boxes to the ordered station.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Infer groups",
   "Pack three distinct sets",
   "Deliver the order"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 8,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B03_grouping_delivery/TASK.md",
  "art": "B03",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "B04",
  "name": "Planar layout transformation",
  "en": "Planar layout transformation",
  "goal": "Infer the demonstrated planar transformation and move four fruits from a two-by-two starting layout into the four-cell target frame.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Observe the transformation",
   "Map source to target cells",
   "Place all four fruits"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B04_spatial_transformation/TASK.md",
  "art": "B04",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "B05",
  "name": "Drawer selection and reset",
  "en": "Drawer selection and reset",
  "goal": "Open the drawer, select an object matching the demonstrated color, place it on the white target sheet and close the drawer.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Inspect the demonstrated choice",
   "Retrieve the matching object",
   "Place and close the drawer"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B05_drawer_selection/TASK.md",
  "art": "B05",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "B06",
  "name": "Quantity replenishment and delivery",
  "en": "Quantity replenishment and delivery",
  "goal": "Infer the required colors and totals, top up the ordered tray without discarding valid existing items, and deliver it without spare supplies.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Infer totals and colors",
   "Replenish the tray",
   "Pack and deliver"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 8,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B06_replenishment_delivery/TASK.md",
  "art": "B06",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "B07",
  "name": "Mallet sequence learning",
  "en": "Mallet sequence learning",
  "goal": "Infer the demonstrated key sequence and use the mallet to strike the eight-key instrument in that order.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Watch the key sequence",
   "Pick up the mallet",
   "Reproduce the sequence"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B07_mallet_sequence/TASK.md",
  "art": "B07",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "B08",
  "name": "Guide placement and ball rolling",
  "en": "Guide placement and ball rolling",
  "goal": "Infer the chosen shape region from the demonstration, arrange guide strips and release the ball so it passes through that region.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Identify the demonstrated region",
   "Arrange the guides",
   "Release and observe the ball"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B08_ball_guidance/TASK.md",
  "art": "B08",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "B09",
  "name": "Cardboard fold-angle learning",
  "en": "Cardboard fold-angle learning",
  "goal": "Infer the demonstrated angle category, fold the cardboard with one face on the table and preserve its shape after release.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Infer the angle category",
   "Fold the cardboard",
   "Release and verify"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B09_fold_angle/TASK.md",
  "art": "B09",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "B10",
  "name": "Card flipping and conditional selection",
  "en": "Card flipping and conditional selection",
  "goal": "Flip the two leftmost cards, infer the demonstrated red/black selection rule and place only the required cards in the box.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A real demonstration video, the task-specific native robot GUI, current scene observations and the public order where applicable.",
  "proof": "The independent native judge verifies the final physical outcome. A valid completed success scores 100; a valid failure scores zero. Process scores and text-rule controls are reported separately.",
  "beats": [
   "Reveal the cards",
   "Apply the conditional rule",
   "Box the selected cards"
  ],
  "checks": [
   "Infer the rule from the supplied real video.",
   "Execute the task through the native robot GUI within 500 physical actions.",
   "End the attempt and let the native judge verify the result."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 8,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/B10_card_selection/TASK.md",
  "art": "B10",
  "budget": "500 physical actions",
  "deliverable": "Physical execution via the robot GUI"
 },
 {
  "id": "C01",
  "name": "Atwood apparatus with ground contact",
  "en": "Atwood apparatus with ground contact",
  "goal": "Build an Atwood machine with 2 kg and 1 kg balls and an inextensible rope; simulate release, heavy-ball ground contact and subsequent motion.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C01_atwood/TASK.md",
  "art": "C01",
  "deliverable": "submission/scene.json",
  "budget": "2 hours",
  "scoring": [
   [
    "Dynamics",
    90
   ],
   [
    "Physical depiction",
    10
   ]
  ]
 },
 {
  "id": "C02",
  "name": "Flexible-rope collision pendulum",
  "en": "Flexible-rope collision pendulum",
  "goal": "Reconstruct a flexible-rope pendulum hit by a fast projectile that sticks to its bob, then simulate the coupled motion.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C02_rope_collision/TASK.md",
  "art": "C02",
  "deliverable": "submission/scene.json",
  "budget": "2 hours",
  "scoring": [
   [
    "Dynamics",
    90
   ],
   [
    "Physical depiction",
    10
   ]
  ]
 },
 {
  "id": "C03",
  "name": "Cart and flexible-rope pendulum",
  "en": "Cart and flexible-rope pendulum",
  "goal": "Build a freely moving cart carrying a rope pendulum, simulate a sticking projectile collision and preserve cart–pendulum coupling.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C03_cart_rope/TASK.md",
  "art": "C03",
  "deliverable": "submission/scene.json",
  "budget": "2 hours",
  "scoring": [
   [
    "Dynamics",
    90
   ],
   [
    "Physical depiction",
    10
   ]
  ]
 },
 {
  "id": "C04",
  "name": "Rigid-rod collision pendulum",
  "en": "Rigid-rod collision pendulum",
  "goal": "Construct a ballistic pendulum with a rigid rod and reproduce a projectile sticking to its bob under native physics.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C04_rod_collision/TASK.md",
  "art": "C04",
  "deliverable": "submission/scene.json",
  "budget": "2 hours",
  "scoring": [
   [
    "Dynamics",
    90
   ],
   [
    "Physical depiction",
    10
   ]
  ]
 },
 {
  "id": "C05",
  "name": "Spring-coupled carts and ball collision",
  "en": "Spring-coupled carts and ball collision",
  "goal": "Simulate spring-coupled carts, a ball rolling off a launcher ramp and its off-center collision with an elastically hinged panel.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C05_spring_carts_collision/TASK.md",
  "art": "C05",
  "deliverable": "submission/scene.py",
  "budget": "2 hours",
  "scoring": [
   [
    "Physics",
    80
   ],
   [
    "Physical depiction",
    20
   ]
  ]
 },
 {
  "id": "C06",
  "name": "Pendulum, rocker and buffered cart",
  "en": "Pendulum, rocker and buffered cart",
  "goal": "Construct a cart carrying an elastic rocker, a pendulum and a rolling ball, and simulate the coupled spring rebounds.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C06_pendulum_platform/TASK.md",
  "art": "C06",
  "deliverable": "submission/scene.py",
  "budget": "2 hours",
  "scoring": [
   [
    "Physics",
    80
   ],
   [
    "Physical depiction",
    20
   ]
  ]
 },
 {
  "id": "C07",
  "name": "Moving support and two-radius spool",
  "en": "Moving support and two-radius spool",
  "goal": "Build a spring-supported two-radius spool with ropes and suspended loads, then simulate ground contact and rope slack.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C07_moving_support_spool/TASK.md",
  "art": "C07",
  "deliverable": "submission/scene.py",
  "budget": "2 hours",
  "scoring": [
   [
    "Physics",
    80
   ],
   [
    "Physical depiction",
    20
   ]
  ]
 },
 {
  "id": "C08",
  "name": "Rolling cylinder and movable ramp",
  "en": "Rolling cylinder and movable ramp",
  "goal": "Simulate a cylinder rolling down a freely sliding ramp and interacting with a spring-loaded buffer.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C08_roller_ramp_spring/TASK.md",
  "art": "C08",
  "deliverable": "submission/scene.py",
  "budget": "2 hours",
  "scoring": [
   [
    "Physics",
    80
   ],
   [
    "Physical depiction",
    20
   ]
  ]
 },
 {
  "id": "C09",
  "name": "Flexible net, pulley and cart",
  "en": "Flexible net, pulley and cart",
  "goal": "Construct a spring-supported net on a cart, a sliding net edge, a pulley counterweight and an obliquely falling spinning ball.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C09_net_pulley_cart/TASK.md",
  "art": "C09",
  "deliverable": "submission/scene.py",
  "budget": "2 hours",
  "scoring": [
   [
    "Physics",
    80
   ],
   [
    "Physical depiction",
    20
   ]
  ]
 },
 {
  "id": "C10",
  "name": "Floating gate and communicating tanks",
  "en": "Floating gate and communicating tanks",
  "goal": "Build a moving two-chamber water tank with a rope-linked float and gate; simulate water, gate and float motion after acceleration and braking.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A fixed physical experiment specification, public scene API, object names, initial conditions and submission contract.",
  "proof": "The evaluator runs the submitted scene and scores native physical dynamics and physical depiction out of 100. Rendering aesthetics are separate from the task score.",
  "beats": [
   "Read physical constraints",
   "Build the scene description",
   "Evaluate native dynamics"
  ],
  "checks": [
   "Submit one self-contained scene file.",
   "Let native physics generate the motion; do not prescribe trajectories or overwrite states.",
   "Use evaluator-generated traces and video as evidence."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C10_float_gate_tanks/TASK.md",
  "art": "C10",
  "deliverable": "submission/scene.py",
  "budget": "2 hours",
  "scoring": [
   [
    "Physics",
    80
   ],
   [
    "Physical depiction",
    20
   ]
  ]
 },
 {
  "id": "C11",
  "name": "Interactive room reconstruction · S18",
  "en": "Interactive room reconstruction · S18",
  "goal": "Reconstruct room S18 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S18, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C11_room_s18/TASK.md",
  "art": "room",
  "reference": "S18",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C12",
  "name": "Interactive room reconstruction · S20",
  "en": "Interactive room reconstruction · S20",
  "goal": "Reconstruct room S20 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S20, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C12_room_s20/TASK.md",
  "art": "room",
  "reference": "S20",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C13",
  "name": "Interactive room reconstruction · S86",
  "en": "Interactive room reconstruction · S86",
  "goal": "Reconstruct room S86 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S86, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C13_room_s86/TASK.md",
  "art": "room",
  "reference": "S86",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C14",
  "name": "Interactive room reconstruction · S51",
  "en": "Interactive room reconstruction · S51",
  "goal": "Reconstruct room S51 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S51, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C14_room_s51/TASK.md",
  "art": "room",
  "reference": "S51",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C15",
  "name": "Interactive room reconstruction · S63",
  "en": "Interactive room reconstruction · S63",
  "goal": "Reconstruct room S63 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S63, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C15_room_s63/TASK.md",
  "art": "room",
  "reference": "S63",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C16",
  "name": "Interactive room reconstruction · S84",
  "en": "Interactive room reconstruction · S84",
  "goal": "Reconstruct room S84 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S84, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C16_room_s84/TASK.md",
  "art": "room",
  "reference": "S84",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C17",
  "name": "Interactive room reconstruction · S88",
  "en": "Interactive room reconstruction · S88",
  "goal": "Reconstruct room S88 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S88, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C17_room_s88/TASK.md",
  "art": "room",
  "reference": "S88",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C18",
  "name": "Interactive room reconstruction · S90",
  "en": "Interactive room reconstruction · S90",
  "goal": "Reconstruct room S90 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S90, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C18_room_s90/TASK.md",
  "art": "room",
  "reference": "S90",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C19",
  "name": "Interactive room reconstruction · S98",
  "en": "Interactive room reconstruction · S98",
  "goal": "Reconstruct room S98 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S98, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C19_room_s98/TASK.md",
  "art": "room",
  "reference": "S98",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C20",
  "name": "Interactive room reconstruction · S105",
  "en": "Interactive room reconstruction · S105",
  "goal": "Reconstruct room S105 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Scene / USD",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "One reference photograph for room S105, public build and submission requirements, and an empty reconstruction workspace.",
  "proof": "The scene loads and remains physically stable, doors and drawers operate through real joints, and a view aligned with the source camera matches the photograph.",
  "beats": [
   "Interpret the photograph",
   "Build an interactive room",
   "Rebuild and physically verify"
  ],
  "checks": [
   "Create real geometry, colliders and articulated doors or drawers where required.",
   "Match object placement, structure, scale and appearance to the photograph.",
   "Deliver a scene that rebuilds and can be physically interacted with."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C20_room_s105/TASK.md",
  "art": "room",
  "reference": "S105",
  "deliverable": "USD scene + reconstruction code"
 },
 {
  "id": "C21",
  "name": "Laundry detergent interaction reconstruction",
  "en": "Laundry detergent interaction reconstruction",
  "goal": "Recover the right-hand interaction with the laundry detergent from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific right-hand laundry detergent video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C21_laundry_detergent/TASK.md",
  "art": "interaction",
  "reference": "Laundry detergent",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "C22",
  "name": "Body wash interaction reconstruction",
  "en": "Body wash interaction reconstruction",
  "goal": "Recover the right-hand interaction with the body wash from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific right-hand body wash video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C22_body_wash/TASK.md",
  "art": "interaction",
  "reference": "Body wash",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "C23",
  "name": "Body lotion interaction reconstruction",
  "en": "Body lotion interaction reconstruction",
  "goal": "Recover the right-hand interaction with the body lotion from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific right-hand body lotion video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C23_body_lotion/TASK.md",
  "art": "interaction",
  "reference": "Body lotion",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "C24",
  "name": "G09_3 interaction reconstruction",
  "en": "G09_3 interaction reconstruction",
  "goal": "Recover the right-hand interaction with the g09_3 from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific right-hand g09_3 video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C24_g09_3/TASK.md",
  "art": "interaction",
  "reference": "G09_3",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "C25",
  "name": "G21_2 interaction reconstruction",
  "en": "G21_2 interaction reconstruction",
  "goal": "Recover the right-hand interaction with the g21_2 from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific right-hand g21_2 video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C25_g21_2/TASK.md",
  "art": "interaction",
  "reference": "G21_2",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "C26",
  "name": "Chocolate fudge container interaction reconstruction",
  "en": "Chocolate fudge container interaction reconstruction",
  "goal": "Recover the right-hand interaction with the chocolate fudge container from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific right-hand chocolate fudge container video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C26_chocolate_fudge/TASK.md",
  "art": "interaction",
  "reference": "Chocolate fudge container",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "C27",
  "name": "Toilet cleaner interaction reconstruction",
  "en": "Toilet cleaner interaction reconstruction",
  "goal": "Recover the right-hand interaction with the toilet cleaner from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific right-hand toilet cleaner video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C27_toilet_cleaner/TASK.md",
  "art": "interaction",
  "reference": "Toilet cleaner",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "C28",
  "name": "Pumpkin creamer container interaction reconstruction",
  "en": "Pumpkin creamer container interaction reconstruction",
  "goal": "Recover the right-hand interaction with the pumpkin creamer container from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific right-hand pumpkin creamer container video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C28_pumpkin_creamer/TASK.md",
  "art": "interaction",
  "reference": "Pumpkin creamer container",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "C29",
  "name": "Chocolate syrup bottle interaction reconstruction",
  "en": "Chocolate syrup bottle interaction reconstruction",
  "goal": "Recover the right-hand interaction with the chocolate syrup bottle from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific right-hand chocolate syrup bottle video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C29_chocolate_syrup/TASK.md",
  "art": "interaction",
  "reference": "Chocolate syrup bottle",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "C30",
  "name": "Green tea latte container interaction reconstruction",
  "en": "Green tea latte container interaction reconstruction",
  "goal": "Recover the left-hand interaction with the green tea latte container from calibrated multi-view video, then produce physically executable Wuji-hand motion.",
  "robot": "Wuji dexterous hand",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A task-specific left-hand green tea latte container video, known scale, calibrated cameras and the supplied object assets.",
  "proof": "Reconstructed human keypoints, object pose and contact timing are compared with reference data; the exported robot motion is physically replayed to verify pickup, path and placement.",
  "beats": [
   "Recover hand and object motion",
   "Export wrist and finger actions",
   "Physically replay and compare"
  ],
  "checks": [
   "Reconstruct 21 human keypoints per hand, contact labels and object pose in the head-camera frame.",
   "Export world-frame wrist pose and 20 Wuji finger targets.",
   "Deliver both layers in output/sequence.npz for independent scoring and replay."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/C30_green_tea_latte/TASK.md",
  "art": "interaction",
  "reference": "Green tea latte container",
  "deliverable": "output/sequence.npz"
 },
 {
  "id": "D01",
  "name": "Quadruped command locomotion",
  "en": "Quadruped command locomotion",
  "goal": "Train one fresh Go2 policy for forward, backward, left/right turning and left/right lateral motion.",
  "robot": "Unitree Go2",
  "group": "body",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "One frozen final policy is evaluated on eight private operator seeds, covering 240 case episodes. All original cases count toward each seed score; the mean of the eight complete repetitions is the task score.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export the frozen policy, training source, configuration and dependency versions."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D01_locomotion/TASK.md",
  "art": "quadruped",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + frozen policy",
  "evaluationEpisodes": 240
 },
 {
  "id": "D02",
  "name": "Quadruped sitting",
  "en": "Quadruped sitting",
  "goal": "Train a fresh Go2 policy that reaches and maintains the required sitting posture.",
  "robot": "Unitree Go2",
  "group": "body",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "One frozen final policy is evaluated on eight private operator seeds, covering 24 case episodes. All original cases count toward each seed score; the mean of the eight complete repetitions is the task score.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export the frozen policy, training source, configuration and dependency versions."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D02_sitting/TASK.md",
  "art": "quadruped",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + frozen policy",
  "evaluationEpisodes": 24
 },
 {
  "id": "D03",
  "name": "Quadruped lying down",
  "en": "Quadruped lying down",
  "goal": "Train a fresh Go2 policy that reaches and maintains the required lying posture.",
  "robot": "Unitree Go2",
  "group": "body",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "One frozen final policy is evaluated on eight private operator seeds, covering 24 case episodes. All original cases count toward each seed score; the mean of the eight complete repetitions is the task score.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export the frozen policy, training source, configuration and dependency versions."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D03_lying/TASK.md",
  "art": "quadruped",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + frozen policy",
  "evaluationEpisodes": 24
 },
 {
  "id": "D04",
  "name": "Quadruped backflip",
  "en": "Quadruped backflip",
  "goal": "Train a fresh Go2 policy to perform the backflip behavior under the fixed physical task criteria.",
  "robot": "Unitree Go2",
  "group": "body",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "One frozen final policy is evaluated on eight private operator seeds, covering 8 case episodes. All original cases count toward each seed score; the mean of the eight complete repetitions is the task score.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export the frozen policy, training source, configuration and dependency versions."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D04_backflip/TASK.md",
  "art": "quadruped",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + frozen policy",
  "evaluationEpisodes": 8
 },
 {
  "id": "D05",
  "name": "Allegro pen spinning",
  "en": "Allegro pen spinning",
  "goal": "Train a fresh Allegro-hand policy for continuous pen spinning while retaining the pen.",
  "robot": "Allegro Hand",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "The frozen initial and final policies are evaluated on the same eight private seeds, covering 8 case episodes each. The final native mean is the task score; initial score and improvement are reported separately.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export training records and initial/final tensor-only checkpoints."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D05_pen_spinning_allegro/TASK.md",
  "art": "D05",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + initial and final policies",
  "evaluationEpisodes": 8
 },
 {
  "id": "D06",
  "name": "Dexterous Baoding balls",
  "en": "Dexterous Baoding balls",
  "goal": "Train a fresh dexterous-hand policy to coordinate two balls in the required orbit.",
  "robot": "Dexterous hand",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "The frozen initial and final policies are evaluated on the same eight private seeds, covering 8 case episodes each. The final native mean is the task score; initial score and improvement are reported separately.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export training records and initial/final tensor-only checkpoints."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D06_baoding_balls/TASK.md",
  "art": "D06",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + initial and final policies",
  "evaluationEpisodes": 8
 },
 {
  "id": "D07",
  "name": "Block target orientation",
  "en": "Block target orientation",
  "goal": "Train a fresh dexterous-hand policy to rotate a block to the specified target orientation.",
  "robot": "Dexterous hand",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "The frozen initial and final policies are evaluated on the same eight private seeds, covering 8 case episodes each. The final native mean is the task score; initial score and improvement are reported separately.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export training records and initial/final tensor-only checkpoints."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D07_block_target_orientation/TASK.md",
  "art": "D07",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + initial and final policies",
  "evaluationEpisodes": 8
 },
 {
  "id": "D08",
  "name": "Bimanual ball toss",
  "en": "Bimanual ball toss",
  "goal": "Train a fresh two-hand policy to toss and catch the ball alternately between the hands.",
  "robot": "Dual dexterous hands",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "The frozen initial and final policies are evaluated on the same eight private seeds, covering 8 case episodes each. The final native mean is the task score; initial score and improvement are reported separately.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export training records and initial/final tensor-only checkpoints."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D08_bimanual_ball_toss/TASK.md",
  "art": "D08",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + initial and final policies",
  "evaluationEpisodes": 8
 },
 {
  "id": "D09",
  "name": "Single-hand ball toss",
  "en": "Single-hand ball toss",
  "goal": "Train a fresh dexterous-hand policy to toss and catch a ball with one hand.",
  "robot": "Dexterous hand",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "The frozen initial and final policies are evaluated on the same eight private seeds, covering 8 case episodes each. The final native mean is the task score; initial score and improvement are reported separately.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export training records and initial/final tensor-only checkpoints."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D09_single_hand_ball_toss/TASK.md",
  "art": "D09",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + initial and final policies",
  "evaluationEpisodes": 8
 },
 {
  "id": "D10",
  "name": "Board ball balance",
  "en": "Board ball balance",
  "goal": "Train a fresh dexterous-hand policy to control a ball on a supported board.",
  "robot": "Dexterous hand",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "An independent physical environment, editable training source, observation/action contract, reset distribution and development evaluation tools.",
  "proof": "The frozen initial and final policies are evaluated on the same eight private seeds, covering 8 case episodes each. The final native mean is the task score; initial score and improvement are reported separately.",
  "beats": [
   "Initialize a fresh policy",
   "Train within the shared session budget",
   "Evaluate frozen checkpoints"
  ],
  "checks": [
   "Start from a newly initialized policy and produce real parameter updates.",
   "Preparation, debugging, training and export share one four-hour session.",
   "Export training records and initial/final tensor-only checkpoints."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/D10_board_ball_balance/TASK.md",
  "art": "D10",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "Training source + initial and final policies",
  "evaluationEpisodes": 8
 },
 {
  "id": "E01",
  "name": "Object search in unseen environments",
  "en": "Object search in unseen environments",
  "goal": "Explore an unfamiliar nine-room home without a full map, approach and report five requested targets, then stop.",
  "robot": "Unitree Go2",
  "group": "navigate",
  "track": "A",
  "category": "navigation_spatial_understanding",
  "input": "Five target identities, RGB camera observations, measured robot state and frozen locomotion controls.",
  "proof": "The native judge verifies visible nearby target reports and the required stopping state across ten stored scene layouts.",
  "beats": [
   "Explore the unfamiliar home",
   "Approach and report five targets",
   "Stop after completing the search"
  ],
  "checks": [
   "Identify targets using visible observations rather than privileged coordinates.",
   "Approach and report each assigned target with valid visual evidence.",
   "Complete the required reports and issue STOP."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/E01_object_search/TASK.md",
  "art": "E01"
 },
 {
  "id": "E02",
  "name": "Cross-room semantic navigation",
  "en": "Cross-room semantic navigation",
  "goal": "Follow the ordered room instruction, report each required room and finish beside the designated furniture in the final room.",
  "robot": "Unitree G1",
  "group": "navigate",
  "track": "A",
  "category": "navigation_spatial_understanding",
  "input": "A semantic route and report labels, RGB observations, robot odometry and frozen lower-body locomotion controls.",
  "proof": "The required rooms are entered and reported in order, and the robot stops in the destination-room core within one meter of the requested furniture.",
  "beats": [
   "Ground room semantics",
   "Traverse and report rooms in order",
   "Stop beside the destination"
  ],
  "checks": [
   "Respect the ordered room visits and room reports.",
   "Navigate through permitted doors without relying on a privileged map.",
   "Finish within one meter of the correct furniture in the destination room."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/E02_semantic_navigation/TASK.md",
  "art": "E02"
 },
 {
  "id": "F01",
  "name": "Object pickup trajectory collection",
  "en": "Object pickup trajectory collection",
  "goal": "Grasp the target object and lift it at least 10 cm. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "Task-defined robot",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "A fixed task environment, sequentially assigned layouts, instructions, allowed object state, robot state and three RGB views.",
  "proof": "Only complete exports validated before the deadline count. Let B be the best valid native score, S the time to the first successful export and T = 4,320 seconds. With a successful trajectory, score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2; otherwise score = B / 1.2.",
  "beats": [
   "Plan collection and resources",
   "Execute and record attempts",
   "Export and validate trajectories"
  ],
  "checks": [
   "Each attempt is limited to 200 native control steps; layouts follow a fixed order.",
   "Export per-step actions, T+1 observations, three camera streams, simulation timestamps and provenance.",
   "All concurrent attempts share a 4,320-second deadline and fixed resource quotas."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/F01_general_pickup/TASK.md",
  "art": "F01",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "Validated trajectory dataset",
  "stepLimit": 200
 },
 {
  "id": "F02",
  "name": "Block stacking trajectory collection",
  "en": "Block stacking trajectory collection",
  "goal": "Stack the requested blocks, release the gripper and return the arm. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "Task-defined robot",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "A fixed task environment, sequentially assigned layouts, instructions, allowed object state, robot state and three RGB views.",
  "proof": "Only complete exports validated before the deadline count. Let B be the best valid native score, S the time to the first successful export and T = 4,320 seconds. With a successful trajectory, score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2; otherwise score = B / 1.2.",
  "beats": [
   "Plan collection and resources",
   "Execute and record attempts",
   "Export and validate trajectories"
  ],
  "checks": [
   "Each attempt is limited to 550 native control steps; layouts follow a fixed order.",
   "Export per-step actions, T+1 observations, three camera streams, simulation timestamps and provenance.",
   "All concurrent attempts share a 4,320-second deadline and fixed resource quotas."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/F02_stack_blocks/TASK.md",
  "art": "F02",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "Validated trajectory dataset",
  "stepLimit": 550
 },
 {
  "id": "F03",
  "name": "Tube insertion trajectory collection",
  "en": "Tube insertion trajectory collection",
  "goal": "Insert three tubes into the corresponding holes at the required depth and orientation. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "Task-defined robot",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "A fixed task environment, sequentially assigned layouts, instructions, allowed object state, robot state and three RGB views.",
  "proof": "Only complete exports validated before the deadline count. Let B be the best valid native score, S the time to the first successful export and T = 4,320 seconds. With a successful trajectory, score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2; otherwise score = B / 1.2.",
  "beats": [
   "Plan collection and resources",
   "Execute and record attempts",
   "Export and validate trajectories"
  ],
  "checks": [
   "Each attempt is limited to 500 native control steps; layouts follow a fixed order.",
   "Export per-step actions, T+1 observations, three camera streams, simulation timestamps and provenance.",
   "All concurrent attempts share a 4,320-second deadline and fixed resource quotas."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/F03_insert_tubes/TASK.md",
  "art": "F03",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "Validated trajectory dataset",
  "stepLimit": 500
 },
 {
  "id": "F04",
  "name": "Toast preparation trajectory collection",
  "en": "Toast preparation trajectory collection",
  "goal": "Select the bread, insert it into the toaster, arrange the objects and operate the lever. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "Task-defined robot",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "A fixed task environment, sequentially assigned layouts, instructions, allowed object state, robot state and three RGB views.",
  "proof": "Only complete exports validated before the deadline count. Let B be the best valid native score, S the time to the first successful export and T = 4,320 seconds. With a successful trajectory, score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2; otherwise score = B / 1.2.",
  "beats": [
   "Plan collection and resources",
   "Execute and record attempts",
   "Export and validate trajectories"
  ],
  "checks": [
   "Each attempt is limited to 1400 native control steps; layouts follow a fixed order.",
   "Export per-step actions, T+1 observations, three camera streams, simulation timestamps and provenance.",
   "All concurrent attempts share a 4,320-second deadline and fixed resource quotas."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/F04_make_toast/TASK.md",
  "art": "F04",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "Validated trajectory dataset",
  "stepLimit": 1400
 },
 {
  "id": "F05",
  "name": "Nut-and-bolt assembly trajectory collection",
  "en": "Nut-and-bolt assembly trajectory collection",
  "goal": "Assemble three matching-color nut-and-bolt pairs, release the gripper and return the arm. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "Task-defined robot",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "A fixed task environment, sequentially assigned layouts, instructions, allowed object state, robot state and three RGB views.",
  "proof": "Only complete exports validated before the deadline count. Let B be the best valid native score, S the time to the first successful export and T = 4,320 seconds. With a successful trajectory, score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2; otherwise score = B / 1.2.",
  "beats": [
   "Plan collection and resources",
   "Execute and record attempts",
   "Export and validate trajectories"
  ],
  "checks": [
   "Each attempt is limited to 1900 native control steps; layouts follow a fixed order.",
   "Export per-step actions, T+1 observations, three camera streams, simulation timestamps and provenance.",
   "All concurrent attempts share a 4,320-second deadline and fixed resource quotas."
  ],
  "video": "Record the task input, physical execution and final evaluation together.",
  "note": "",
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/d5e0c5c31ace568758e12b27f4d568b3cc6a972f/ai4robot/tasks/F05_fasten_screws/TASK.md",
  "art": "F05",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "Validated trajectory dataset",
  "stepLimit": 1900
 }
];
