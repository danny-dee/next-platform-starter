/*
 * Akada free JAMB mock — original practice questions written to the JAMB UTME syllabus.
 * They are NOT past questions. Before launch, have a subject teacher review each one.
 *
 * Shape: { topic, q, options: [A, B, C, D], answer: index into options, explain }
 */

const english = [
    { topic: 'Vocabulary', q: 'Choose the option nearest in meaning to the word in capitals: The manager was CANDID about the company’s problems.', options: ['secretive', 'frank', 'worried', 'careless'], answer: 1, explain: '“Candid” means open and honest — “frank”. Secretive is its opposite; worried and careless describe feelings or attitudes, not honesty.' },
    { topic: 'Vocabulary', q: 'Choose the option opposite in meaning to the word in capitals: The witness gave a VAGUE account of the accident.', options: ['precise', 'long', 'false', 'confusing'], answer: 0, explain: 'Vague means unclear or not detailed. Its opposite is precise — exact and clear. “Confusing” is close to vague, not opposite.' },
    { topic: 'Vocabulary', q: 'Choose the option nearest in meaning to the word in capitals: The new policy will ALLEVIATE the suffering of the poor.', options: ['increase', 'reveal', 'reduce', 'record'], answer: 2, explain: 'To alleviate is to make something less severe — to reduce or ease it.' },
    { topic: 'Concord', q: 'Neither the teacher nor the students ____ in the hall when the bell rang.', options: ['was', 'were', 'has been', 'is'], answer: 1, explain: 'With “neither … nor”, the verb agrees with the nearer subject. “Students” is plural and the sentence is in the past, so “were”.' },
    { topic: 'Concord', q: 'Each of the boys ____ a new school bag.', options: ['have', 'are having', 'has', 'were having'], answer: 2, explain: '“Each” is singular, so it takes a singular verb: “Each … has”. The plural “boys” after “of” does not change this.' },
    { topic: 'Tenses', q: 'By the time we arrived at the cinema, the film ____.', options: ['has started', 'had started', 'starts', 'was start'], answer: 1, explain: 'Two past actions: the film started before we arrived. The earlier past action takes the past perfect — “had started”.' },
    { topic: 'Prepositions', q: 'Chiamaka is very good ____ mathematics.', options: ['in', 'on', 'at', 'with'], answer: 2, explain: 'The fixed expression is “good at” a subject or skill.' },
    { topic: 'Idioms', q: 'After years of quarrelling, the two families decided to BURY THE HATCHET. This means they decided to', options: ['fight openly', 'make peace', 'hide their weapons', 'move away'], answer: 1, explain: '“Bury the hatchet” is an idiom for ending a quarrel and making peace.' },
    { topic: 'Idioms', q: 'The argument over the seating plan was just A STORM IN A TEACUP. This means it was', options: ['a dangerous situation', 'a long debate', 'a lot of fuss about something unimportant', 'a secret disagreement'], answer: 2, explain: 'A “storm in a teacup” is great anger or excitement about something small and unimportant.' },
    { topic: 'Question tags', q: 'You will come to the party, ____?', options: ['will you', 'won’t you', 'don’t you', 'isn’t it'], answer: 1, explain: 'A positive statement takes a negative tag using the same auxiliary: “will” → “won’t you?”.' },
    { topic: 'Spelling', q: 'Choose the correctly spelt word.', options: ['acommodate', 'accomodate', 'accommodate', 'acomodate'], answer: 2, explain: '“Accommodate” has double c and double m.' },
    { topic: 'Pronouns', q: 'Between you and ____, I don’t think this plan will work.', options: ['I', 'me', 'myself', 'mine'], answer: 1, explain: '“Between” is a preposition, so it takes the object pronoun: “between you and me”.' },
    { topic: 'Comparison', q: 'Of the two sisters, Ada is the ____.', options: ['tallest', 'more taller', 'taller', 'most tall'], answer: 2, explain: 'When comparing exactly two people, use the comparative form: “the taller”. The superlative “tallest” is for three or more.' },
    { topic: 'Oral English', q: 'Choose the word that has the same vowel sound as the one in SEAT.', options: ['sit', 'set', 'key', 'sat'], answer: 2, explain: '“Seat” has the long vowel /iː/, as in “key”. “Sit” has the short /ɪ/ — a very common mistake.' },
    { topic: 'Oral English', q: 'Choose the word that is stressed on the SECOND syllable.', options: ['table', 'happy', 'mother', 'begin'], answer: 3, explain: 'be-GIN is stressed on the second syllable. TA-ble, HAP-py and MO-ther are all stressed on the first.' }
];

const mathematics = [
    { topic: 'Number bases', q: 'Convert 1011₂ to a number in base ten.', options: ['9', '11', '13', '1011'], answer: 1, explain: '1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8 + 0 + 2 + 1 = 11.' },
    { topic: 'Indices', q: 'Evaluate 2³ × 2⁴.', options: ['64', '128', '256', '4096'], answer: 1, explain: 'When multiplying powers with the same base, add the indices: 2³⁺⁴ = 2⁷ = 128.' },
    { topic: 'Logarithms', q: 'Find the value of log₁₀ 1000.', options: ['2', '3', '10', '100'], answer: 1, explain: '10³ = 1000, so log₁₀ 1000 = 3.' },
    { topic: 'Linear equations', q: 'Solve for x: 3x − 7 = 11.', options: ['4/3', '6', '18', '3'], answer: 1, explain: 'Add 7 to both sides: 3x = 18. Divide by 3: x = 6.' },
    { topic: 'Quadratic equations', q: 'Find the roots of x² − 5x + 6 = 0.', options: ['x = −2 or −3', 'x = 1 or 6', 'x = 2 or 3', 'x = −1 or 6'], answer: 2, explain: 'Factorise: (x − 2)(x − 3) = 0, so x = 2 or x = 3. Check: 2 + 3 = 5 and 2 × 3 = 6.' },
    { topic: 'Simultaneous equations', q: 'If x + y = 7 and x − y = 1, find x and y.', options: ['x = 3, y = 4', 'x = 4, y = 3', 'x = 5, y = 2', 'x = 6, y = 1'], answer: 1, explain: 'Add the equations: 2x = 8, so x = 4. Then y = 7 − 4 = 3.' },
    { topic: 'Percentages', q: 'Find 15% of 240.', options: ['24', '30', '36', '40'], answer: 2, explain: '15/100 × 240 = 0.15 × 240 = 36.' },
    { topic: 'Ratio', q: '₦1,200 is shared between Tunde and Bisi in the ratio 2 : 3. How much does Bisi get?', options: ['₦480', '₦600', '₦720', '₦800'], answer: 2, explain: 'Total parts = 5. One part = ₦1,200 ÷ 5 = ₦240. Bisi gets 3 parts = ₦720.' },
    { topic: 'Geometry', q: 'What is the sum of the interior angles of a hexagon?', options: ['540°', '720°', '900°', '1080°'], answer: 1, explain: 'Sum of interior angles = (n − 2) × 180°. For a hexagon, n = 6: 4 × 180° = 720°.' },
    { topic: 'Geometry', q: 'The two shorter sides of a right-angled triangle are 6 cm and 8 cm. Find the longest side.', options: ['10 cm', '12 cm', '14 cm', '48 cm'], answer: 0, explain: 'By Pythagoras: c² = 6² + 8² = 36 + 64 = 100, so c = 10 cm.' },
    { topic: 'Mensuration', q: 'Find the area of a circle of radius 7 cm. (Take π = 22/7)', options: ['44 cm²', '88 cm²', '154 cm²', '308 cm²'], answer: 2, explain: 'Area = πr² = 22/7 × 7 × 7 = 22 × 7 = 154 cm². (44 cm is the circumference.)' },
    { topic: 'Trigonometry', q: 'What is the value of sin 30°?', options: ['1/2', '√3/2', '1', '√2/2'], answer: 0, explain: 'sin 30° = 1/2. (√3/2 is sin 60° or cos 30°.)' },
    { topic: 'Statistics', q: 'Find the mean of 2, 4, 6, 8 and 10.', options: ['5', '6', '7', '30'], answer: 1, explain: 'Mean = sum ÷ number of values = 30 ÷ 5 = 6.' },
    { topic: 'Statistics', q: 'Find the mode of 3, 5, 5, 7, 8, 5, 3.', options: ['3', '5', '7', '8'], answer: 1, explain: 'The mode is the value that occurs most often. 5 appears three times.' },
    { topic: 'Probability', q: 'A fair die is thrown once. What is the probability of getting an even number?', options: ['1/6', '1/3', '1/2', '2/3'], answer: 2, explain: 'Even numbers on a die: 2, 4, 6 — three out of six outcomes. 3/6 = 1/2.' }
];

const biology = [
    { topic: 'Cell biology', q: 'Which organelle is the main site of aerobic respiration in a cell?', options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Golgi body'], answer: 2, explain: 'The mitochondrion releases energy (ATP) through aerobic respiration — it is called the “powerhouse” of the cell.' },
    { topic: 'Cell biology', q: 'Which of these is found in a plant cell but NOT in an animal cell?', options: ['Cell membrane', 'Cell wall', 'Cytoplasm', 'Nucleus'], answer: 1, explain: 'Plant cells have a cellulose cell wall (and chloroplasts and a large vacuole). Animal cells have a membrane, cytoplasm and nucleus too, but no cell wall.' },
    { topic: 'Classification', q: 'Which of the following organisms has prokaryotic cells?', options: ['Bacterium', 'Mushroom', 'Amoeba', 'Spirogyra'], answer: 0, explain: 'Bacteria are prokaryotes — they have no true nucleus. Fungi, protozoa like Amoeba, and algae like Spirogyra are eukaryotes.' },
    { topic: 'Genetics', q: 'In pea plants, tall (T) is dominant over short (t). What proportion of the offspring of a cross Tt × Tt will be tall?', options: ['1/4', '1/2', '3/4', 'All of them'], answer: 2, explain: 'The cross gives TT, Tt, Tt and tt. Three of the four have at least one T, so 3/4 are tall.' },
    { topic: 'Genetics', q: 'In humans, the sex of a child is determined by', options: ['the mother’s egg', 'the father’s sperm', 'the mother’s age', 'both parents equally'], answer: 1, explain: 'Every egg carries an X chromosome. A sperm carries either X (girl) or Y (boy), so the father’s sperm decides.' },
    { topic: 'Ecology', q: 'Organisms that make their own food from simple substances are called', options: ['consumers', 'decomposers', 'producers', 'parasites'], answer: 2, explain: 'Producers (autotrophs) such as green plants make food by photosynthesis. They are the first level of every food chain.' },
    { topic: 'Ecology', q: 'A tick feeding on the blood of a cow is an example of', options: ['mutualism', 'commensalism', 'parasitism', 'competition'], answer: 2, explain: 'The tick benefits and the cow is harmed — that is parasitism. In mutualism both benefit; in commensalism one benefits and the other is unaffected.' },
    { topic: 'Plant nutrition', q: 'Which gas is given off during photosynthesis?', options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], answer: 1, explain: 'Photosynthesis splits water and releases oxygen as a by-product. Carbon dioxide is taken in, not given off.' },
    { topic: 'Plant nutrition', q: 'The raw materials for photosynthesis are', options: ['oxygen and glucose', 'carbon dioxide and water', 'starch and water', 'oxygen and water'], answer: 1, explain: 'Plants use carbon dioxide and water, with light energy absorbed by chlorophyll, to make glucose and oxygen.' },
    { topic: 'Human nutrition', q: 'The enzyme in human saliva acts on', options: ['proteins', 'fats', 'starch', 'vitamins'], answer: 2, explain: 'Salivary amylase (ptyalin) starts breaking down starch into maltose in the mouth.' },
    { topic: 'Transport', q: 'Which blood cells help the body fight infection?', options: ['Red blood cells', 'White blood cells', 'Platelets', 'Plasma'], answer: 1, explain: 'White blood cells (leucocytes) engulf germs and make antibodies. Red cells carry oxygen; platelets help clotting.' },
    { topic: 'Excretion', q: 'The functional unit of the kidney is the', options: ['neuron', 'nephron', 'alveolus', 'villus'], answer: 1, explain: 'Each kidney has about a million nephrons, which filter blood and form urine. A neuron is a nerve cell; alveoli are in the lungs.' },
    { topic: 'Coordination', q: 'Which part of the brain controls balance and posture?', options: ['Cerebrum', 'Cerebellum', 'Medulla oblongata', 'Hypothalamus'], answer: 1, explain: 'The cerebellum coordinates movement, balance and posture.' },
    { topic: 'Reproduction', q: 'In humans, fertilisation normally takes place in the', options: ['uterus', 'ovary', 'oviduct (fallopian tube)', 'vagina'], answer: 2, explain: 'The sperm meets the egg in the oviduct. The fertilised egg then moves to the uterus to implant.' },
    { topic: 'Evolution', q: 'The theory of “use and disuse” and the inheritance of acquired characteristics is associated with', options: ['Charles Darwin', 'Jean-Baptiste Lamarck', 'Gregor Mendel', 'Robert Hooke'], answer: 1, explain: 'Lamarck proposed use and disuse. Darwin proposed natural selection; Mendel studied inheritance; Hooke named the cell.' }
];

const chemistry = [
    { topic: 'Atomic structure', q: 'How many neutrons are in an atom of sodium, ²³₁₁Na?', options: ['11', '12', '23', '34'], answer: 1, explain: 'Neutrons = mass number − atomic number = 23 − 11 = 12.' },
    { topic: 'Periodic table', q: 'An element has the electronic configuration 2, 8, 2. In which group of the periodic table is it?', options: ['Group 1', 'Group 2', 'Group 3', 'Group 8'], answer: 1, explain: 'It has 2 electrons in its outermost shell, so it is in Group 2 (it is magnesium). The number of shells (3) gives the period.' },
    { topic: 'Periodic table', q: 'Across a period from left to right, the atomic radius generally', options: ['increases', 'decreases', 'stays the same', 'doubles'], answer: 1, explain: 'Nuclear charge increases across a period while the electrons go into the same shell, so they are pulled closer and the radius decreases.' },
    { topic: 'Chemical bonding', q: 'The bond in sodium chloride is', options: ['covalent', 'ionic (electrovalent)', 'metallic', 'hydrogen'], answer: 1, explain: 'Sodium gives one electron to chlorine, forming Na⁺ and Cl⁻ ions held by electrostatic attraction — an ionic bond.' },
    { topic: 'Chemical bonding', q: 'Which of these compounds is covalent?', options: ['NaCl', 'MgO', 'CH₄', 'KBr'], answer: 2, explain: 'Methane (CH₄) is formed by sharing electrons between non-metals. The others are metal + non-metal ionic compounds.' },
    { topic: 'Stoichiometry', q: 'How many moles are in 4.4 g of carbon dioxide? (C = 12, O = 16)', options: ['0.1', '0.2', '1.0', '4.4'], answer: 0, explain: 'Molar mass of CO₂ = 12 + 2(16) = 44 g/mol. Moles = 4.4 ÷ 44 = 0.1 mol.' },
    { topic: 'Stoichiometry', q: 'What volume do 2 moles of a gas occupy at s.t.p.?', options: ['11.2 dm³', '22.4 dm³', '44.8 dm³', '24.0 dm³'], answer: 2, explain: 'One mole of any gas occupies 22.4 dm³ at s.t.p. 2 × 22.4 = 44.8 dm³.' },
    { topic: 'Gas laws', q: 'A gas occupies 10 dm³ at 2 atm. What volume will it occupy at 4 atm if the temperature stays the same?', options: ['2.5 dm³', '5 dm³', '20 dm³', '40 dm³'], answer: 1, explain: 'Boyle’s law: P₁V₁ = P₂V₂. 2 × 10 = 4 × V₂, so V₂ = 5 dm³. Doubling the pressure halves the volume.' },
    { topic: 'Acids, bases and salts', q: 'A neutral solution at 25 °C has a pH of', options: ['0', '1', '7', '14'], answer: 2, explain: 'pH 7 is neutral. Below 7 is acidic; above 7 is alkaline.' },
    { topic: 'Acids, bases and salts', q: 'The reaction of an acid with a base to form salt and water only is called', options: ['neutralisation', 'hydrolysis', 'oxidation', 'esterification'], answer: 0, explain: 'Acid + base → salt + water is neutralisation. Esterification is acid + alcohol.' },
    { topic: 'Organic chemistry', q: 'The general formula of the alkanes is', options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙH₂ₙ₊₁OH'], answer: 1, explain: 'Alkanes are saturated: CₙH₂ₙ₊₂ (e.g. CH₄, C₂H₆). CₙH₂ₙ is alkenes, CₙH₂ₙ₋₂ alkynes, and CₙH₂ₙ₊₁OH alkanols.' },
    { topic: 'Organic chemistry', q: 'Ethene decolourises bromine water. This is an example of', options: ['a substitution reaction', 'an addition reaction', 'a neutralisation reaction', 'a combustion reaction'], answer: 1, explain: 'Ethene has a C=C double bond. The bond opens and bromine adds across it — an addition reaction. Alkanes react by substitution instead.' },
    { topic: 'Organic chemistry', q: 'The functional group of the alkanols is', options: ['–COOH', '–OH', '–CHO', '–COO–'], answer: 1, explain: 'Alkanols (alcohols) contain the hydroxyl group, –OH. –COOH is carboxylic acids; –CHO is aldehydes; –COO– is esters.' },
    { topic: 'Electrolysis', q: 'During electrolysis, oxidation takes place at the', options: ['anode', 'cathode', 'electrolyte', 'battery'], answer: 0, explain: 'At the anode, ions lose electrons — oxidation. Reduction (gain of electrons) happens at the cathode. Remember “AN OX, RED CAT”.' },
    { topic: 'Water', q: 'Temporary hardness of water can be removed by', options: ['filtration', 'boiling', 'adding chlorine', 'freezing'], answer: 1, explain: 'Temporary hardness is caused by calcium hydrogencarbonate. Boiling decomposes it into insoluble calcium carbonate, which settles out.' }
];

const physics = [
    { topic: 'Measurement', q: 'What is the SI unit of force?', options: ['Joule', 'Watt', 'Newton', 'Pascal'], answer: 2, explain: 'Force is measured in newtons (N). Joule is energy, watt is power, pascal is pressure.' },
    { topic: 'Motion', q: 'A car starts from rest and accelerates uniformly at 2 m/s² for 5 s. What is its final velocity?', options: ['2.5 m/s', '7 m/s', '10 m/s', '25 m/s'], answer: 2, explain: 'v = u + at = 0 + 2 × 5 = 10 m/s.' },
    { topic: 'Motion', q: 'A body starts from rest and accelerates uniformly at 2 m/s² for 5 s. How far does it travel in that time?', options: ['10 m', '25 m', '50 m', '100 m'], answer: 1, explain: 's = ut + ½at² = 0 + ½ × 2 × 5² = 25 m.' },
    { topic: 'Newton’s laws', q: 'What force is needed to give a 5 kg mass an acceleration of 3 m/s²?', options: ['1.7 N', '8 N', '15 N', '45 N'], answer: 2, explain: 'Newton’s second law: F = ma = 5 × 3 = 15 N.' },
    { topic: 'Work, energy and power', q: 'Find the kinetic energy of a 2 kg ball moving at 3 m/s.', options: ['3 J', '6 J', '9 J', '18 J'], answer: 2, explain: 'KE = ½mv² = ½ × 2 × 3² = 9 J.' },
    { topic: 'Work, energy and power', q: 'A machine does 600 J of work in 20 s. What is its power?', options: ['12 W', '30 W', '580 W', '12000 W'], answer: 1, explain: 'Power = work ÷ time = 600 ÷ 20 = 30 W.' },
    { topic: 'Pressure', q: 'A force of 200 N acts on an area of 0.5 m². What is the pressure?', options: ['100 Pa', '200.5 Pa', '400 Pa', '1000 Pa'], answer: 2, explain: 'Pressure = force ÷ area = 200 ÷ 0.5 = 400 Pa.' },
    { topic: 'Density', q: 'A stone has a mass of 60 g and a volume of 20 cm³. What is its density?', options: ['0.33 g/cm³', '3 g/cm³', '40 g/cm³', '1200 g/cm³'], answer: 1, explain: 'Density = mass ÷ volume = 60 ÷ 20 = 3 g/cm³.' },
    { topic: 'Waves', q: 'A wave has a frequency of 50 Hz and a wavelength of 4 m. What is its speed?', options: ['12.5 m/s', '46 m/s', '54 m/s', '200 m/s'], answer: 3, explain: 'v = fλ = 50 × 4 = 200 m/s.' },
    { topic: 'Waves', q: 'Sound waves in air are', options: ['transverse waves', 'longitudinal waves', 'electromagnetic waves', 'stationary waves'], answer: 1, explain: 'Sound travels as compressions and rarefactions along the direction of travel — longitudinal waves. It needs a medium, unlike electromagnetic waves.' },
    { topic: 'Heat', q: 'Which mode of heat transfer does NOT need a material medium?', options: ['Conduction', 'Convection', 'Radiation', 'Evaporation'], answer: 2, explain: 'Radiation travels as electromagnetic waves and can cross a vacuum — that is how the sun’s heat reaches the earth.' },
    { topic: 'Current electricity', q: 'A p.d. of 12 V is applied across a 4 Ω resistor. What current flows?', options: ['0.33 A', '3 A', '16 A', '48 A'], answer: 1, explain: 'Ohm’s law: I = V ÷ R = 12 ÷ 4 = 3 A.' },
    { topic: 'Current electricity', q: 'Find the effective resistance of a 6 Ω and a 3 Ω resistor connected in parallel.', options: ['2 Ω', '4.5 Ω', '9 Ω', '18 Ω'], answer: 0, explain: 'For two in parallel: R = (R₁ × R₂) ÷ (R₁ + R₂) = 18 ÷ 9 = 2 Ω. (9 Ω would be in series.)' },
    { topic: 'Light', q: 'Which of these is NOT a characteristic of the image formed by a plane mirror?', options: ['It is upright', 'It is real', 'It is the same size as the object', 'It is laterally inverted'], answer: 1, explain: 'A plane mirror forms a virtual image — it cannot be caught on a screen. It is upright, the same size and laterally inverted.' },
    { topic: 'Modern physics', q: 'An alpha particle is the same as', options: ['an electron', 'a proton', 'a helium nucleus', 'a neutron'], answer: 2, explain: 'An alpha particle is 2 protons + 2 neutrons — a helium nucleus. A beta particle is a fast electron.' }
];

export const SUBJECTS = {
    english: { name: 'Use of English', minutes: 10, questions: english },
    mathematics: { name: 'Mathematics', minutes: 15, questions: mathematics },
    biology: { name: 'Biology', minutes: 10, questions: biology },
    chemistry: { name: 'Chemistry', minutes: 12, questions: chemistry },
    physics: { name: 'Physics', minutes: 15, questions: physics }
};

export const SUBJECT_ORDER = ['english', 'mathematics', 'biology', 'chemistry', 'physics'];
