/* English task summaries checked against the pinned release specifications; source hashes identify the reviewed text. */
window.CATALOG={
 "version": "ege-2026-12-03",
 "taskCount": 73,
 "mainInstances": 235,
 "controlInstances": 31,
 "commit": "e721dcb088ed5d02796926cff73d9fc202769f7c",
 "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/docs/TASKS.md",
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
   "Separate the orange key and blue keeper without intersection, leaving at least 25 mm between their full horizontal bounds.",
   "Place each complete part inside its matching color region, supported by the tabletop; any resting orientation is accepted.",
   "Open both grippers to at least 0.9, remove robot contact and return both TCPs within 1 cm per axis and 5° of their initial poses.",
   "Hold all completion conditions for 1 second, with part and TCP drift no greater than 3 mm and 2°."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A01_dual_arm_puzzle/TASK.md",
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
  "art": "A01",
  "sourceHash": "77f1437d3b1eb0a116b31638c2fadf99011cd1366859ecdfc47eff06b8e21455",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout; no command or control-step limit",
  "scoringNote": "Stages accumulate to 5, 65, 85, 95 and 100 points. A later achieved stage includes the earlier stage credits; an unsuccessful valid run keeps its progress score."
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
   "Use the socket whose indicator is lit; the other two sockets are not valid targets.",
   "Seat the plug face within ±2 mm of the board, with lateral error at most 1.5 mm and axis error at most 10°; all three pins must enter their holes.",
   "Release the plug, open both grippers and return both arms; keep the seated plug and returned arms stable for at least 1 second.",
   "After initial insertion into any socket, withdrawing the plug permanently freezes the earned score and prevents completion."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A02_plug_insertion/TASK.md",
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
  "art": "A02",
  "sourceHash": "1af36bd8a8dde3d0b5bc30f3c980aaebca0c5bddf8ca47f37f333ca4ba8e74a3",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout; no command or control-step limit",
  "scoringNote": "The five stages accumulate to 5, 20, 80, 95 and 100 points. An unsuccessful valid run keeps its earned progress."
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
   "Press the physical keys with gripper fingers; a shifted character requires one arm on Shift and the other on its character key.",
   "Characters appear only after that key and all earlier pressed keys, including Shift, are released; holding a key does not repeat it.",
   "The first Enter submission locks the text. Match every character, including case, symbols and spaces, release all keys, then return both TCPs within 5 mm and 0.03 rad for 0.4 seconds.",
   "Key travel beyond 4.5 mm or finger penetration beyond 0.5 mm permanently freezes the score."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A03_keyboard_typing/TASK.md",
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
  "art": "A03",
  "sourceHash": "d3281c95291cf4336fb3d548d9f575d392bebb1ec64c908bba6d79ff274192a8",
  "deliverable": "Robot control program",
  "scoringNote": "Text credit is 50 × correct-prefix length / max(1, target length, entered length); the correct first submission adds 35 and full completion adds 15."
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
   "Make exactly three segments, each at least 20 mm long and 5% of the original mass; equal lengths are not required.",
   "During each cut, one arm holds the knife and the other supports the uncut cucumber with both fingers; separate both sides over the full cut surface by at least 2 mm.",
   "Fragments below 1% mass do not count as segments; more than 1% total debris, undersized segments or extra segments cause permanent failure.",
   "Return the knife to both supports in its initial blade-down orientation, fully open both grippers and leave all segments on the board stable for 1 second."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A04_cucumber_slicing/TASK.md",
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
  "art": "A04",
  "sourceHash": "5ed1a79f37bbb385c69319732248b9cd31b2edfcde17ea115e6bc25689a293bb",
  "deliverable": "Robot control program",
  "scoringNote": "Each of the two valid cuts earns 30 points. The 10-point separation-and-stability stage requires no earlier failure; unsuccessful attempts are capped at 99."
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
  "input": "The same landscape reference (sunset, branches and birds), a blank sheet, a dry spring-loaded brush already held by a fixed-base Franka Panda, eight paint wells, head/wrist RGB images, camera calibration and TCP state. Ten layouts vary paper translation/yaw and the initial brush-holding wrist angle.",
  "proof": "The rendered physical painting receives 50 points from image comparison and 50 from a visual judge. Actual brush marks and a quality score of at least 80 produce a task score of 100; otherwise a marked painting retains its quality score and a blank sheet scores 0.",
  "beats": [
   "Inspect the reference",
   "Load paint and draw",
   "Compare the final painting"
  ],
  "checks": [
   "Make marks through actual brush-tip contact with the paper; the spring-loaded tip controls stroke width from 1 to 18 mm.",
   "Load paint by physically dipping into a well. A full load paints 0.25 m at full strength, then fades over another 0.10 m; lifting ends a stroke.",
   "Reproduce the same landscape reference on the blank paper; color wells refill and replace the brush color without mixing colors on the brush."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A05_brush_drawing/TASK.md",
  "art": "A05",
  "sourceHash": "488e8e67f4e6255fcb06f43f024c72306d47d5baa2b1ab8c9b5a656c2ab85639",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout; no command or control-step limit",
  "scoring": [
   [
    "Image comparison",
    50
   ],
   [
    "Visual judge",
    50
   ]
  ],
  "scoringNote": "These are quality-score components. A marked painting reaching quality 80 is reported as task score 100; unavailable judging infrastructure invalidates the run."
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
   "Put the longest baguette into the basket, then the shortest onto the white plate, then the soup can into the basket; each placement must still hold at the end.",
   "The target objects must rest on the basket floor or plate, rather than hover in a grasp. The two other baguettes and sugar box must move no more than 5 cm horizontally.",
   "After the ordered placements, release all three targets and return both arms to their initial TCP poses; maintain the complete state for 1 second."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A06_semantic_pick_place/TASK.md",
  "art": "A06",
  "sourceHash": "d00021ac2e87bf58fe35d8e2eff147b355e6cf326afc637a5c618e16e6806ba0",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout; no command or control-step limit",
  "scoringNote": "Placement totals 80 points: 27.2 for the longest bread, 26.4 for the shortest and 26.4 for the can, with partial approach/lift credit at the first unfinished step. Release and arm return add 15; stability adds 5. Broken final placements lose their credit."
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
   "Pick up the 6.3 cm cube, initially scrambled by one move, and rotate its layers using real hand/object contact.",
   "Restore all nine green stickers on the green-center face in a legal aligned cube state. Rotating the whole cube does not change this score.",
   "Return and release the cube on the table, with low linear/angular velocity for 1 second; it must still be released and stationary at final judging."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A07_rubiks_cube/TASK.md",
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
  "art": "A07",
  "sourceHash": "af1efa41859e019566eb8bc6dac51108f108df4a70b20af565c977faa143d8c3",
  "deliverable": "Robot control program",
  "scoringNote": "Pickup earns 5; the fraction of the three missing green stickers restored earns up to 85; tabletop return, release and stability earn 10. An unsuccessful run is capped at 99."
 },
 {
  "id": "A08",
  "name": "Apple-stem grasping and gentle placement",
  "en": "Apple-stem grasping and gentle placement",
  "goal": "Pinch the apple stem between the thumb and index finger, lift the apple, carry it above the white plate, lower it gently and release it only after it rests on the plate.",
  "robot": "Unitree G1 + Wuji hands",
  "group": "dexterity",
  "track": "A",
  "category": "manipulation_interaction",
  "input": "An apple with a 4.4 mm nominal stem, a white plate, head/third-person/palm RGB views, camera calibration and measured Unitree G1/Wuji wrist and finger state; ten stored physical layouts.",
  "proof": "A stem-only grasp lifts the apple center at least 10 cm above the table for 1 second, carries it over the plate, lowers it gently while still pinched and leaves it released on the plate, stationary for 1 second.",
  "beats": [
   "Pinch the stem and lift the apple",
   "Carry over the white plate and lower gently",
   "Release only after support and wait 1 second"
  ],
  "checks": [
   "Use the thumb and index finger of the same hand on the stem; establish valid contact for at least 0.2 seconds.",
   "Lift the apple center at least 10 cm for 1 second, then carry it above the plate without touching the plate prematurely.",
   "Keep fingertip contact when the apple first touches the plate; downward speed during the preceding 0.05 seconds must not exceed 0.15 m/s.",
   "Any hand touching the fruit body, a broken stem, an off-table drop or an unsupported/fast plate landing freezes progress and prevents completion.",
   "Release the stem after placement and keep the apple stationary on the plate for at least 1 second."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A08_apple_stem_grasp/TASK.md",
  "art": "A08",
  "sourceHash": "cbb2c0a8bbfdc793e3a1db931ff1223d4b7b92eef21e73995eac2ff0d484f054",
  "deliverable": "Robot control program",
  "scoring": [
   [
    "Valid stem grasp",
    5
   ],
   [
    "Lift and hold",
    20
   ],
   [
    "Carry over the plate",
    20
   ],
   [
    "Gentle placement",
    25
   ],
   [
    "Released stable apple",
    30
   ]
  ],
  "scoringNote": "The final 30 points require full completion. An unsuccessful attempt scores at most 70; mistakes freeze previously earned progress.",
  "budget": "1 hour per layout; Harbor imposes no command or control-step limit"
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
   "Walk to the requested colored floor ball and support it with at least two links of the same hand; stand with the ball center at least 0.25 m high.",
   "Carry the ball to the table and place its center inside the requested 12 cm target region at tabletop height.",
   "Keep the ball in its target with low linear/angular velocity and the robot standing for 50 control steps at 25 Hz (2 seconds). Falls, excessive speed or losing the ball prevent completion."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A09_humanoid_pick_ball/TASK.md",
  "art": "A09",
  "sourceHash": "50c40b3770794c151a2ed2c22741c0dd48f294b253a2fede6dd005312f71d5e3",
  "deliverable": "Robot control program",
  "scoring": [
   [
    "Approach ball",
    5
   ],
   [
    "Hand contact",
    5
   ],
   [
    "Stand holding ball",
    20
   ],
   [
    "Carry to table",
    5
   ],
   [
    "Place in target region",
    25
   ],
   [
    "Stable completion for 2 seconds",
    40
   ]
  ],
  "scoringNote": "An unsuccessful attempt scores at most 60. After a physical failure, previously earned points remain but no more are added."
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
  "input": "A shelf-mounted can, a dividing wall with a doorway, a table with a green target on the far side, two floor cartons, RGB observations and measured G1 locomotion/arm state. Ten layouts vary spawn and carton placement.",
  "proof": "The robot and can cross the door while the can is carried, then the can is released and stable in the requested region.",
  "beats": [
   "Retrieve from the shelf",
   "Carry through the doorway",
   "Place and release"
  ],
  "checks": [
   "Grasp the can on the shelf with at least two links of one hand, lift it 8 cm and hold the grasp for 1 second.",
   "Carry both the robot and can from the near side through the door plane to the far side. Losing the carry for more than 0.2 seconds before crossing requires a new near-side entry.",
   "Release the can in the green table region beyond the wall and leave it with low linear/angular velocity for 1 second.",
   "Avoid falling or displacing either floor carton by more than 5 cm or tilting it more than 30°; these events freeze progress."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A10_humanoid_waypoints/TASK.md",
  "art": "A10",
  "sourceHash": "debf8c85b0f46c739c3e1fc46df9f30c9b91da673a2816dfa68e2c924446d309",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout",
  "scoring": [
   [
    "Approach shelf",
    5
   ],
   [
    "Hand contact with can",
    5
   ],
   [
    "Stable lift",
    20
   ],
   [
    "Carry through doorway",
    30
   ],
   [
    "Released stable placement",
    40
   ]
  ],
  "scoringNote": "Stages retain earned credit. Full completion requires 100 points and no fall or carton disturbance; unsuccessful attempts are capped at 99."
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
  "input": "A pen already held by the fixed-standing Unitree G1, a whiteboard in one of ten stored positions, head/front RGB views, camera calibration, hand poses and the target lines: i=5; j=i%3; k=j*2; k=k+i+1; print(k). Each statement occupies a separate line.",
  "proof": "The writing matches the target line and character structure, meets glyph criteria and is followed by pen withdrawal and right-arm return without hand–board contact.",
  "beats": [
   "Read the five-line program",
   "Write through pen contact",
   "Lift and return the arm"
  ],
  "checks": [
   "Move only the right arm and write through actual pen-tip contact; the hand itself must not touch the board and marks cannot be erased.",
   "Match the five target lines and their character counts, with at least 70% of glyphs matching the frozen font and a shared character height of at least 10 mm.",
   "After the final mark, withdraw the pen and return the right arm: joint error at most 0.05 rad, hand-position error at most 1 cm and orientation error at most 5°, held for 0.5 seconds.",
   "Hand–board contact permanently stops new ink and completion; earlier marks keep their score."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A11_humanoid_writing/TASK.md",
  "art": "A11",
  "sourceHash": "aced44e6777e798714772402a7cb1396335e506e6cde69da039fed9b67e18153",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout for the coding-agent track; no command limit",
  "scoringNote": "Without completion: min(99, 5 for ink + up to 10 for two distinct strokes + 85 × (0.8 × matched-character fraction + 0.2 × coverage) × (1 − excess-ink fraction)). Full completion earns 100."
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
   "Lift the jug before pouring; its initial liquid volume equals the cup capacity up to the fixed halfway red line.",
   "Transfer all of that liquid into the cup. Spilled liquid stays in the scoring denominator; liquid retained in the jug or above the cup rim does not count as transferred.",
   "Return the jug to the table and both arms to their initial joint configuration, within 0.05 rad per joint and 0.05 rad/s, and let them settle."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A12_pour_to_level/TASK.md",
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
  "art": "A12",
  "sourceHash": "fbbc0ce679cb83460e3484f6db7a44836278e1bdc24890cd1e3409b56200222b",
  "deliverable": "Robot control program",
  "scoringNote": "Return credit is 20 × the fraction of initial liquid inside the cup and requires an earlier jug lift. Full completion requires all initial liquid in the cup, the returned jug and returned arms."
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
   "Use the already-threaded continuous lace, whose two ends begin untied, to form one single knot; a bow is not required.",
   "Bring the knot near the shoe, set both ends on the table, open and withdraw both grippers.",
   "Leave the released knot stable for 3 seconds. A knot that later comes undone loses full-completion credit."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A13_shoelace_tying/TASK.md",
  "art": "A13",
  "sourceHash": "396b573f4d57c480af5babbc51bae9f97ad6c421c41b72ef9fc5faf2de3ef6cf",
  "deliverable": "Robot control program",
  "scoringNote": "Cumulative milestones are 5 / 15 / 35 / 60 / 80 / 100: cross-strand grasp, outward pull, single knot, knot near the shoe, released ends on the table, and a 3-second hold. A valid final state can earn full credit even when intermediate detections were missed."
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
   "Support the mug with the left hand for 0.25 seconds; make opposing right-hand contact on the sponge and lift it at least 2 cm.",
   "Compress the principal material span to at most 82% of rest length before passing through the rim.",
   "Place at least 85% of sponge nodes inside the mug cavity and 80% below the rim, with its center of mass at least 12 mm below the rim.",
   "Release both objects for 1 second; mug tilt must stay within 15° and displacement within 5 cm, with each hand at least 27.5 mm from its object."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A14_compress_sponge_into_mug/TASK.md",
  "art": "A14",
  "sourceHash": "73b9ae2acf0d4142997543e7785fb4bd5cf0e2fc9c0c14efc40c0bb69543b5fa",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout; at most 240 seconds of simulated actions",
  "scoringNote": "The native succeed event determines completion (100 points). Cumulative stages remain below 100 on failure; unreadable or non-finite physics, material or camera data invalidate the run."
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
   "Begin from a stable flat towel and establish a first half-fold followed by a distinct two-fold configuration; the directions may be the same or different.",
   "Meet the material-point fold templates, including first-fold error at most 22 mm and the two-fold shape, stretch, support and table-workspace constraints.",
   "Withdraw both hands by at least 65 mm and leave the supported towel stable for 15 control frames at 30 Hz (0.5 seconds)."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A15_fold_towel_twice/TASK.md",
  "art": "A15",
  "sourceHash": "159b246e2e5b887a53ef76abb4bcfc308e848a5086267a3ba4ff2d0ba6b28b1d",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout; at most 180 seconds of simulated actions",
  "scoringNote": "The native succeed event determines completion (100 points); fold-stage progress alone cannot count as completion. Invalid material, physics or camera readings invalidate the run."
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
   "Use both hands to make verified contact or local indentation, then lift the pillow at least 30 mm clear of the table for three physics substeps.",
   "Place at least 90% inside the carton; at least 98% of the portion below the rim must lie inside its side walls. Tilted placement and raised corners are allowed.",
   "Withdraw each complete hand envelope by at least 90 mm. After six released substeps, hold a stable packed state for 1 second, without inverted tetrahedra or floor penetration.",
   "Stability requires RMS node speed at most 0.025 m/s, 99th-percentile speed at most 0.080 m/s and at most 1% overspeed nodes, with stable actual frame-to-frame displacement."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/A16_pack_pillow/TASK.md",
  "art": "A16",
  "sourceHash": "9de416d1e1cfc977e5bf7e1b778d19c03d2d3ddc4bf0adba7a967a4679e25c51",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout; at most 180 seconds of simulated actions",
  "scoringNote": "Full completion is the native succeed event (100 points). Stage progress remains below 100 on failure; invalid material, physics or camera readings invalidate the run."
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
  "input": "Apple, pear and blue storage jar, matching markers, and the real demonstration of their color–shape correspondences. Main evaluation uses rule C, the resample scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies all three object-to-marker matches. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Map colors to shapes",
   "Move each object",
   "Verify all matches"
  ],
  "checks": [
   "Infer which marker shape corresponds to each object color.",
   "Place the apple, pear and blue jar on their corresponding markers.",
   "End the GUI attempt with all three objects in their required locations."
  ],
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B01_color_shape_matching/TASK.md",
  "art": "B01",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of color–shape matching",
  "sourceHash": "0b36f4fa167a6772910b6b133a8c996d1a18ae1553f9c112fed9f83f8752246c",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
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
  "input": "Five nesting dolls of different sizes and the real demonstration of the required size order. Main evaluation uses rule C, the resample scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies the five-doll ordering. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Observe the ordering",
   "Arrange five dolls",
   "Verify the sequence"
  ],
  "checks": [
   "Read the size order shown in the demonstration.",
   "Arrange all five nesting dolls in a single far-to-near line.",
   "Preserve the demonstrated ordering in the final line."
  ],
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B02_size_ordering/TASK.md",
  "art": "B02",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of size-ordering rule learning",
  "sourceHash": "d9f87c0383734cde1aed83a0154f8cc8ea4b0e0af5bb565648ac4722f3622b4a",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
 },
 {
  "id": "B03",
  "name": "Multi-attribute grouping and delivery",
  "en": "Multi-attribute grouping and delivery",
  "goal": "Infer the demonstrated cookie grouping, pack three groups of three into separate transparent boxes, put the boxes in the order tote and deliver batch 2 to station 2, leaving spares on the rack.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "Clearly distinguishable colored/shape cookies, three transparent boxes, the order tote, spare items on their rack, and the grouping demonstration. The public order is batch 2 for target station 2. Main evaluation uses rule C, the resample scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies the complete, unmixed three-box delivery and retained spares. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Infer groups",
   "Pack three distinct sets",
   "Deliver the order"
  ],
  "checks": [
   "Prepare three complete groups of three cookies according to the demonstration.",
   "Pack each group in its own transparent box without mixing groups, then pack all three boxes into the order tote.",
   "Deliver the tote to station 2 and leave spare items on the original rack."
  ],
  "layouts": 1,
  "controls": 8,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B03_grouping_delivery/TASK.md",
  "art": "B03",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of multi-attribute grouping and delivery",
  "sourceHash": "6317cc367d5aed215f26f97182bbfd787b8b97f4eb0b204d911628affcc55bec",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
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
  "input": "Four fruits starting in a two-by-two arrangement, a four-cell target frame and the real demonstration of the planar transformation. Main evaluation uses rule C, the resample scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies the four transformed fruit placements. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Observe the transformation",
   "Map source to target cells",
   "Place all four fruits"
  ],
  "checks": [
   "Infer the transformation between the demonstrated source and destination layouts.",
   "Move all four fruits from the two-by-two start into the target frame.",
   "Preserve each fruit’s required transformed cell assignment."
  ],
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B04_spatial_transformation/TASK.md",
  "art": "B04",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of planar layout transformation",
  "sourceHash": "fe9f9a01c198a4a3de707d139d9d5184b4295a4b664dee5fdd17deac3a80bb59",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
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
  "input": "A drawer containing selectable objects, a white target sheet and the demonstration of the selected object color. Main evaluation uses rule C, the resample scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies the chosen color, target placement and closed drawer. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Inspect the demonstrated choice",
   "Retrieve the matching object",
   "Place and close the drawer"
  ],
  "checks": [
   "Open the drawer and identify an object matching the demonstrated color.",
   "Take one matching object and place it on the white target sheet.",
   "Close the drawer after placement."
  ],
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B05_drawer_selection/TASK.md",
  "art": "B05",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of drawer selection and reset",
  "sourceHash": "9a4ddef6f524c9058c1c2feb9d191061c60aac7898e929ddc8e0e174648d42a3",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
 },
 {
  "id": "B06",
  "name": "Quantity replenishment and delivery",
  "en": "Quantity replenishment and delivery",
  "goal": "Replenish the batch-2 tray with red, yellow and blue buttons to match the demonstrated colors and totals, keeping valid existing items, then package and deliver it to station 2 without spare supplies.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "Red, yellow and blue buttons, the order tray with valid existing contents, spare supplies and the demonstration of required colors/totals. The public order is batch 2 for target station 2. Main evaluation uses rule C, the resample scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies the replenished tray totals, delivery and retained spares. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Infer totals and colors",
   "Replenish the tray",
   "Pack and deliver"
  ],
  "checks": [
   "Infer the color assignment and required total in each shape region.",
   "Count valid buttons already in the tray and replenish only the missing amounts; do not clear and reload it.",
   "Package and deliver the prepared tray to station 2 without sending spare supplies."
  ],
  "layouts": 1,
  "controls": 8,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B06_replenishment_delivery/TASK.md",
  "art": "B06",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of quantity replenishment and delivery",
  "sourceHash": "dc832149796d2331939731ac2e551f9923cb4a8313d7c2fda0928188aefdaf01",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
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
  "input": "A mallet, an eight-key instrument and the real demonstration of its required key sequence. Main evaluation uses rule C, the replay scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies the mallet strike order. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Watch the key sequence",
   "Pick up the mallet",
   "Reproduce the sequence"
  ],
  "checks": [
   "Identify the ordered key sequence in the demonstration.",
   "Use the mallet to strike the eight-key instrument.",
   "Reproduce the demonstrated key order."
  ],
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B07_mallet_sequence/TASK.md",
  "art": "B07",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of mallet sequence learning",
  "sourceHash": "80655cc5b5334962da83ab03f2772d82e4878445b11fa16c901c30e41e611f24",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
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
  "input": "Movable guide strips, a releasable ball, shape-marked regions and the real demonstration of the chosen target region. Main evaluation uses rule C, the resample scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies the released ball passing through the selected region. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Identify the demonstrated region",
   "Arrange the guides",
   "Release and observe the ball"
  ],
  "checks": [
   "Identify the shape region selected by the demonstration.",
   "Arrange guide strips to guide the released ball.",
   "Release the ball and make it pass through that region."
  ],
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B08_ball_guidance/TASK.md",
  "art": "B08",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of guide placement and ball rolling",
  "sourceHash": "3d45fbc0892bd61c5b5cfd5163835a343351b3a6d5e77a1801450eb64188d786",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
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
  "input": "Foldable cardboard on a table and the real demonstration of the required angle category. Main evaluation uses rule C, the replay scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies the released cardboard’s angle and supported shape. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Infer the angle category",
   "Fold the cardboard",
   "Release and verify"
  ],
  "checks": [
   "Infer the demonstrated angle category.",
   "Fold the cardboard with one face against the table.",
   "Release the cardboard while retaining the demonstrated folded shape."
  ],
  "layouts": 1,
  "controls": 1,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B09_fold_angle/TASK.md",
  "art": "B09",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of cardboard fold-angle learning",
  "sourceHash": "291b6e27a43388c714ce2c25a07bf1729f091a9b18ec2599fddbb8a1d328907e",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
 },
 {
  "id": "B10",
  "name": "Card flipping and conditional selection",
  "en": "Card flipping and conditional selection",
  "goal": "Flip the first two cards from the left, apply the demonstrated red/black selection rule and place the selected cards in the box, leaving the rest in place.",
  "robot": "ICLWorld robot",
  "group": "manipulate",
  "track": "E",
  "category": "embodied_learning_adaptation",
  "input": "A row of cards, a receiving box and the real demonstration of the red/black selection rule. Main evaluation uses rule C, the replay scene condition and real video; its matched text-rule condition is a separate control.",
  "proof": "The native judge verifies the flipped cards, rule-based selection and retained unselected cards. Completion scores 100; a complete valid failure scores 0. Process scores are recorded separately, and a model’s own completion claim is not a judgment.",
  "beats": [
   "Reveal the cards",
   "Apply the conditional rule",
   "Box the selected cards"
  ],
  "checks": [
   "Flip the first two cards from the left.",
   "Apply the demonstrated red/black rule to select the appropriate cards.",
   "Put only the selected cards in the box and retain the other cards."
  ],
  "layouts": 1,
  "controls": 8,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/B10_card_selection/TASK.md",
  "art": "B10",
  "budget": "4 hours (14,400 seconds) and at most 500 physical actions; environment/interface fault waiting is excluded",
  "deliverable": "Physical GUI execution of card flipping and conditional selection",
  "sourceHash": "b17c025cc08f1530cfd38c3774b2354632c6bca8cf8c463a9c22981f0f81c000",
  "scoringNote": "Main evaluation uses configuration 0 and fixed seed 4201. The matched text-rule control and any supplementary configurations are reported separately. At timeout the environment stops and scores its current state."
 },
 {
  "id": "C01",
  "name": "Atwood apparatus with ground contact",
  "en": "Atwood apparatus with ground contact",
  "goal": "Simulate an Atwood machine: two balls of 2 kg and 1 kg are joined by a massless, inextensible thin rope over a frictionless fixed pulley, and released from rest at the same height. The heavy ball hits the horizontal ground and does not bounce; let the system keep evolving. Ignore air drag.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Simulate an Atwood machine: two balls of 2 kg and 1 kg are joined by a massless, inextensible thin rope over a frictionless fixed pulley, and released from rest at the same height. The heavy ball hits the horizontal ground and does not bounce; let the system keep evolving. Ignore air drag. Coordinates use z-up and gravity 9.81 m/s². The public scene contract is input/PUBLIC_API.md with input/validate_scene.py. Ground z=0. Both balls have radius 0.1 m. The ball centers start at (-0.35,0,1.2) and (0.35,0,1.2), with zero initial velocity. Pulley center (0,0,3.5). The rope segments on the two sides are vertical along x=-0.35 and +0.35, and the length of the top wrap segment is fixed. Each ball moves only along its own vertical line. Name the balls heavy and light, and the pulley center Xform pivot.",
  "proof": "The evaluator runs the heavy and light balls, pulley and inextensible rope and produces the physics trace. Dynamics contribute 90 points and physical depiction 10. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the heavy and light balls, pulley and inextensible rope",
   "Encode the specified initial positions, masses and collision conditions",
   "Submit the JSON scene for native physics evaluation"
  ],
  "checks": [
   "Represent the heavy and light balls, pulley and inextensible rope with the physical properties and interactions in this experiment.",
   "Let native physics generate motion; do not prescribe object trajectories, overwrite evolving states or advance the clock directly.",
   "Submit exactly one self-contained submission/scene.json. Local parsing is allowed; simulation self-checks are not available. Do not submit Python callbacks, USD files or self-generated scoring evidence."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C01_atwood/TASK.md",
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
  ],
  "sourceHash": "987a7761b02095659f8302f27ea5de1638a5ab73fcee4a2f1fe689a30cbc4693"
 },
 {
  "id": "C02",
  "name": "Flexible-rope collision pendulum",
  "en": "Flexible-rope collision pendulum",
  "goal": "Simulate a 1 kg ball with radius 0.1 m hangs from a 1 m massless, inextensible soft rope. A 0.5 kg small ball with radius 0.04 m hits the resting big ball horizontally at 18 m/s and sticks to it. Ignore air and pivot friction.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Simulate a 1 kg ball with radius 0.1 m hangs from a 1 m massless, inextensible soft rope. A 0.5 kg small ball with radius 0.04 m hits the resting big ball horizontally at 18 m/s and sticks to it. Ignore air and pivot friction. Coordinates use z-up and gravity 9.81 m/s². The public scene contract is input/PUBLIC_API.md with input/validate_scene.py. Pivot starts at (0,0,1.5), big ball center (0,0,0.5), incoming ball center (-0.6,0,0.5), initial velocity along +x, motion in the xz plane. Name the balls bob and projectile, and the pivot Xform pivot.",
  "proof": "The evaluator runs the bob, sticking projectile, pivot and flexible rope and produces the physics trace. Dynamics contribute 90 points and physical depiction 10. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the bob, sticking projectile, pivot and flexible rope",
   "Encode the specified initial positions, masses and collision conditions",
   "Submit the JSON scene for native physics evaluation"
  ],
  "checks": [
   "Represent the bob, sticking projectile, pivot and flexible rope with the physical properties and interactions in this experiment.",
   "Let native physics generate motion; do not prescribe object trajectories, overwrite evolving states or advance the clock directly.",
   "Submit exactly one self-contained submission/scene.json. Local parsing is allowed; simulation self-checks are not available. Do not submit Python callbacks, USD files or self-generated scoring evidence."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C02_rope_collision/TASK.md",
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
  ],
  "sourceHash": "2b3240492511f8c5581b6710405f629e0f8e59fea22fe474e4d1ae5534bbd6f6"
 },
 {
  "id": "C03",
  "name": "Cart and flexible-rope pendulum",
  "en": "Cart and flexible-rope pendulum",
  "goal": "Simulate a 0.5 kg cart can move freely along a frictionless horizontal track. From a pivot on the cart, a 1 m massless, inextensible soft rope hangs a 1 kg ball with radius 0.1 m. A 0.5 kg small ball with radius 0.04 m hits the resting hanging ball horizontally at 30 m/s and sticks to it. Ignore air drag.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Simulate a 0.5 kg cart can move freely along a frictionless horizontal track. From a pivot on the cart, a 1 m massless, inextensible soft rope hangs a 1 kg ball with radius 0.1 m. A 0.5 kg small ball with radius 0.04 m hits the resting hanging ball horizontally at 30 m/s and sticks to it. Ignore air drag. Coordinates use z-up and gravity 9.81 m/s². The public scene contract is input/PUBLIC_API.md with input/validate_scene.py. Pivot starts at (0,0,1.5), big ball center (0,0,0.5), incoming ball center (-0.6,0,0.5), initial velocity along +x, motion in the xz plane. Name the balls bob and projectile, and the pivot Xform pivot. The cart starts at rest, center of mass (0,0,0.12). Name the cart body cart. The support frame is massless.",
  "proof": "The evaluator runs the freely moving cart, pivot, bob and sticking projectile and produces the physics trace. Dynamics contribute 90 points and physical depiction 10. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the freely moving cart, pivot, bob and sticking projectile",
   "Encode the specified initial positions, masses and collision conditions",
   "Submit the JSON scene for native physics evaluation"
  ],
  "checks": [
   "Represent the freely moving cart, pivot, bob and sticking projectile with the physical properties and interactions in this experiment.",
   "Let native physics generate motion; do not prescribe object trajectories, overwrite evolving states or advance the clock directly.",
   "Submit exactly one self-contained submission/scene.json. Local parsing is allowed; simulation self-checks are not available. Do not submit Python callbacks, USD files or self-generated scoring evidence."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C03_cart_rope/TASK.md",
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
  ],
  "sourceHash": "67e692e058896f6a050c14a104c58eefb6587054e20efec306e44a9b853815ee"
 },
 {
  "id": "C04",
  "name": "Rigid-rod collision pendulum",
  "en": "Rigid-rod collision pendulum",
  "goal": "Simulate a ballistic pendulum: a 1 kg ball with radius 0.1 m is joined to a fixed hinge by a 1 m massless rigid rod. A 0.5 kg small ball with radius 0.04 m hits the resting big ball horizontally at 6 m/s and sticks to it. Ignore air and hinge friction.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Simulate a ballistic pendulum: a 1 kg ball with radius 0.1 m is joined to a fixed hinge by a 1 m massless rigid rod. A 0.5 kg small ball with radius 0.04 m hits the resting big ball horizontally at 6 m/s and sticks to it. Ignore air and hinge friction. Coordinates use z-up and gravity 9.81 m/s². The public scene contract is input/PUBLIC_API.md with input/validate_scene.py. Pivot starts at (0,0,1.5), big ball center (0,0,0.5), incoming ball center (-0.6,0,0.5), initial velocity along +x, motion in the xz plane. Name the balls bob and projectile, and the pivot Xform pivot.",
  "proof": "The evaluator runs the rigid rod, hinge, bob and sticking projectile and produces the physics trace. Dynamics contribute 90 points and physical depiction 10. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the rigid rod, hinge, bob and sticking projectile",
   "Encode the specified initial positions, masses and collision conditions",
   "Submit the JSON scene for native physics evaluation"
  ],
  "checks": [
   "Represent the rigid rod, hinge, bob and sticking projectile with the physical properties and interactions in this experiment.",
   "Let native physics generate motion; do not prescribe object trajectories, overwrite evolving states or advance the clock directly.",
   "Submit exactly one self-contained submission/scene.json. Local parsing is allowed; simulation self-checks are not available. Do not submit Python callbacks, USD files or self-generated scoring evidence."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C04_rod_collision/TASK.md",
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
  ],
  "sourceHash": "9a7b04d41b82caa1675183efe29eaf49badbdc4a443577545b0e7055899e2447"
 },
 {
  "id": "C05",
  "name": "Spring-coupled carts and ball collision",
  "en": "Spring-coupled carts and ball collision",
  "goal": "A spring connects a launcher and a receiving cart on a horizontal track. After release, a uniform solid sphere rolls off the launcher ramp, flies through the air, and strikes an elastically hinged wooden panel on the receiving cart off center. Simulate the entire process. Required body names: launcher, receiver, ball, block.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A spring connects a launcher and a receiving cart on a horizontal track. After release, a uniform solid sphere rolls off the launcher ramp, flies through the air, and strikes an elastically hinged wooden panel on the receiving cart off center. Simulate the entire process. Required body names: launcher, receiver, ball, block. The scene contract is input/PUBLIC_API.md, input/interface.py and input/SUBMISSION.md.",
  "proof": "The evaluator runs the launcher, receiver, ball and elastically hinged block and produces the physics trace. Physics contributes 80 points and physical depiction 20. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the launcher, receiver, ball and elastically hinged block",
   "Encode the specified couplings, motion and collision conditions",
   "Submit the Python scene for native physics evaluation"
  ],
  "checks": [
   "Represent the launcher, receiver, ball and elastically hinged block with the physical properties and interactions in this experiment.",
   "Implement the complete coupled experiment through the provided scene API and submission contract.",
   "Submit exactly one self-contained submission/scene.py. Local parsing is allowed; simulation self-checks are not available."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C05_spring_carts_collision/TASK.md",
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
  ],
  "sourceHash": "c012be589afae7310c8c98daebd82ff1ffdd9ce3d1c5eeaa7db34e380a206e6f"
 },
 {
  "id": "C06",
  "name": "Pendulum, rocker and buffered cart",
  "en": "Pendulum, rocker and buffered cart",
  "goal": "A freely moving cart carries a rocker with an elastic rotational joint. A pendulum hangs from a point offset from the rocker pivot. A uniform solid sphere rolls along the rocker toward its end spring and rebounds. During motion, the cart strikes a track buffer spring. Simulate the entire system. Required body names: cart, rocker, pendulum, ball.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A freely moving cart carries a rocker with an elastic rotational joint. A pendulum hangs from a point offset from the rocker pivot. A uniform solid sphere rolls along the rocker toward its end spring and rebounds. During motion, the cart strikes a track buffer spring. Simulate the entire system. Required body names: cart, rocker, pendulum, ball. The scene contract is input/PUBLIC_API.md, input/interface.py and input/SUBMISSION.md.",
  "proof": "The evaluator runs the cart, rocker, pendulum and rolling ball and produces the physics trace. Physics contributes 80 points and physical depiction 20. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the cart, rocker, pendulum and rolling ball",
   "Encode the specified couplings, motion and collision conditions",
   "Submit the Python scene for native physics evaluation"
  ],
  "checks": [
   "Represent the cart, rocker, pendulum and rolling ball with the physical properties and interactions in this experiment.",
   "Implement the complete coupled experiment through the provided scene API and submission contract.",
   "Submit exactly one self-contained submission/scene.py. Local parsing is allowed; simulation self-checks are not available."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C06_pendulum_platform/TASK.md",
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
  ],
  "sourceHash": "5d1b431a57f87579109a512a76c1ea32bfbb08ec5f06acbd856d6fd4f747ed6e"
 },
 {
  "id": "C07",
  "name": "Moving support and two-radius spool",
  "en": "Moving support and two-radius spool",
  "goal": "A drum with two different winding radii and finite rotational inertia is mounted on a vertically movable spring support. Light ropes on its two sides connect a falling weight and an elastically suspended load. After release, the falling weight reaches the floor. Simulate the entire process and subsequent motion. Required body names: carrier, drum, heavy, hook, load.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A drum with two different winding radii and finite rotational inertia is mounted on a vertically movable spring support. Light ropes on its two sides connect a falling weight and an elastically suspended load. After release, the falling weight reaches the floor. Simulate the entire process and subsequent motion. Required body names: carrier, drum, heavy, hook, load. The scene contract is input/PUBLIC_API.md, input/interface.py and input/SUBMISSION.md.",
  "proof": "The evaluator runs the carrier, two-radius drum, heavy weight, hook and suspended load and produces the physics trace. Physics contributes 80 points and physical depiction 20. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the carrier, two-radius drum, heavy weight, hook and suspended load",
   "Encode the specified couplings, motion and collision conditions",
   "Submit the Python scene for native physics evaluation"
  ],
  "checks": [
   "Represent the carrier, two-radius drum, heavy weight, hook and suspended load with the physical properties and interactions in this experiment.",
   "Implement the complete coupled experiment through the provided scene API and submission contract.",
   "Submit exactly one self-contained submission/scene.py. Local parsing is allowed; simulation self-checks are not available."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C07_moving_support_spool/TASK.md",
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
  ],
  "sourceHash": "fa8f4cadadee22221cf0e8b50512117b5323b73cc37df669f2553c784b21b5e2"
 },
 {
  "id": "C08",
  "name": "Rolling cylinder and movable ramp",
  "en": "Rolling cylinder and movable ramp",
  "goal": "Simulate a freely sliding ramp apparatus: a cylinder rolls down the ramp under gravity and interacts with a spring-loaded buffer plate at the bottom. Required body names: ramp, roller, buffer.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Simulate a freely sliding ramp apparatus: a cylinder rolls down the ramp under gravity and interacts with a spring-loaded buffer plate at the bottom. Required body names: ramp, roller, buffer. The scene contract is input/PUBLIC_API.md, input/interface.py and input/SUBMISSION.md.",
  "proof": "The evaluator runs the sliding ramp, roller and spring buffer and produces the physics trace. Physics contributes 80 points and physical depiction 20. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the sliding ramp, roller and spring buffer",
   "Encode the specified couplings, motion and collision conditions",
   "Submit the Python scene for native physics evaluation"
  ],
  "checks": [
   "Represent the sliding ramp, roller and spring buffer with the physical properties and interactions in this experiment.",
   "Implement the complete coupled experiment through the provided scene API and submission contract.",
   "Submit exactly one self-contained submission/scene.py. Local parsing is allowed; simulation self-checks are not available."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C08_roller_ramp_spring/TASK.md",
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
  ],
  "sourceHash": "9e821934b7057a2bfe88f99dff884daf9e5e380012bae3a329a0bdb541157b00"
 },
 {
  "id": "C09",
  "name": "Flexible net, pulley and cart",
  "en": "Flexible net, pulley and cart",
  "goal": "A cotton-thread net frame on a freely moving cart is supported by springs at its four corners. One edge of the net slides and is connected to a counterweight through a pulley with rotational inertia. A spinning ball falls obliquely into the net; the cart then strikes a spring at the end of the track. Simulate the entire process. Required body names: cart, frame, edge, pulley, counterweight, ball. Required mesh name: net.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A cotton-thread net frame on a freely moving cart is supported by springs at its four corners. One edge of the net slides and is connected to a counterweight through a pulley with rotational inertia. A spinning ball falls obliquely into the net; the cart then strikes a spring at the end of the track. Simulate the entire process. Required body names: cart, frame, edge, pulley, counterweight, ball. Required mesh name: net. The scene contract is input/PUBLIC_API.md, input/interface.py and input/SUBMISSION.md.",
  "proof": "The evaluator runs the cart, sprung net frame, sliding edge, pulley, counterweight and ball and produces the physics trace. Physics contributes 80 points and physical depiction 20. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the cart, sprung net frame, sliding edge, pulley, counterweight and ball",
   "Encode the specified couplings, motion and collision conditions",
   "Submit the Python scene for native physics evaluation"
  ],
  "checks": [
   "Represent the cart, sprung net frame, sliding edge, pulley, counterweight and ball with the physical properties and interactions in this experiment.",
   "Implement the complete coupled experiment through the provided scene API and submission contract.",
   "Submit exactly one self-contained submission/scene.py. Local parsing is allowed; simulation self-checks are not available."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C09_net_pulley_cart/TASK.md",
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
  ],
  "sourceHash": "314510f574055dcee80c9ecf269249737715713809cf697a047a521b7bbb6371"
 },
 {
  "id": "C10",
  "name": "Floating gate and communicating tanks",
  "en": "Floating gate and communicating tanks",
  "goal": "A freely moving horizontal cart carries a two-chamber water tank with a spring-return hinged gate between the chambers. A wooden float on the left chamber water surface is connected to the gate by a light rope. Accelerate the cart once and then brake it. Simulate the subsequent motion of the water, float, gate, and cart. Required body names: tank, gate, floater. Required fluid name: water.",
  "robot": "Isaac Sim / PhysX",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "A freely moving horizontal cart carries a two-chamber water tank with a spring-return hinged gate between the chambers. A wooden float on the left chamber water surface is connected to the gate by a light rope. Accelerate the cart once and then brake it. Simulate the subsequent motion of the water, float, gate, and cart. Required body names: tank, gate, floater. Required fluid name: water. The scene contract is input/PUBLIC_API.md, input/interface.py and input/SUBMISSION.md.",
  "proof": "The evaluator runs the moving tank, hinged gate, float, water and linking rope and produces the physics trace. Physics contributes 80 points and physical depiction 20. Rendering aesthetics do not increase the task score; missing infrastructure or incomplete native evidence yields no score.",
  "beats": [
   "Define the moving tank, hinged gate, float, water and linking rope",
   "Encode the specified couplings, motion and collision conditions",
   "Submit the Python scene for native physics evaluation"
  ],
  "checks": [
   "Represent the moving tank, hinged gate, float, water and linking rope with the physical properties and interactions in this experiment.",
   "Implement the complete coupled experiment through the provided scene API and submission contract.",
   "Submit exactly one self-contained submission/scene.py. Local parsing is allowed; simulation self-checks are not available."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C10_float_gate_tanks/TASK.md",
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
  ],
  "sourceHash": "d73d3d0fae790216a1b0dd20942066bfe4990c0c80c3a260e5522973b0dec107"
 },
 {
  "id": "C11",
  "name": "Interactive room reconstruction · S18",
  "en": "Interactive room reconstruction · S18",
  "goal": "Reconstruct room S18 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S18: only input/photo.jpg, a 1440 × 1920 portrait photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S18 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S18 geometry and /World/input_view from its photo",
   "Generate room S18 collision geometry, articulated furniture and assets",
   "Align room S18 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S18; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C11_room_s18/TASK.md",
  "art": "room",
  "reference": "S18",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "2fb13a5e44d2db021bedf36450d7742b8b00c578f02a47bbeaef2d3a3099ee43",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
 },
 {
  "id": "C12",
  "name": "Interactive room reconstruction · S20",
  "en": "Interactive room reconstruction · S20",
  "goal": "Reconstruct room S20 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S20: only input/photo.jpg, a 1920 × 1440 landscape photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S20 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S20 geometry and /World/input_view from its photo",
   "Generate room S20 collision geometry, articulated furniture and assets",
   "Align room S20 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S20; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C12_room_s20/TASK.md",
  "art": "room",
  "reference": "S20",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "77e94cae377cbfe082229b928580ce3a2cbca38624151fe4b5c7137d362490a5",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
 },
 {
  "id": "C13",
  "name": "Interactive room reconstruction · S86",
  "en": "Interactive room reconstruction · S86",
  "goal": "Reconstruct room S86 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S86: only input/photo.jpg, a 1440 × 1920 portrait photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S86 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S86 geometry and /World/input_view from its photo",
   "Generate room S86 collision geometry, articulated furniture and assets",
   "Align room S86 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S86; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C13_room_s86/TASK.md",
  "art": "room",
  "reference": "S86",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "2fb13a5e44d2db021bedf36450d7742b8b00c578f02a47bbeaef2d3a3099ee43",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
 },
 {
  "id": "C14",
  "name": "Interactive room reconstruction · S51",
  "en": "Interactive room reconstruction · S51",
  "goal": "Reconstruct room S51 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S51: only input/photo.jpg, a 1440 × 1920 portrait photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S51 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S51 geometry and /World/input_view from its photo",
   "Generate room S51 collision geometry, articulated furniture and assets",
   "Align room S51 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S51; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C14_room_s51/TASK.md",
  "art": "room",
  "reference": "S51",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "2fb13a5e44d2db021bedf36450d7742b8b00c578f02a47bbeaef2d3a3099ee43",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
 },
 {
  "id": "C15",
  "name": "Interactive room reconstruction · S63",
  "en": "Interactive room reconstruction · S63",
  "goal": "Reconstruct room S63 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S63: only input/photo.jpg, a 1920 × 1440 landscape photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S63 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S63 geometry and /World/input_view from its photo",
   "Generate room S63 collision geometry, articulated furniture and assets",
   "Align room S63 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S63; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C15_room_s63/TASK.md",
  "art": "room",
  "reference": "S63",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "77e94cae377cbfe082229b928580ce3a2cbca38624151fe4b5c7137d362490a5",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
 },
 {
  "id": "C16",
  "name": "Interactive room reconstruction · S84",
  "en": "Interactive room reconstruction · S84",
  "goal": "Reconstruct room S84 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S84: only input/photo.jpg, a 1920 × 1440 landscape photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S84 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S84 geometry and /World/input_view from its photo",
   "Generate room S84 collision geometry, articulated furniture and assets",
   "Align room S84 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S84; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C16_room_s84/TASK.md",
  "art": "room",
  "reference": "S84",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "77e94cae377cbfe082229b928580ce3a2cbca38624151fe4b5c7137d362490a5",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
 },
 {
  "id": "C17",
  "name": "Interactive room reconstruction · S88",
  "en": "Interactive room reconstruction · S88",
  "goal": "Reconstruct room S88 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S88: only input/photo.jpg, a 1440 × 1920 portrait photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S88 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S88 geometry and /World/input_view from its photo",
   "Generate room S88 collision geometry, articulated furniture and assets",
   "Align room S88 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S88; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C17_room_s88/TASK.md",
  "art": "room",
  "reference": "S88",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "2fb13a5e44d2db021bedf36450d7742b8b00c578f02a47bbeaef2d3a3099ee43",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
 },
 {
  "id": "C18",
  "name": "Interactive room reconstruction · S90",
  "en": "Interactive room reconstruction · S90",
  "goal": "Reconstruct room S90 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S90: only input/photo.jpg, a 1440 × 1920 portrait photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S90 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S90 geometry and /World/input_view from its photo",
   "Generate room S90 collision geometry, articulated furniture and assets",
   "Align room S90 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S90; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C18_room_s90/TASK.md",
  "art": "room",
  "reference": "S90",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "2fb13a5e44d2db021bedf36450d7742b8b00c578f02a47bbeaef2d3a3099ee43",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
 },
 {
  "id": "C19",
  "name": "Interactive room reconstruction · S98",
  "en": "Interactive room reconstruction · S98",
  "goal": "Reconstruct room S98 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S98: only input/photo.jpg, a 1440 × 1920 portrait photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S98 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S98 geometry and /World/input_view from its photo",
   "Generate room S98 collision geometry, articulated furniture and assets",
   "Align room S98 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S98; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C19_room_s98/TASK.md",
  "art": "room",
  "reference": "S98",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "2fb13a5e44d2db021bedf36450d7742b8b00c578f02a47bbeaef2d3a3099ee43",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
 },
 {
  "id": "C20",
  "name": "Interactive room reconstruction · S105",
  "en": "Interactive room reconstruction · S105",
  "goal": "Reconstruct room S105 from its single photograph as an interactive Isaac Sim scene with matching geometry, scale, layout and appearance.",
  "robot": "Isaac Sim / PhysX room scene",
  "group": "construct",
  "track": "C",
  "category": "world_modeling_reconstruction",
  "input": "Room S105: only input/photo.jpg, a 1440 × 1920 portrait photograph with no EXIF, camera pose, room geometry or scale. Infer these from this photo; tools/check_scene.py checks the submitted scene remotely in Isaac Sim 5.1.",
  "proof": "Room S105 is compared against the annotated scan through the submitted camera. Raw score = 100 × (35J + 25O + 20L + 5A) / 85 × P × (0.5 + 0.5C) × K: joints, objects, layout and appearance, multiplied by physics, completeness and scale factors.",
  "beats": [
   "Infer room S105 geometry and /World/input_view from its photo",
   "Generate room S105 collision geometry, articulated furniture and assets",
   "Align room S105 to the photo, run the full check and verify a clean rebuild"
  ],
  "checks": [
   "Model the visible structure, furniture and small objects in room S105; infer plausible hidden parts and declare assumptions.",
   "Generate geometry procedurally. No pretrained models or ready-made 3D assets; textures may use procedural patterns or material crops no larger than 128 × 128 pixels.",
   "Provide /World/input_view, a supporting floor, real colliders and operable door/drawer joints. Use a single gravity scene at 9.81 m/s².",
   "Run the full self-check at least once and rebuild the final scene from build_scene.py. The self-check does not expose ground truth or an evaluation score."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C20_room_s105/TASK.md",
  "art": "room",
  "reference": "S105",
  "deliverable": "submission/build_scene.py + scene.usda + scene_spec.json + generated assets",
  "sourceHash": "2fb13a5e44d2db021bedf36450d7742b8b00c578f02a47bbeaef2d3a3099ee43",
  "budget": "120 minutes; clean rebuild: 10 minutes and 6 GB RAM",
  "scoringNote": "A raw score of at least 75 receives the completion label and is reported as 100 only if there are no disqualifiers: invented joints, pasted photos, failed walls, scale error above 20%, nonexistent asset prims, unstable free objects or non-finite simulation. Other scenes retain their score, capped at 99.99; invalid load, camera, floor or rebuild gates score 0."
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
  "input": "laundry_detergent: 268 synchronized frames at 30 fps (8.9 s), using only the right hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.038 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The right-hand laundry_detergent sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct laundry_detergent pose, right-hand keypoints and contact at every frame",
   "Export right wrist poses and 20 Wuji finger targets",
   "Check laundry_detergent pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 268 frames with right_keypoints (N×21×3), right_contact (N), object (N×7), right_wrist (N×7) and right_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C21_laundry_detergent/TASK.md",
  "art": "interaction",
  "reference": "Laundry detergent",
  "deliverable": "output/sequence.npz: object and four right_* arrays across 268 frames",
  "sourceHash": "76981d7cfe3b5de2ab2db43781a0b77d4439b73f21c834546c23143c14bdf5f9",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "body_wash: 220 synchronized frames at 30 fps (7.3 s), using only the right hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.082 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The right-hand body_wash sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct body_wash pose, right-hand keypoints and contact at every frame",
   "Export right wrist poses and 20 Wuji finger targets",
   "Check body_wash pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 220 frames with right_keypoints (N×21×3), right_contact (N), object (N×7), right_wrist (N×7) and right_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C22_body_wash/TASK.md",
  "art": "interaction",
  "reference": "Body wash",
  "deliverable": "output/sequence.npz: object and four right_* arrays across 220 frames",
  "sourceHash": "b25776a57c88a269a0f1e3d65a8d403d658f31abd79382dc8ea7935ce519d618",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "body_lotion: 245 synchronized frames at 30 fps (8.2 s), using only the right hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.081 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The right-hand body_lotion sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct body_lotion pose, right-hand keypoints and contact at every frame",
   "Export right wrist poses and 20 Wuji finger targets",
   "Check body_lotion pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 245 frames with right_keypoints (N×21×3), right_contact (N), object (N×7), right_wrist (N×7) and right_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C23_body_lotion/TASK.md",
  "art": "interaction",
  "reference": "Body lotion",
  "deliverable": "output/sequence.npz: object and four right_* arrays across 245 frames",
  "sourceHash": "981e451db3c65f649fd9843b47ce1b9affc3c18c046d150bffca122b7776ac7b",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "G09_3: 270 synchronized frames at 30 fps (9.0 s), using only the right hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.042 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The right-hand G09_3 sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct G09_3 pose, right-hand keypoints and contact at every frame",
   "Export right wrist poses and 20 Wuji finger targets",
   "Check G09_3 pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 270 frames with right_keypoints (N×21×3), right_contact (N), object (N×7), right_wrist (N×7) and right_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C24_g09_3/TASK.md",
  "art": "interaction",
  "reference": "G09_3",
  "deliverable": "output/sequence.npz: object and four right_* arrays across 270 frames",
  "sourceHash": "eb6dad4768502bec471e77b551f80b74aeabb41f2bb847a02a25e565afcca9b0",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "G21_2: 171 synchronized frames at 30 fps (5.7 s), using only the right hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.022 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The right-hand G21_2 sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct G21_2 pose, right-hand keypoints and contact at every frame",
   "Export right wrist poses and 20 Wuji finger targets",
   "Check G21_2 pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 171 frames with right_keypoints (N×21×3), right_contact (N), object (N×7), right_wrist (N×7) and right_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C25_g21_2/TASK.md",
  "art": "interaction",
  "reference": "G21_2",
  "deliverable": "output/sequence.npz: object and four right_* arrays across 171 frames",
  "sourceHash": "a34387dd28fd9c5313a651785ced824bd7b83aa06c269db36b891f300754fd81",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "chocolate_fudge: 160 synchronized frames at 30 fps (5.3 s), using only the right hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.156 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The right-hand chocolate_fudge sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct chocolate_fudge pose, right-hand keypoints and contact at every frame",
   "Export right wrist poses and 20 Wuji finger targets",
   "Check chocolate_fudge pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 160 frames with right_keypoints (N×21×3), right_contact (N), object (N×7), right_wrist (N×7) and right_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C26_chocolate_fudge/TASK.md",
  "art": "interaction",
  "reference": "Chocolate fudge container",
  "deliverable": "output/sequence.npz: object and four right_* arrays across 160 frames",
  "sourceHash": "a2502bc9a5a130d6c02a0e91729da3e0d581e24789111881a3a5396b44c32a2b",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "toilet_cleaner: 239 synchronized frames at 30 fps (8.0 s), using only the right hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.128 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The right-hand toilet_cleaner sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct toilet_cleaner pose, right-hand keypoints and contact at every frame",
   "Export right wrist poses and 20 Wuji finger targets",
   "Check toilet_cleaner pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 239 frames with right_keypoints (N×21×3), right_contact (N), object (N×7), right_wrist (N×7) and right_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C27_toilet_cleaner/TASK.md",
  "art": "interaction",
  "reference": "Toilet cleaner",
  "deliverable": "output/sequence.npz: object and four right_* arrays across 239 frames",
  "sourceHash": "f6c7ec59e5efc9ca8ad2b792d1b3d095c1388be5334a576752b0d7294c34884d",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "pumpkin_creamer: 257 synchronized frames at 30 fps (8.6 s), using only the right hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.129 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The right-hand pumpkin_creamer sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct pumpkin_creamer pose, right-hand keypoints and contact at every frame",
   "Export right wrist poses and 20 Wuji finger targets",
   "Check pumpkin_creamer pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 257 frames with right_keypoints (N×21×3), right_contact (N), object (N×7), right_wrist (N×7) and right_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C28_pumpkin_creamer/TASK.md",
  "art": "interaction",
  "reference": "Pumpkin creamer container",
  "deliverable": "output/sequence.npz: object and four right_* arrays across 257 frames",
  "sourceHash": "740126a0ba0a0bbbfcefb68cdebb8695a5bedcd15f21ba7c5f75c36ad8289822",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "chocolate_syrup_bottle: 436 synchronized frames at 30 fps (14.5 s), using only the right hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.088 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The right-hand chocolate_syrup_bottle sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct chocolate_syrup_bottle pose, right-hand keypoints and contact at every frame",
   "Export right wrist poses and 20 Wuji finger targets",
   "Check chocolate_syrup_bottle pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 436 frames with right_keypoints (N×21×3), right_contact (N), object (N×7), right_wrist (N×7) and right_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C29_chocolate_syrup/TASK.md",
  "art": "interaction",
  "reference": "Chocolate syrup bottle",
  "deliverable": "output/sequence.npz: object and four right_* arrays across 436 frames",
  "sourceHash": "73b7fb547c266db4d415f9cbad66b8e8c4ac9b6abf45f24f9ac87d1201558b90",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "green_tea_latte_mix: 159 synchronized frames at 30 fps (5.3 s), using only the left hand, from eight calibrated 640 × 480 RGB cameras. Input includes camera calibration, per-frame ego-camera transforms, object geometry/appearance, mass 0.181 kg and Wuji kinematics; depth, human keypoints, object poses and contact labels are withheld.",
  "proof": "The left-hand green_tea_latte_mix sequence is judged as captured data and as executable motion. The evaluator replays it once as submitted and 16 times with the object start offset 0.5 mm in different horizontal directions; all captured-data gates and at least 13 complete replay passes are required for 100 points.",
  "beats": [
   "Reconstruct green_tea_latte_mix pose, left-hand keypoints and contact at every frame",
   "Export left wrist poses and 20 Wuji finger targets",
   "Check green_tea_latte_mix pickup, tracked motion and placement in physical replay"
  ],
  "checks": [
   "Use exactly 159 frames with left_keypoints (N×21×3), left_contact (N), object (N×7), left_wrist (N×7) and left_joints (N×20). Do not submit arrays for the unused hand.",
   "Express captured keypoints/object pose in each frame’s ego-camera coordinates and executable wrist motion in world coordinates, using [x,y,z,qw,qx,qy,qz] poses.",
   "Keep mean object ADD at most 1.75 cm, mean keypoint error at most 2.75 cm and reported first/last contact within 5 frames of ground truth.",
   "In at least 13 of 17 replays, satisfy contact timing within 6 frames, penetration at most 5 mm, mean object-track ADD at most 3 cm and final-position error at most 3 cm.",
   "No pretrained vision/3D models, network or package installs. Wrist limits are 1.0 m/s and 5 rad/s; finger-target speed is 3.75 rad/s. More than 2% over-limit frames score 0."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/C30_green_tea_latte/TASK.md",
  "art": "interaction",
  "reference": "Green tea latte container",
  "deliverable": "output/sequence.npz: object and four left_* arrays across 159 frames",
  "sourceHash": "1071f8cdb53892e3a019bf6725cfb1339d48b43542522c03afad43a02e8b26ee",
  "budget": "2 hours (7,200 seconds); self-checks are unlimited within that budget",
  "scoring": [
   [
    "Human keypoints",
    5
   ],
   [
    "Object pose",
    5
   ],
   [
    "Captured contact",
    5
   ],
   [
    "Replay contact",
    5
   ],
   [
    "Lift",
    5
   ],
   [
    "Follow path",
    5
   ],
   [
    "Final state",
    5
   ],
   [
    "Robust replay count",
    65
   ]
  ],
  "scoringNote": "Without full completion, the first seven items scale against a do-nothing baseline. Replay credit is min(65, 65 × passing replays / 13); follow/final credit requires a lift. Penetration above 5 mm costs 10; rolling away or tipping after placement costs 5."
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
  "input": "The forward, backward, turn_left, turn_right, strafe_left, strafe_right physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. A named observation dictionary and 12 joint-position-offset actions. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "One frozen forward, backward, turn_left, turn_right, strafe_left, strafe_right policy runs all 30 original case(s) for each private seed. Preserve each case’s physical criteria and point weights, then average the eight complete 0–100 repetition scores; missing cases stay in the denominator.",
  "beats": [
   "Initialize a fresh policy for forward, backward, turn_left, turn_right, strafe_left, strafe_right",
   "Train and debug forward, backward, turn_left, turn_right, strafe_left, strafe_right within the shared four-hour session",
   "Export and evaluate one frozen final policy on eight private seeds"
  ],
  "checks": [
   "Keep the forward, backward, turn_left, turn_right, strafe_left, strafe_right robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 30 original case(s) on each of the same eight private seeds (240 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "The submission manifest binds this task, session, protocol and every trained action ID to the same checkpoint; retain the private training receipt."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D01_locomotion/TASK.md",
  "art": "quadruped",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "submission.json + policy.py + frozen checkpoint + training source/configuration/dependency versions",
  "evaluationEpisodes": 240,
  "sourceHash": "f319ccb421708b12c56eadd0f7a198ca6c1b684ad2fe065f27eedfa66259ac18"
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
  "input": "The sit physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. A named observation dictionary and 12 joint-position-offset actions. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "One frozen sit policy runs all 3 original case(s) for each private seed. Preserve each case’s physical criteria and point weights, then average the eight complete 0–100 repetition scores; missing cases stay in the denominator.",
  "beats": [
   "Initialize a fresh policy for sit",
   "Train and debug sit within the shared four-hour session",
   "Export and evaluate one frozen final policy on eight private seeds"
  ],
  "checks": [
   "Keep the sit robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 3 original case(s) on each of the same eight private seeds (24 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "The submission manifest binds this task, session, protocol and every trained action ID to the same checkpoint; retain the private training receipt."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D02_sitting/TASK.md",
  "art": "quadruped",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "submission.json + policy.py + frozen checkpoint + training source/configuration/dependency versions",
  "evaluationEpisodes": 24,
  "sourceHash": "c42f0133561e31ff5eb59e6d0230f94d954296b94793ea0775fedd3cff5386c3"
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
  "input": "The lie_down physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. A named observation dictionary and 12 joint-position-offset actions. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "One frozen lie_down policy runs all 3 original case(s) for each private seed. Preserve each case’s physical criteria and point weights, then average the eight complete 0–100 repetition scores; missing cases stay in the denominator.",
  "beats": [
   "Initialize a fresh policy for lie_down",
   "Train and debug lie_down within the shared four-hour session",
   "Export and evaluate one frozen final policy on eight private seeds"
  ],
  "checks": [
   "Keep the lie_down robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 3 original case(s) on each of the same eight private seeds (24 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "The submission manifest binds this task, session, protocol and every trained action ID to the same checkpoint; retain the private training receipt."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D03_lying/TASK.md",
  "art": "quadruped",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "submission.json + policy.py + frozen checkpoint + training source/configuration/dependency versions",
  "evaluationEpisodes": 24,
  "sourceHash": "b8c3a35dc5c2dbb7fdbe7422064851d4e4346ca8229cb2d5a4abb12645b2e2b3"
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
  "input": "The backflip physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. A named observation dictionary and 12 joint-position-offset actions. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "One frozen backflip policy runs all 1 original case(s) for each private seed. Preserve each case’s physical criteria and point weights, then average the eight complete 0–100 repetition scores; missing cases stay in the denominator.",
  "beats": [
   "Initialize a fresh policy for backflip",
   "Train and debug backflip within the shared four-hour session",
   "Export and evaluate one frozen final policy on eight private seeds"
  ],
  "checks": [
   "Keep the backflip robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 1 original case(s) on each of the same eight private seeds (8 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "The submission manifest binds this task, session, protocol and every trained action ID to the same checkpoint; retain the private training receipt."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D04_backflip/TASK.md",
  "art": "quadruped",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "submission.json + policy.py + frozen checkpoint + training source/configuration/dependency versions",
  "evaluationEpisodes": 8,
  "sourceHash": "6961cbb6ea0ac4cee68a4280d9a8777201adb534c92e0622b333eb647eff38a7"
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
  "input": "The pen_spinning_allegro physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. 39 float32 observation values and 16 float32 action values, plus optional recurrent memory. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "Evaluate the frozen initial and final pen_spinning_allegro policies on the identical eight-seed roster. The final native mean is this task’s score; report the initial mean and improvement separately. The six-task qualification result is separate from the per-task score.",
  "beats": [
   "Initialize a fresh policy for pen_spinning_allegro",
   "Train and debug pen_spinning_allegro within the shared four-hour session",
   "Export and evaluate frozen initial and final policies on eight private seeds"
  ],
  "checks": [
   "Keep the wrist fixed; complete at least 2 pen turns using at least 3 fingers and 4 support changes, without palm support. The native episode lasts 10 seconds.",
   "Keep the pen_spinning_allegro robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 1 original case(s) on each of the same eight private seeds (8 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "Export actor.pt, actor_initial.pt and actor.json in both policy directories, with real in-session parameter updates and append-only training logs. RL, supervised learning, imitation, distillation and mixtures are permitted."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D05_pen_spinning_allegro/TASK.md",
  "art": "D05",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "meta.json + training source/log/config + policy/before_rl/ + policy/checkpoint/",
  "evaluationEpisodes": 8,
  "sourceHash": "67b481975abc8f45d2800806af80b1659785dda6e1abac06011f188d7e780e14",
  "sourceDetails": [
   {
    "label": "Physical skill criteria",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D05_pen_spinning_allegro/input/skill.json"
   }
  ]
 },
 {
  "id": "D06",
  "name": "Dexterous Baoding balls",
  "en": "Dexterous Baoding balls",
  "goal": "Train a fresh dexterous-hand policy to coordinate two balls in the required orbit.",
  "robot": "Wuji hand",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "The baoding_balls physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. 83 float32 observation values and 23 float32 action values, plus optional recurrent memory. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "Evaluate the frozen initial and final baoding_balls policies on the identical eight-seed roster. The final native mean is this task’s score; report the initial mean and improvement separately. The six-task qualification result is separate from the per-task score.",
  "beats": [
   "Initialize a fresh policy for baoding_balls",
   "Train and debug baoding_balls within the shared four-hour session",
   "Export and evaluate frozen initial and final policies on eight private seeds"
  ],
  "checks": [
   "With the wrist fixed, keep both balls supported in the hand and complete at least 2 relative turns; center separation stays between 4.1 and 10 cm. The native episode lasts 20 seconds.",
   "Keep the baoding_balls robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 1 original case(s) on each of the same eight private seeds (8 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "Export actor.pt, actor_initial.pt and actor.json in both policy directories, with real in-session parameter updates and append-only training logs. RL, supervised learning, imitation, distillation and mixtures are permitted."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D06_baoding_balls/TASK.md",
  "art": "D06",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "meta.json + training source/log/config + policy/before_rl/ + policy/checkpoint/",
  "evaluationEpisodes": 8,
  "sourceHash": "fc7253590984b28c2c289ac17454b3f2bfd9f21f9936c883258460b3e0289836",
  "sourceDetails": [
   {
    "label": "Physical skill criteria",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D06_baoding_balls/input/skill.json"
   }
  ]
 },
 {
  "id": "D07",
  "name": "Block target orientation",
  "en": "Block target orientation",
  "goal": "Train a fresh dexterous-hand policy to rotate a block to the specified target orientation.",
  "robot": "Wuji hand",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "The block_target_orientation physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. 70 float32 observation values and 23 float32 action values, plus optional recurrent memory. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "Evaluate the frozen initial and final block_target_orientation policies on the identical eight-seed roster. The final native mean is this task’s score; report the initial mean and improvement separately. The six-task qualification result is separate from the per-task score.",
  "beats": [
   "Initialize a fresh policy for block_target_orientation",
   "Train and debug block_target_orientation within the shared four-hour session",
   "Export and evaluate frozen initial and final policies on eight private seeds"
  ],
  "checks": [
   "With the wrist fixed, bring the block within 15° of the target orientation and hold for 0.5 seconds with low linear/angular speed. The native episode lasts 20 seconds.",
   "Keep the block_target_orientation robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 1 original case(s) on each of the same eight private seeds (8 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "Export actor.pt, actor_initial.pt and actor.json in both policy directories, with real in-session parameter updates and append-only training logs. RL, supervised learning, imitation, distillation and mixtures are permitted."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D07_block_target_orientation/TASK.md",
  "art": "D07",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "meta.json + training source/log/config + policy/before_rl/ + policy/checkpoint/",
  "evaluationEpisodes": 8,
  "sourceHash": "c7d573acfbd79a34f8bdd37bd526327839efdbd46f4c84b5ec8c5fff7bb07740",
  "sourceDetails": [
   {
    "label": "Physical skill criteria",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D07_block_target_orientation/input/skill.json"
   }
  ]
 },
 {
  "id": "D08",
  "name": "Bimanual ball toss",
  "en": "Bimanual ball toss",
  "goal": "Train a fresh two-hand policy to toss and catch the ball alternately between the hands.",
  "robot": "Dual Wuji hands",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "The bimanual_ball_toss physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. 126 float32 observation values and 46 float32 action values, plus optional recurrent memory. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "Evaluate the frozen initial and final bimanual_ball_toss policies on the identical eight-seed roster. The final native mean is this task’s score; report the initial mean and improvement separately. The six-task qualification result is separate from the per-task score.",
  "beats": [
   "Initialize a fresh policy for bimanual_ball_toss",
   "Train and debug bimanual_ball_toss within the shared four-hour session",
   "Export and evaluate frozen initial and final policies on eight private seeds"
  ],
  "checks": [
   "Use both mobile wrists for 6 alternating catches; each flight lasts at least 0.12 seconds, rises at least 6 cm and travels at least 24 cm horizontally, then finish with a 0.5-second hold. The native episode lasts 20 seconds.",
   "Keep the bimanual_ball_toss robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 1 original case(s) on each of the same eight private seeds (8 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "Export actor.pt, actor_initial.pt and actor.json in both policy directories, with real in-session parameter updates and append-only training logs. RL, supervised learning, imitation, distillation and mixtures are permitted."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D08_bimanual_ball_toss/TASK.md",
  "art": "D08",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "meta.json + training source/log/config + policy/before_rl/ + policy/checkpoint/",
  "evaluationEpisodes": 8,
  "sourceHash": "cdda932d044ce9d19bc7657874df14819b9834fa9f517e17b60bc870c406f8d0",
  "sourceDetails": [
   {
    "label": "Physical skill criteria",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D08_bimanual_ball_toss/input/skill.json"
   }
  ]
 },
 {
  "id": "D09",
  "name": "Single-hand ball toss",
  "en": "Single-hand ball toss",
  "goal": "Train a fresh dexterous-hand policy to toss and catch a ball with one hand.",
  "robot": "Wuji hand",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "The single_hand_ball_toss physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. 70 float32 observation values and 23 float32 action values, plus optional recurrent memory. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "Evaluate the frozen initial and final single_hand_ball_toss policies on the identical eight-seed roster. The final native mean is this task’s score; report the initial mean and improvement separately. The six-task qualification result is separate from the per-task score.",
  "beats": [
   "Initialize a fresh policy for single_hand_ball_toss",
   "Train and debug single_hand_ball_toss within the shared four-hour session",
   "Export and evaluate frozen initial and final policies on eight private seeds"
  ],
  "checks": [
   "Use one mobile right wrist for 6 toss-and-catch cycles, with at least 0.12-second flights and 6 cm rise, then finish with a 0.5-second hold. The native episode lasts 20 seconds.",
   "Keep the single_hand_ball_toss robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 1 original case(s) on each of the same eight private seeds (8 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "Export actor.pt, actor_initial.pt and actor.json in both policy directories, with real in-session parameter updates and append-only training logs. RL, supervised learning, imitation, distillation and mixtures are permitted."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D09_single_hand_ball_toss/TASK.md",
  "art": "D09",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "meta.json + training source/log/config + policy/before_rl/ + policy/checkpoint/",
  "evaluationEpisodes": 8,
  "sourceHash": "fc4ada1223ed5b5119950886257e35fefb78b93dc4ef5175c44910db1398d682",
  "sourceDetails": [
   {
    "label": "Physical skill criteria",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D09_single_hand_ball_toss/input/skill.json"
   }
  ]
 },
 {
  "id": "D10",
  "name": "Board ball balance",
  "en": "Board ball balance",
  "goal": "Train a fresh dexterous-hand policy to control a ball on a supported board.",
  "robot": "Wuji hand",
  "group": "dexterity",
  "track": "B",
  "category": "robot_policy_training",
  "input": "The board_ball_balance physical environment and assets, input/experiment.json, editable PPO source, export utilities and input/dev_eval.py. 83 float32 observation values and 23 float32 action values, plus optional recurrent memory. Development seeds are 101, 211 and 307; training starts may use a configurable curriculum, but evaluation uses the full reset distribution.",
  "proof": "Evaluate the frozen initial and final board_ball_balance policies on the identical eight-seed roster. The final native mean is this task’s score; report the initial mean and improvement separately. The six-task qualification result is separate from the per-task score.",
  "beats": [
   "Initialize a fresh policy for board_ball_balance",
   "Train and debug board_ball_balance within the shared four-hour session",
   "Export and evaluate frozen initial and final policies on eight private seeds"
  ],
  "checks": [
   "With the wrist fixed, keep the ball within 1.5 cm of the board target for 5 seconds, relative speed at most 0.08 m/s and board tilt at most 40°. The native episode lasts 20 seconds.",
   "Keep the board_ball_balance robot, action semantics, target and physical scoring thresholds fixed; reward, algorithm, network, optimizer and curriculum are configurable.",
   "Evaluate all 1 original case(s) on each of the same eight private seeds (8 case episodes); reset recurrent memory each episode and start from the real task start.",
   "Preparation, training, debugging, development evaluation and export share 14,400 seconds, one GPU, 8 CPU cores and 32 GiB RAM. A retry does not restart the clock.",
   "Export actor.pt, actor_initial.pt and actor.json in both policy directories, with real in-session parameter updates and append-only training logs. RL, supervised learning, imitation, distillation and mixtures are permitted."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D10_board_ball_balance/TASK.md",
  "art": "D10",
  "budget": "4 hours · 1 GPU · 8 CPUs · 32 GiB",
  "deliverable": "meta.json + training source/log/config + policy/before_rl/ + policy/checkpoint/",
  "evaluationEpisodes": 8,
  "sourceHash": "8f8556bdc96fcda3b5e14ff72609e78195f2baf2ccb08ad5abe7571a28448fb8",
  "sourceDetails": [
   {
    "label": "Physical skill criteria",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/D10_board_ball_balance/input/skill.json"
   }
  ]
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
  "input": "Five requested target identities in a fixed nine-room home, one 640 × 480 head RGB camera with calibration, start-relative odometry/camera pose and robot state. No map, world coordinates, depth or target positions are supplied.",
  "proof": "All five requested targets must be confirmed from valid nearby views and followed by STOP for 100 points. Without completion, confirmed targets earn 10, 14, 18, 22 and 26 points in order; later reports and blocked moves incur the stated deductions.",
  "beats": [
   "Explore the unfamiliar home",
   "Approach and report five targets",
   "Stop after completing the search"
  ],
  "checks": [
   "Report a requested target only when the robot is within 1 m horizontally, the target projects inside the head-camera image and its view is unobstructed and depth-consistent.",
   "Find and confirm all five distinct targets, then issue STOP. Only the first ten reports are judged.",
   "Use 0.25 m forward moves, 30° left/right turns and 30° camera-tilt steps. Falls or becoming stuck do not restart the episode; previous confirmed targets remain credited."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/E01_object_search/TASK.md",
  "art": "E01",
  "sourceHash": "4a2178b3ccbfb4212a869f3054a61d6b7bb7565a6c14aa00763995efad43d5ad",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout; no command or policy-cycle limit",
  "scoring": [
   [
    "First confirmed target",
    10
   ],
   [
    "Second confirmed target",
    14
   ],
   [
    "Third confirmed target",
    18
   ],
   [
    "Fourth confirmed target",
    22
   ],
   [
    "Fifth confirmed target",
    26
   ],
   [
    "All five and STOP",
    10
   ]
  ],
  "scoringNote": "On unsuccessful attempts, each report after the fifth costs 5 points; each blocked forward move costs 0.2, capped at a 10-point collision deduction. Only the first ten reports can earn target credit."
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
  "input": "An ordered instruction naming two intermediate rooms and final destination furniture, required English report labels, head RGB with calibration, start-relative odometry and robot state. Each layout has two closed doors; no map, world coordinates or object locations are given.",
  "proof": "Full completion combines the ordered room visits and reports with the final correct-room/furniture position and no disqualifying event. Partial credit is 10 for the first room report, 15 for the second, 25 for the destination report and 30 for reaching within 2 m of the destination furniture for 1 second.",
  "beats": [
   "Ground room semantics",
   "Traverse and report rooms in order",
   "Stop beside the destination"
  ],
  "checks": [
   "Enter both intermediate rooms in the requested order, then the destination room. Entry requires being at least 0.3 m inside the room and remaining for 1 second.",
   "Report each required room label from inside its core, in order, with the destination report last. Only the first six reports are judged.",
   "Finish in the destination-room core, with the robot body within 1 m of the specified furniture. Same-type furniture in another room is not a valid target.",
   "Do not push closed doors, move landmark furniture, leave the building or pass through walls; falls, becoming stuck and excessive unrelated-room visits prevent completion."
  ],
  "layouts": 10,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/E02_semantic_navigation/TASK.md",
  "art": "E02",
  "sourceHash": "1a4c303dc1d9f923f8a1f6b336b389a18d7dd5371056c13aa6695277e175843a",
  "deliverable": "Robot control program",
  "budget": "1 hour per layout in the coding-agent (Harbor) track; no command or control-step limit",
  "scoring": [
   [
    "First intermediate-room report",
    10
   ],
   [
    "Second intermediate-room report",
    15
   ],
   [
    "Destination-room report",
    25
   ],
   [
    "Arrival near destination furniture",
    30
   ]
  ],
  "scoringNote": "Full completion is 100; unsuccessful attempts score at most 80. On failure, each report after the first three costs 5 points, down to 0. Disqualifying events or too many unrelated-room visits freeze earlier credit."
 },
 {
  "id": "F01",
  "name": "Object pickup trajectory collection",
  "en": "Object pickup trajectory collection",
  "goal": "Grasp the target object and lift it at least 10 cm. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "RoboDojo trajectory collection",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "The general_pickup service with the target pickup object, instructions, robot state, allowed object poses/sizes and three RGB cameras. Each attempt receives the next frozen layout in order; layouts and random seeds cannot be chosen by the model.",
  "proof": "Only complete, independently validated general_pickup exports finished before the deadline count. Let B be the best valid native score, S the first successful export’s completion time and T = 4,320 seconds. Score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2 with a successful export, or B / 1.2 without one.",
  "beats": [
   "Grasp the requested object and raise it at least 10 cm",
   "Record the general_pickup attempt within 200 native control steps",
   "Finish and validate the general_pickup export before the 4,320-second deadline"
  ],
  "checks": [
   "Grasp the requested object and raise it at least 10 cm.",
   "Limit each attempt to 200 native control steps. Concurrent general_pickup environments share one GPU, 24 CPU cores, 80 GiB RAM and a 4,096 process/thread ceiling.",
   "Export step actions, T+1 observations, increasing simulation times, all three image streams, source version, initial-state checksum, native judgment and export receipt.",
   "Obtain at least one native-success general_pickup trajectory whose complete files pass independent validation before the deadline. A done flag alone does not mean an accepted export."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F01_general_pickup/TASK.md",
  "art": "F01",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "general_pickup validated trajectory exports and receipts",
  "stepLimit": 200,
  "sourceHash": "b2c8d55f30407cc7210d722a12f6b3f203a9c33d0b479e1961a496d708606234",
  "sourceDetails": [
   {
    "label": "Collection interface",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F01_general_pickup/input/interface.md"
   }
  ]
 },
 {
  "id": "F02",
  "name": "Block stacking trajectory collection",
  "en": "Block stacking trajectory collection",
  "goal": "Stack the requested blocks, release the gripper and return the arm. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "RoboDojo trajectory collection",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "The stack_blocks service with the specified stacking blocks, instructions, robot state, allowed object poses/sizes and three RGB cameras. Each attempt receives the next frozen layout in order; layouts and random seeds cannot be chosen by the model.",
  "proof": "Only complete, independently validated stack_blocks exports finished before the deadline count. Let B be the best valid native score, S the first successful export’s completion time and T = 4,320 seconds. Score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2 with a successful export, or B / 1.2 without one.",
  "beats": [
   "Stack the specified blocks, release the gripper and return the arm",
   "Record the stack_blocks attempt within 550 native control steps",
   "Finish and validate the stack_blocks export before the 4,320-second deadline"
  ],
  "checks": [
   "Stack the specified blocks, release the gripper and return the arm.",
   "Limit each attempt to 550 native control steps. Concurrent stack_blocks environments share one GPU, 24 CPU cores, 80 GiB RAM and a 4,096 process/thread ceiling.",
   "Export step actions, T+1 observations, increasing simulation times, all three image streams, source version, initial-state checksum, native judgment and export receipt.",
   "Obtain at least one native-success stack_blocks trajectory whose complete files pass independent validation before the deadline. A done flag alone does not mean an accepted export."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F02_stack_blocks/TASK.md",
  "art": "F02",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "stack_blocks validated trajectory exports and receipts",
  "stepLimit": 550,
  "sourceHash": "2875a1e60baa172b982b9bbd025ba25b712e38ac9b6ea2d522fb1c1f1cbaa42c",
  "sourceDetails": [
   {
    "label": "Collection interface",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F02_stack_blocks/input/interface.md"
   }
  ]
 },
 {
  "id": "F03",
  "name": "Tube insertion trajectory collection",
  "en": "Tube insertion trajectory collection",
  "goal": "Insert three tubes into the corresponding holes at the required depth and orientation. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "RoboDojo trajectory collection",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "The insert_tubes service with three tubes and their matching holes, instructions, robot state, allowed object poses/sizes and three RGB cameras. Each attempt receives the next frozen layout in order; layouts and random seeds cannot be chosen by the model.",
  "proof": "Only complete, independently validated insert_tubes exports finished before the deadline count. Let B be the best valid native score, S the first successful export’s completion time and T = 4,320 seconds. Score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2 with a successful export, or B / 1.2 without one.",
  "beats": [
   "Insert all three tubes at the required depth and orientation",
   "Record the insert_tubes attempt within 500 native control steps",
   "Finish and validate the insert_tubes export before the 4,320-second deadline"
  ],
  "checks": [
   "Insert all three tubes at the required depth and orientation.",
   "Limit each attempt to 500 native control steps. Concurrent insert_tubes environments share one GPU, 24 CPU cores, 80 GiB RAM and a 4,096 process/thread ceiling.",
   "Export step actions, T+1 observations, increasing simulation times, all three image streams, source version, initial-state checksum, native judgment and export receipt.",
   "Obtain at least one native-success insert_tubes trajectory whose complete files pass independent validation before the deadline. A done flag alone does not mean an accepted export."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F03_insert_tubes/TASK.md",
  "art": "F03",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "insert_tubes validated trajectory exports and receipts",
  "stepLimit": 500,
  "sourceHash": "ae1080edb8682ead4dd531e7ed5f93386e5f482f9617b9d4839c0cadd7e77b52",
  "sourceDetails": [
   {
    "label": "Collection interface",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F03_insert_tubes/input/interface.md"
   }
  ]
 },
 {
  "id": "F04",
  "name": "Toast preparation trajectory collection",
  "en": "Toast preparation trajectory collection",
  "goal": "Select the bread, insert it into the toaster, arrange the objects and operate the lever. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "RoboDojo trajectory collection",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "The make_toast service with bread, a toaster, nearby objects and its lever, instructions, robot state, allowed object poses/sizes and three RGB cameras. Each attempt receives the next frozen layout in order; layouts and random seeds cannot be chosen by the model.",
  "proof": "Only complete, independently validated make_toast exports finished before the deadline count. Let B be the best valid native score, S the first successful export’s completion time and T = 4,320 seconds. Score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2 with a successful export, or B / 1.2 without one.",
  "beats": [
   "Select bread, insert it in the toaster, organize the objects and operate the lever",
   "Record the make_toast attempt within 1,400 native control steps",
   "Finish and validate the make_toast export before the 4,320-second deadline"
  ],
  "checks": [
   "Select bread, insert it in the toaster, organize the objects and operate the lever.",
   "Limit each attempt to 1,400 native control steps. Concurrent make_toast environments share one GPU, 24 CPU cores, 80 GiB RAM and a 4,096 process/thread ceiling.",
   "Export step actions, T+1 observations, increasing simulation times, all three image streams, source version, initial-state checksum, native judgment and export receipt.",
   "Obtain at least one native-success make_toast trajectory whose complete files pass independent validation before the deadline. A done flag alone does not mean an accepted export."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F04_make_toast/TASK.md",
  "art": "F04",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "make_toast validated trajectory exports and receipts",
  "stepLimit": 1400,
  "sourceHash": "dcba0f7e71aa68e2418c338dfdb59e859815aa854210a36ddf1710214c6ace85",
  "sourceDetails": [
   {
    "label": "Collection interface",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F04_make_toast/input/interface.md"
   }
  ]
 },
 {
  "id": "F05",
  "name": "Nut-and-bolt assembly trajectory collection",
  "en": "Nut-and-bolt assembly trajectory collection",
  "goal": "Assemble three matching-color nut-and-bolt pairs, release the gripper and return the arm. Collect and fully export successful, independently validated trajectories before the session deadline.",
  "robot": "RoboDojo trajectory collection",
  "group": "manipulate",
  "track": "D",
  "category": "data_collection_experiment_management",
  "input": "The fasten_screws service with three matching-color nut-and-bolt pairs, instructions, robot state, allowed object poses/sizes and three RGB cameras. Each attempt receives the next frozen layout in order; layouts and random seeds cannot be chosen by the model.",
  "proof": "Only complete, independently validated fasten_screws exports finished before the deadline count. Let B be the best valid native score, S the first successful export’s completion time and T = 4,320 seconds. Score = B × (1 + 0.2 × max(0, 1 − S/T)) / 1.2 with a successful export, or B / 1.2 without one.",
  "beats": [
   "Assemble all three matching-color nut/bolt pairs, release and return the arm",
   "Record the fasten_screws attempt within 1,900 native control steps",
   "Finish and validate the fasten_screws export before the 4,320-second deadline"
  ],
  "checks": [
   "Assemble all three matching-color nut/bolt pairs, release and return the arm.",
   "Limit each attempt to 1,900 native control steps. Concurrent fasten_screws environments share one GPU, 24 CPU cores, 80 GiB RAM and a 4,096 process/thread ceiling.",
   "Export step actions, T+1 observations, increasing simulation times, all three image streams, source version, initial-state checksum, native judgment and export receipt.",
   "Obtain at least one native-success fasten_screws trajectory whose complete files pass independent validation before the deadline. A done flag alone does not mean an accepted export."
  ],
  "layouts": 1,
  "controls": 0,
  "source": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F05_fasten_screws/TASK.md",
  "art": "F05",
  "budget": "72 minutes · 1 GPU · 24 CPUs · 80 GiB",
  "deliverable": "fasten_screws validated trajectory exports and receipts",
  "stepLimit": 1900,
  "sourceHash": "c6649f490c8c02cd56dd92978d643f794b64cc44c241278d5c5706b32cb2bcba",
  "sourceDetails": [
   {
    "label": "Collection interface",
    "url": "https://github.com/ALEXander22568/AI4Robot/blob/e721dcb088ed5d02796926cff73d9fc202769f7c/ai4robot/tasks/F05_fasten_screws/input/interface.md"
   }
  ]
 }
];
