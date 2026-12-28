// Interactive puzzles for every lesson.
// All text is written in English here. Translations live in lang-*-text.js,
// keyed by the English text, so any wording change here needs the same change there.
//
// classifier: { prompt, choices, items: [[statement, index of the right choice], ...] }
// fallacy:    [argument, right answer, ...wrong answers]
// truthTable: { prompt, headers, rows ('?' marks a blank), answers (one per blank, row by row) }
// pattern:    { prompt, pairs: [[left, right], ...] }
// builder:    { prompt, target, elements, exact, maxLen }  any equal expression counts unless exact
// circuit:    { prompt, inputs (2 or 3), gates (what feeds each gate), target (expression) }
// liars:      { people, says: [[speaker, text, truth test], ...] }
// grid:       { prompt, rows, cols, clues: [[text, test], ...] }  p[row] is the column of that row
const ALWAYS = ['Always true', 'Always false', 'Depends on the facts', 'Not a statement'];
const PQ = ['P', 'Q', 'AND', 'OR', 'NOT'];
const AB = ['A', 'B', 'AND', 'OR', 'NOT'];

const INTERACTIVE_QUESTIONS = {
    'propositional-basics': {
        classifier: { choices: ALWAYS, items: [
            ['"The sky is blue."', 2],
            ['"What time is it?"', 3],
            ['"It is raining OR it is not raining."', 0],
            ['"It is sunny AND it is not sunny."', 1],
            ['"Please close the door."', 3],
            ['"2 + 2 = 5"', 1],
            ['"Wow, that is amazing!"', 3],
            ['"A cat is a cat."', 0],
            ['"This shape is a circle AND a square at the same time."', 1],
            ['"My sister is wearing a red hat."', 2]
        ] },
        fallacy: [
            ['"I saw one black swan, so every swan must be black."', 'Hasty Generalization', 'False Dilemma', 'Appeal to Authority', 'Circular Reasoning'],
            ['"You either love math or you hate it. There is no in between!"', 'False Dilemma', 'Hasty Generalization', 'Ad Hominem', 'Circular Reasoning'],
            ['"Logic is true because logic proves it is true."', 'Circular Reasoning', 'Hasty Generalization', 'False Dilemma', 'Appeal to Authority'],
            ['"My teacher said cats have 5 legs, so it must be true!"', 'Appeal to Authority', 'Hasty Generalization', 'False Dilemma', 'Circular Reasoning'],
            ['"Your argument is wrong because you are only 10 years old."', 'Ad Hominem', 'False Dilemma', 'Appeal to Authority', 'Straw Man'],
            ['"I said we should eat less candy, and you say I want to ban ALL food!"', 'Straw Man', 'Ad Hominem', 'False Dilemma', 'Appeal to Authority'],
            ['"Everyone in my class likes pizza, so everyone in the world likes pizza."', 'Hasty Generalization', 'Circular Reasoning', 'Straw Man', 'False Dilemma'],
            ['"This is right because it is correct, and it is correct because it is right."', 'Circular Reasoning', 'Appeal to Authority', 'Ad Hominem', 'Straw Man']
        ],
        truthTable: [
            { prompt: 'Fill in the AND truth table:', headers: ['A', 'B', 'A AND B'],
              rows: ['T T ?', 'T F ?', 'F T ?', 'F F ?'], answers: 'T F F F' },
            { prompt: 'Fill in the NOT column:', headers: ['A', 'NOT A'], rows: ['T ?', 'F ?'], answers: 'F T' },
            { prompt: 'Complete this AND table. Every row is a different mix of P and Q:', headers: ['P', 'Q', 'P AND Q'],
              rows: ['T T T', 'T F ?', 'F ? F', '? F F'], answers: 'F T F' }
        ],
        pattern: [
            { prompt: 'Match each sentence with what it is:', pairs: [
                ['"2 + 2 = 4"', 'True statement'], ['"Fish can drive cars."', 'False statement'],
                ['"How are you?"', 'Question'], ['"Close the door!"', 'Command']] },
            { prompt: 'Match each logic word with its meaning:', pairs: [
                ['AND', 'Both must be true'], ['OR', 'At least one is true'],
                ['NOT', 'Flips the truth value'], ['IF-THEN', 'Makes a promise']] }
        ],
        builder: [
            { prompt: 'Build this in logic: "Both P and Q are true."', target: 'P AND Q', elements: PQ },
            { prompt: 'Build this in logic: "P is false."', target: 'NOT P', elements: PQ },
            { prompt: 'Build this in logic: "At least one of P and Q is true."', target: 'P OR Q', elements: PQ },
            { prompt: 'Build this in logic: "P is false, but Q is true."', target: 'NOT P AND Q', elements: PQ },
            { prompt: 'Build this in logic: "Neither P nor Q is true."', target: 'NOT P AND NOT Q', elements: PQ }
        ],
        circuit: [
            { prompt: 'Pick a gate that is TRUE only when both inputs are TRUE.', inputs: 2, gates: [[0, 1]], target: 'A AND B' },
            { prompt: 'Pick a gate that is TRUE when at least one input is TRUE.', inputs: 2, gates: [[0, 1]], target: 'A OR B' },
            { prompt: 'Pick a gate that is TRUE only when both inputs are FALSE.', inputs: 2, gates: [[0, 1]], target: 'NOT (A OR B)' },
            { prompt: 'Pick a gate that is FALSE only when both inputs are TRUE.', inputs: 2, gates: [[0, 1]], target: 'NOT (A AND B)' },
            { prompt: 'Pick a gate that is TRUE when the inputs are different.', inputs: 2, gates: [[0, 1]], target: 'A XOR B' }
        ]
    },

    'truth-tables': {
        classifier: { choices: ALWAYS, items: [
            ['"TRUE AND TRUE"', 0], ['"A OR NOT A"', 0], ['"A AND NOT A"', 1], ['"How does OR work?"', 3],
            ['"TRUE OR FALSE"', 0], ['"FALSE AND FALSE"', 1], ['"A OR B"', 2], ['"Please calculate A AND B."', 3]
        ] },
        truthTable: [
            { prompt: 'Fill in the OR truth table:', headers: ['A', 'B', 'A OR B'],
              rows: ['T T ?', 'T F ?', 'F T ?', 'F F ?'], answers: 'T T T F' },
            { prompt: 'Fill in the missing values:', headers: ['A', 'B', 'A AND B', 'A OR B'],
              rows: ['T T ? ?', 'T F ? ?', 'F T ? ?', 'F F ? ?'], answers: 'T T F T F T F F' },
            { prompt: 'Complete this OR table. Every row is a different mix of P and Q:', headers: ['P', 'Q', 'P OR Q'],
              rows: ['T T T', 'T ? T', '? T T', 'F F ?'], answers: 'F F F' }
        ],
        pattern: [
            { prompt: 'Match each expression with its result:', pairs: [
                ['TRUE AND TRUE', 'TRUE'], ['TRUE AND FALSE', 'FALSE'], ['FALSE OR TRUE', 'TRUE'], ['FALSE OR FALSE', 'FALSE']] },
            { prompt: 'Match expressions that always have the same value:', pairs: [
                ['A AND TRUE', 'A'], ['A OR FALSE', 'A'], ['A AND FALSE', 'FALSE'], ['A OR TRUE', 'TRUE']] }
        ],
        builder: [
            { prompt: 'Build this in logic: "P and Q are both true, or else R is true."', target: 'P AND Q OR R', elements: ['P', 'Q', 'R', 'AND', 'OR', 'NOT'] },
            { prompt: 'Build this in logic: "P is false, or Q is true, or both."', target: 'NOT P OR Q', elements: PQ },
            { prompt: 'Build this in logic: "It is not true that P and Q are both true."', target: 'NOT ( P AND Q )', elements: ['P', 'Q', 'AND', 'OR', 'NOT', '(', ')'] },
            { prompt: 'Build this in logic: "Exactly one of P and Q is true."', target: 'P AND NOT Q OR NOT P AND Q', elements: PQ }
        ],
        circuit: [
            { prompt: 'Make the output TRUE only when all three inputs are TRUE.', inputs: 3, gates: [[0, 1], ['g0', 2]], target: 'A AND B AND C' },
            { prompt: 'Make the output TRUE when at least one of the three inputs is TRUE.', inputs: 3, gates: [[0, 1], ['g0', 2]], target: 'A OR B OR C' },
            { prompt: 'Make the output TRUE when A and B are both TRUE, or when C is TRUE.', inputs: 3, gates: [[0, 1], ['g0', 2]], target: 'A AND B OR C' }
        ]
    },

    'implication': {
        classifier: { choices: ALWAYS, items: [
            ['"If TRUE then FALSE"', 1], ['"If A then A"', 0], ['"If FALSE then TRUE"', 0],
            ['"What does if-then mean?"', 3], ['"If my dog barks, then the cat runs away."', 2], ['"If it is a square, then it has 4 sides."', 0]
        ] },
        fallacy: [
            ['"If it rains, the ground is wet. The ground is wet, so it rained."', 'Affirming the Consequent', 'Denying the Antecedent', 'No Fallacy', 'False Cause'],
            ['"If you study, you pass. You did NOT study, so you did NOT pass."', 'Denying the Antecedent', 'Affirming the Consequent', 'No Fallacy', 'Circular Reasoning'],
            ['"If it is a dog, it is an animal. Buddy is NOT an animal, so Buddy is NOT a dog."', 'No Fallacy', 'Affirming the Consequent', 'Denying the Antecedent', 'False Cause'],
            ['"If you eat candy you get cavities. You got cavities, so you ate candy."', 'Affirming the Consequent', 'Denying the Antecedent', 'No Fallacy', 'Straw Man'],
            ['"If it is Tuesday the store is closed. It is NOT Tuesday so the store is NOT closed."', 'Denying the Antecedent', 'Affirming the Consequent', 'No Fallacy', 'False Dilemma'],
            ['"If P then Q. P is true. Therefore Q."', 'No Fallacy', 'Affirming the Consequent', 'Denying the Antecedent', 'Circular Reasoning']
        ],
        truthTable: [
            { prompt: 'Fill in the IF-THEN truth table:', headers: ['P', 'Q', 'IF P THEN Q'],
              rows: ['T T ?', 'T F ?', 'F T ?', 'F F ?'], answers: 'T F T T' },
            { prompt: 'Complete this IF-THEN table. Every row is a different mix of A and B:', headers: ['A', 'B', 'IF A THEN B'],
              rows: ['T T T', '? F F', 'F ? T', 'F F ?'], answers: 'T T T' }
        ],
        pattern: [
            { prompt: 'Is each IF-THEN statement true or false?', pairs: [
                ['IF TRUE THEN TRUE', 'TRUE'], ['IF TRUE THEN FALSE', 'FALSE'], ['IF FALSE THEN TRUE', 'TRUE'], ['IF FALSE THEN FALSE', 'TRUE']] }
        ],
        builder: [
            { prompt: '"IF P THEN Q" can be written without IF or THEN. Build it with NOT and OR.', target: 'NOT P OR Q', elements: ['P', 'Q', 'NOT', 'OR'] },
            { prompt: 'The promise "IF P THEN Q" is broken. Build what must be true now.', target: 'P AND NOT Q', elements: PQ }
        ],
        circuit: [
            { prompt: 'A promise-breaker alarm: make it TRUE when A is TRUE and B is FALSE. The first gate gets A and B. The second gate gets A and the first result.', inputs: 2, gates: [[0, 1], [0, 'g0']], target: 'A AND NOT B' }
        ]
    },

    'equivalence': {
        classifier: { prompt: 'Do these two always mean the same thing?', choices: ['Always the same', 'Not always the same'], items: [
            ['"NOT NOT A" and "A"', 0], ['"NOT (A AND B)" and "NOT A AND NOT B"', 1], ['"A" and "NOT A"', 1],
            ['"NOT (A OR B)" and "NOT A AND NOT B"', 0], ['"A AND B" and "B AND A"', 0], ['"IF A THEN B" and "IF B THEN A"', 1]
        ] },
        fallacy: [
            ['"NOT (A AND B) means the same as NOT A AND NOT B."', 'Incorrect Equivalence', 'No Error', 'Circular Reasoning', 'False Dilemma'],
            ['"NOT (A OR B) means the same as NOT A AND NOT B."', 'No Error', 'Incorrect Equivalence', 'Circular Reasoning', 'Appeal to Authority'],
            ['"IF A THEN B means the same as IF B THEN A."', 'Incorrect Equivalence', 'No Error', 'Circular Reasoning', 'False Cause'],
            ['"IF A THEN B means the same as IF NOT B THEN NOT A."', 'No Error', 'Incorrect Equivalence', 'False Dilemma', 'Straw Man'],
            ['"A OR B means the same as A AND B."', 'Incorrect Equivalence', 'No Error', 'Hasty Generalization', 'False Cause']
        ],
        truthTable: [
            { prompt: 'Fill in both columns. If De Morgan is right, they will match!', headers: ['A', 'B', 'NOT (A AND B)', 'NOT A OR NOT B'],
              rows: ['T T ? ?', 'T F ? ?', 'F T ? ?', 'F F ? ?'], answers: 'F F T T T T T T' },
            { prompt: 'Now check the second rule:', headers: ['A', 'B', 'NOT (A OR B)', 'NOT A AND NOT B'],
              rows: ['T T ? ?', 'T F ? ?', 'F T ? ?', 'F F ? ?'], answers: 'F F F F F F T T' }
        ],
        pattern: [
            { prompt: 'Match the expressions that mean the same thing:', pairs: [
                ['NOT (A AND B)', 'NOT A OR NOT B'], ['NOT (A OR B)', 'NOT A AND NOT B'], ['NOT NOT A', 'A'], ['IF A THEN B', 'NOT A OR B']] },
            { prompt: 'Flip it and swap it! Match each rule with the version that means the same:', pairs: [
                ['If dog, then animal', 'If not animal, then not dog'], ['If rain, then wet', 'If not wet, then not rain'], ['If study, then pass', 'If not pass, then not study']] }
        ],
        builder: [
            { prompt: 'Build something that means the same as "NOT (A AND B)", without brackets.', target: 'NOT A OR NOT B', elements: AB },
            { prompt: 'Build something that means the same as "NOT (A OR B)", without brackets.', target: 'NOT A AND NOT B', elements: AB },
            { prompt: 'Build something that means the same as "NOT NOT A", but as short as possible.', target: 'A', elements: AB, maxLen: 1 }
        ],
        circuit: [
            { prompt: 'Make a circuit that matches "NOT A OR NOT B".', inputs: 2, gates: [[0, 1]], target: 'NOT A OR NOT B' },
            { prompt: 'Make a circuit that matches "NOT A AND NOT B".', inputs: 2, gates: [[0, 1]], target: 'NOT A AND NOT B' }
        ]
    },

    'valid-reasoning': {
        classifier: { prompt: 'Is this good reasoning?', choices: ['Good reasoning (valid)', 'Bad reasoning (a trick)'], items: [
            ['"All dogs bark. Rex is a dog. So Rex barks."', 0],
            ['"All cats are animals. Rex is an animal. So Rex is a cat."', 1],
            ['"If P then Q. P is true. So Q is true."', 0],
            ['"If P then Q. Q is true. So P is true."', 1],
            ['"All frogs are blue. Hopper is a frog. So Hopper is blue."', 0],
            ['"No fish have fur. My pet has fur. So my pet is not a fish."', 0]
        ] },
        fallacy: [
            ['"All birds can fly. Penguins are birds. Therefore penguins can fly."', 'False Premise', 'Circular Reasoning', 'Hasty Generalization', 'No Fallacy'],
            ['"It rained after I washed my car, so washing my car caused the rain."', 'False Cause', 'Hasty Generalization', 'Ad Hominem', 'Straw Man'],
            ['"If you let kids have phones, next they will want to drive cars!"', 'Slippery Slope', 'False Dilemma', 'Circular Reasoning', 'False Cause'],
            ['"We have always done it this way, so it must be the right way."', 'Appeal to Tradition', 'Appeal to Authority', 'Circular Reasoning', 'Hasty Generalization'],
            ['"All cats are animals. Buddy is an animal. So Buddy is a cat."', 'Affirming the Consequent', 'Circular Reasoning', 'False Premise', 'No Fallacy'],
            ['"If A then B. A is true. Therefore B."', 'No Fallacy', 'Circular Reasoning', 'False Cause', 'Hasty Generalization'],
            ['"Millions of people believe it, so it must be true!"', 'Appeal to Popularity', 'Appeal to Authority', 'Hasty Generalization', 'False Cause'],
            ['"You cannot prove ghosts don\'t exist, so they must exist!"', 'Appeal to Ignorance', 'Circular Reasoning', 'False Dilemma', 'Straw Man']
        ],
        truthTable: [
            { prompt: 'Look for the row where P is true AND the rule is true. Q is always true there!', headers: ['P', 'Q', 'IF P THEN Q', 'P AND (IF P THEN Q)'],
              rows: ['T T ? ?', 'T F ? ?', 'F T ? ?', 'F F ? ?'], answers: 'T T F F T F T F' }
        ],
        pattern: [
            { prompt: 'Match each way of reasoning with its name:', pairs: [
                ['IF P THEN Q. P. So Q.', 'Modus Ponens'], ['IF P THEN Q. NOT Q. So NOT P.', 'Modus Tollens'],
                ['All A are B. X is A. So X is B.', 'Syllogism'], ['IF P THEN Q. Q. So P.', 'A trick! Not valid']] }
        ],
        builder: [
            { prompt: 'You know "IF P THEN Q" and "P". Build what you can conclude about Q.', target: 'Q', elements: PQ, exact: true },
            { prompt: 'You know "IF P THEN Q" and "NOT Q". Build what you can conclude about P.', target: 'NOT P', elements: PQ, exact: true }
        ],
        grid: [
            { prompt: 'Who has which pet?', rows: ['Ana', 'Ben', 'Cleo'], cols: ['Cat', 'Dog', 'Fish'], clues: [
                ['Ana does not have the cat or the dog.', p => p[0] === 2], ['Ben does not have the dog.', p => p[1] !== 1]] },
            { prompt: 'Which color hat is each friend wearing?', rows: ['Ana', 'Ben', 'Cleo'], cols: ['Red', 'Blue', 'Green'], clues: [
                ['If Ana is not wearing red, then Ben is wearing red.', p => p[0] === 0 || p[1] === 0], ['Ben is wearing green.', p => p[1] === 2]] }
        ]
    },

    'predicate-logic': {
        classifier: { prompt: 'What would you need to PROVE this statement?', choices: ['Just ONE example', 'Check EVERY single one'], items: [
            ['"There exists a bird that cannot fly."', 0], ['"For all the books on this shelf, they are blue."', 1],
            ['"Some student in the class has a twin."', 0], ['"Every door in the castle is locked."', 1]
        ] },
        truthTable: [
            { prompt: 'Test each number. Write T or F:', headers: ['X', 'X is even', 'X is bigger than 5'],
              rows: ['4 ? ?', '7 ? ?', '10 ? ?', '3 ? ?'], answers: 'T F F T T T F F' },
            { prompt: 'The box holds the numbers 2, 4 and 6. Are these true?', headers: ['Statement', 'True?'],
              rows: [['For all X, X is even', '?'], ['For all X, X is bigger than 3', '?'], ['There exists X, X is bigger than 5', '?'], ['There exists X, X is odd', '?']], answers: 'T F T F' }
        ],
        pattern: [
            { prompt: 'Match each statement with its opposite:', pairs: [
                ['All cats are black', 'At least one cat is not black'], ['Some cat is black', 'No cat is black'],
                ['No cat is asleep', 'At least one cat is asleep'], ['Some cat is not asleep', 'Every cat is asleep']] }
        ],
        circuit: [
            { prompt: 'FOR ALL is like a big AND. Make the output TRUE only when A, B and C ALL pass the test.', inputs: 3, gates: [[0, 1], ['g0', 2]], target: 'A AND B AND C' }
        ]
    },

    'logical-proofs': {
        classifier: { prompt: 'Which kind of reasoning is this?', choices: ['Modus Ponens', 'Modus Tollens', 'A chain of rules', 'A trick! Not valid'], items: [
            ['"If it snows, we sled. It snows. So we sled."', 0],
            ['"If it snows, we sled. We did not sled. So it did not snow."', 1],
            ['"If it snows, we sled. If we sled, we get cold. So if it snows, we get cold."', 2],
            ['"If it snows, we sled. We sledded. So it snowed."', 3]
        ] },
        pattern: [
            { prompt: 'The rule is "If the bell rings, class is over." Match each fact with what you can conclude:', pairs: [
                ['The bell rings', 'Class is over'], ['Class is not over', 'The bell did not ring'], ['Class is over', 'Nothing for sure']] }
        ],
        truthTable: [
            { prompt: 'A chain of rules: IF P THEN Q, and IF Q THEN R. Every rule is true. Fill in Q and R:', headers: ['P', 'Q', 'R'],
              rows: ['T ? ?'], answers: 'T T' }
        ],
        builder: [
            { prompt: 'You know "IF P THEN Q", "IF Q THEN R" and "NOT R". Build what you can conclude about P.', target: 'NOT P', elements: ['P', 'Q', 'R', 'AND', 'OR', 'NOT'], exact: true }
        ],
        grid: [
            { prompt: 'In what place did each racer finish?', rows: ['Ana', 'Ben', 'Cleo'], cols: ['1st', '2nd', '3rd'], clues: [
                ['Ben finished before Ana.', p => p[1] < p[0]], ['Cleo finished after Ana.', p => p[2] > p[0]]] }
        ]
    },

    'analyzing-arguments': {
        classifier: { prompt: 'What is the part in CAPITALS?', choices: ['Premise', 'Conclusion', 'Not an argument'], items: [
            ['"THE ROAD IS WET, so be careful."', 0], ['"We should leave now, because THE BUS IS COMING."', 0],
            ['"The cookies are gone. Therefore, SOMEONE ATE THEM."', 1], ['"I HAVE A DOG. I also have a bike."', 2]
        ] },
        fallacy: [
            ['"This game is the best because no other game is better."', 'Circular Reasoning', 'Hasty Generalization', 'False Cause', 'Ad Hominem'],
            ['"Two of my toys broke, so all toys are badly made."', 'Hasty Generalization', 'Circular Reasoning', 'Straw Man', 'Appeal to Authority']
        ],
        pattern: [
            { prompt: 'Match each premise with the conclusion it supports:', pairs: [
                ['The lights are off and nobody answers', 'So nobody seems to be home'], ['The sky is full of dark clouds', 'So it will probably rain'],
                ['The ice cream was left in the sun', 'So it has probably melted']] },
            { prompt: 'Does this word point to a premise or a conclusion?', pairs: [
                ['Because', 'Premise'], ['Therefore', 'Conclusion'], ['Since', 'Premise'], ['So', 'Conclusion']] }
        ]
    },

    'language-ambiguity': {
        classifier: { prompt: 'What is the problem with this sentence?', choices: ['It has two meanings', 'It is too vague', 'No problem, it is clear'], items: [
            ['"I saw the man with the telescope."', 0], ['"Meet me there later."', 1],
            ['"A triangle has three sides."', 2], ['"The bag is quite big."', 1]
        ] },
        pattern: [
            { prompt: 'Make it precise! Match each vague sentence with a clear one:', pairs: [
                ['She is tall', 'She is 180 cm tall'], ['Come back soon', 'Come back at 5 o\'clock'], ['It is hot today', 'It is 35 degrees today'], ['He has many books', 'He has 200 books']] },
            { prompt: 'Match each definition with its problem:', pairs: [
                ['A bird is an animal', 'Too broad'], ['A bird is a parrot', 'Too narrow'], ['A bird is an animal with feathers', 'Just right']] }
        ],
        truthTable: [
            { prompt: 'Is each definition of "square" broad enough to fit EVERY square, and narrow enough to fit ONLY squares?', headers: ['A square is...', 'Every square?', 'Only squares?'],
              rows: [['a shape with 4 sides', '?', '?'], ['a small red square', '?', '?'], ['a shape with 4 equal sides and 4 right angles', '?', '?']], answers: 'T F F T T T' }
        ]
    },

    'set-theory': {
        classifier: { prompt: 'Which set idea is this?', choices: ['Union', 'Intersection', 'Subset', 'Empty set'], items: [
            ['"Everyone who plays soccer OR chess"', 0], ['"Everyone who plays soccer AND chess"', 1],
            ['"All poodles are inside the group of dogs"', 2], ['"The group of cats that can talk"', 3]
        ] },
        truthTable: [
            { prompt: 'Set A = {1, 2, 3} and Set B = {3, 4}. Is each number in the set? Write T or F:', headers: ['Number', 'Union', 'Intersection'],
              rows: ['1 ? ?', '3 ? ?', '4 ? ?', '5 ? ?'], answers: 'T F T T T F F F' }
        ],
        pattern: [
            { prompt: 'Set A = {cat, dog} and Set B = {dog, fish}. Match each one:', pairs: [
                ['Union of A and B', '{cat, dog, fish}'], ['Intersection of A and B', '{dog}'], ['In A but not in B', '{cat}'], ['In B but not in A', '{fish}']] }
        ],
        circuit: [
            { prompt: 'A = "is in Set A" and B = "is in Set B". Make a gate for the INTERSECTION.', inputs: 2, gates: [[0, 1]], target: 'A AND B' },
            { prompt: 'Make a gate for things that are in exactly one of the two sets.', inputs: 2, gates: [[0, 1]], target: 'A XOR B' }
        ]
    },

    'boolean-algebra': {
        classifier: { prompt: 'What does this simplify to?', choices: ['A', 'NOT A', 'TRUE', 'FALSE'], items: [
            ['A AND A', 0], ['NOT A OR FALSE', 1], ['NOT (A AND FALSE)', 2], ['(A OR NOT A) AND FALSE', 3]
        ] },
        pattern: [
            { prompt: 'Match each rule with its name:', pairs: [
                ['A AND TRUE = A', 'Identity'], ['A OR TRUE = TRUE', 'Domination'], ['NOT NOT A = A', 'Double Negation'], ['A AND NOT A = FALSE', 'Complement']] }
        ],
        truthTable: [
            { prompt: 'Check the absorption rule. The last column should match A!', headers: ['A', 'B', 'A AND B', 'A OR (A AND B)'],
              rows: ['T T ? ?', 'T F ? ?', 'F T ? ?', 'F F ? ?'], answers: 'T T F T F F F F' }
        ],
        builder: [
            { prompt: 'Make this as short as possible: "A AND (A OR B)"', target: 'A', elements: AB, maxLen: 1 },
            { prompt: 'Make this as short as possible: "(A AND B) OR (A AND NOT B)"', target: 'A', elements: AB, maxLen: 1 }
        ]
    },

    'categorical-syllogisms': {
        classifier: { prompt: 'Is this syllogism valid?', choices: ['Valid', 'Not valid'], items: [
            ['"All roses are flowers. All flowers are plants. So all roses are plants."', 0],
            ['"No cats are dogs. All poodles are dogs. So no poodles are cats."', 0],
            ['"Some pets are cats. Some cats are orange. So some pets are orange."', 1],
            ['"All kings wear crowns. Max wears a crown. So Max is a king."', 1]
        ] },
        pattern: [
            { prompt: 'Match each statement with its type:', pairs: [
                ['All owls are birds', 'Universal Affirmative'], ['No owls are fish', 'Universal Negative'],
                ['Some owls are white', 'Particular Affirmative'], ['Some owls are not white', 'Particular Negative']] },
            { prompt: 'Find the middle term, the word that links both premises:', pairs: [
                ['All cats are mammals. All mammals are animals.', 'Mammals'], ['All oaks are trees. All trees are plants.', 'Trees'],
                ['All cars are machines. No machines are alive.', 'Machines']] }
        ],
        truthTable: [
            { prompt: 'In this zoo, every owl is white and only some of the ducks are white. True or false?', headers: ['Statement', 'True?'],
              rows: [['All owls are white', '?'], ['No ducks are white', '?'], ['Some ducks are not white', '?'], ['Some owls are not white', '?']], answers: 'T F T F' }
        ]
    },

    'causal-reasoning': {
        classifier: { prompt: 'What is the best explanation?', choices: ['One causes the other', 'A hidden third cause', 'Just a coincidence'], items: [
            ['"When I flip the switch, the lamp turns on."', 0], ['"Sales of sunglasses and ice cream go up together."', 1],
            ['"I wore green socks and then found a coin."', 2], ['"Kids with bigger feet can read better."', 1]
        ] },
        fallacy: [
            ['"The rooster crows, and then the sun rises. The rooster makes the sun rise!"', 'False Cause', 'Straw Man', 'Circular Reasoning', 'Ad Hominem']
        ],
        pattern: [
            { prompt: 'Match the two things that go together with their hidden cause:', pairs: [
                ['More ice cream and more sunburn', 'Hot sunny weather'], ['More umbrellas and more puddles', 'Rain'],
                ['Bigger shoes and better reading', 'Getting older'], ['More coats and more snowmen', 'Winter']] }
        ],
        truthTable: [
            { prompt: 'Plant 1 got water. Plant 2 did not. Everything else was the same, and only Plant 1 grew. True or false?', headers: ['Statement', 'True?'],
              rows: [['This was a fair test of water', '?'], ['Sunlight explains the difference', '?'], ['Water helped the plant grow', '?']], answers: 'T F T' }
        ]
    },

    'modal-logic': {
        classifier: { prompt: 'Is this necessary, impossible, or could it go either way?', choices: ['Necessary', 'Impossible', 'Could go either way'], items: [
            ['"A triangle has 3 sides."', 0], ['"This ball is red all over AND blue all over."', 1],
            ['"It will be sunny on my birthday."', 2], ['"Tomorrow comes after today."', 0], ['"I will roll a 7 with one normal die."', 1]
        ] },
        pattern: [
            { prompt: 'Match each word with its meaning:', pairs: [
                ['Necessary', 'Must be true'], ['Impossible', 'Can never be true'], ['Contingent', 'Could go either way']] }
        ],
        truthTable: [
            { prompt: 'Write T if the word fits, and F if it does not:', headers: ['Statement', 'Possible?', 'Necessary?'],
              rows: [['2 + 2 = 4', '?', '?'], ['It rains tomorrow', '?', '?'], ['A circle has corners', '?', '?']], answers: 'T T T F F F' }
        ],
        builder: [
            { prompt: 'P means "it is possible" and Q means "it is necessary". Build what CONTINGENT means.', target: 'P AND NOT Q', elements: PQ }
        ]
    },

    'paradoxes': {
        classifier: { prompt: 'What kind of sentence is this?', choices: ['A paradox', 'Simply true', 'Simply false'], items: [
            ['"This sentence is false."', 0], ['"This sentence is written in words."', 1],
            ['"This sentence is written on the Moon."', 2], ['"I am a barber, and I cut hair for other people and for myself."', 1]
        ] },
        pattern: [
            { prompt: 'Match each paradox with its puzzle:', pairs: [
                ['The Liar', '"This sentence is false."'], ['The Barber', 'Does the barber shave himself or not?'], ['Pinocchio', '"My nose will grow now!"']] }
        ],
        liars: [
            { people: ['Ana', 'Ben'], says: [[0, 'Ben is a liar.', T => !T[1]], [1, 'We are both truth-tellers.', T => T[0] && T[1]]] },
            { people: ['Ana', 'Ben'], says: [[0, 'We are both liars.', T => !T[0] && !T[1]]] }
        ]
    },

    'truth-tellers': {
        classifier: { prompt: 'Who could say this on the island?', choices: ['Only a truth-teller', 'Only a liar', 'Both of them', 'Nobody'], items: [
            ['"2 + 2 = 4"', 0], ['"Fish live in trees."', 1], ['"I am a truth-teller."', 2], ['"I am a liar."', 3]
        ] },
        liars: [
            { people: ['Ana', 'Ben'], says: [[0, 'Ben is a liar.', T => !T[1]], [1, 'Snow is hot.', () => false]] },
            { people: ['Ana', 'Ben'], says: [[0, 'At least one of us is a liar.', T => !T[0] || !T[1]]] },
            { people: ['Ana', 'Ben'], says: [[0, 'Ben and I are the same kind.', T => T[0] === T[1]], [1, 'Ana is a liar.', T => !T[0]]] },
            { people: ['Ana', 'Ben', 'Cleo'], says: [[0, 'Ben is a liar.', T => !T[1]], [1, 'Cleo is a liar.', T => !T[2]], [2, 'Two plus two is four.', () => true]] },
            { people: ['Ana', 'Ben', 'Cleo'], says: [[0, 'All three of us are liars.', T => !T[0] && !T[1] && !T[2]], [1, 'Exactly one of us is a truth-teller.', T => T.filter(Boolean).length === 1]] },
            { people: ['Ana', 'Ben', 'Cleo'], says: [[0, 'Ben and Cleo are both truth-tellers.', T => T[1] && T[2]], [1, 'Ana is a liar.', T => !T[0]], [2, 'Ben is a liar.', T => !T[1]]] }
        ],
        truthTable: [
            { prompt: 'Ana says: "Ben is a liar." Write T if both can be true together, and F if not:', headers: ['Ana', 'Ben', 'Possible?'],
              rows: [['Truth-teller', 'Truth-teller', '?'], ['Truth-teller', 'Liar', '?'], ['Liar', 'Truth-teller', '?'], ['Liar', 'Liar', '?']], answers: 'F T T F' }
        ]
    },

    'detective-logic': {
        classifier: { prompt: 'There are three suspects: Ana, Ben and Cleo. How useful is this clue?', choices: ['It solves the case', 'It rules out one suspect', 'It does not help'], items: [
            ['"The thief\'s name has exactly four letters."', 0], ['"The thief is not Ben."', 1],
            ['"The thief is one of the suspects."', 2], ['"It was not Ana, and it was not Ben."', 0]
        ] },
        grid: [
            { prompt: 'Who brought which snack?', rows: ['Ana', 'Ben', 'Cleo'], cols: ['Apple', 'Cookie', 'Cheese'], clues: [
                ['Ana did not bring the apple.', p => p[0] !== 0], ['Cleo brought the cookie.', p => p[2] === 1]] },
            { prompt: 'On which floor does each friend live?', rows: ['Ana', 'Ben', 'Cleo'], cols: ['Floor 1', 'Floor 2', 'Floor 3'], clues: [
                ['Cleo lives above Ben.', p => p[2] > p[1]], ['Ana lives above Cleo.', p => p[0] > p[2]]] },
            { prompt: 'Who plays which instrument?', rows: ['Ana', 'Ben', 'Cleo', 'Dev'], cols: ['Drums', 'Piano', 'Violin', 'Flute'], clues: [
                ['Ana plays the drums or the flute.', p => p[0] === 0 || p[0] === 3], ['Ben plays the flute.', p => p[1] === 3], ['Cleo does not play the piano.', p => p[2] !== 1]] },
            { prompt: 'Which day does each friend visit?', rows: ['Ana', 'Ben', 'Cleo', 'Dev'], cols: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], clues: [
                ['Dev visits first.', p => p[3] === 0], ['Ana visits the day after Ben.', p => p[0] === p[1] + 1], ['Cleo does not visit on Thursday.', p => p[2] !== 3]] },
            { prompt: 'Who hid the key in which box?', rows: ['Ana', 'Ben', 'Cleo', 'Dev'], cols: ['Gold box', 'Silver box', 'Wood box', 'Stone box'], clues: [
                ['Ana and Ben did not use the gold box or the silver box.', p => p[0] > 1 && p[1] > 1], ['Ben did not use the wood box.', p => p[1] !== 2], ['If Cleo did not use the gold box, then Dev used the stone box.', p => p[2] === 0 || p[3] === 3]] }
        ],
        liars: [
            { people: ['Ana', 'Ben', 'Cleo'], says: [[0, 'Cleo is a liar.', T => !T[2]], [1, 'Ana and Cleo are both liars.', T => !T[0] && !T[2]], [2, 'Fire is cold.', () => false]] }
        ],
        pattern: [
            { prompt: 'Match each pair of clues with what they prove:', pairs: [
                ['It was Ana or Ben. It was not Ana.', 'It was Ben'], ['If it was Ben, the window is open. The window is closed.', 'It was not Ben'],
                ['Everyone who was there got muddy. Cleo was there.', 'Cleo got muddy']] }
        ]
    }
};

// Turn the compact lists above into one object per puzzle
Object.values(INTERACTIVE_QUESTIONS).forEach(bank => {
    if (bank.classifier) {
        const { prompt, choices, items } = bank.classifier;
        bank.classifier = items.map(([statement, a]) => ({ prompt, statement, choices, answer: choices[a] }));
    }
    if (bank.fallacy) bank.fallacy = bank.fallacy.map(([argument, answer, ...wrong]) => ({ argument, answer, choices: [answer, ...wrong] }));
    if (bank.truthTable) {
        bank.truthTable = bank.truthTable.map(q => {
            const rows = q.rows.map(r => Array.isArray(r) ? r : r.split(' '));
            const blanks = [];
            rows.forEach((row, r) => row.forEach((cell, c) => { if (cell === '?') blanks.push({ r, c }); }));
            return { ...q, rows, blanks, answers: q.answers.split(' ') };
        });
    }
    if (bank.pattern) bank.pattern = bank.pattern.map(q => ({ ...q, pairs: q.pairs.map(([left, right]) => ({ left, right })) }));
    if (bank.builder) bank.builder = bank.builder.map(q => ({ ...q, target: q.target.split(' ') }));
});

// One-line meanings shown under the names in "Spot the fallacy"
const FALLACY_HINTS = {
    'Hasty Generalization': 'Judging everything from a few examples',
    'False Dilemma': 'Pretending there are only two options',
    'Appeal to Authority': 'It must be true because someone important said so',
    'Circular Reasoning': 'Using the claim to prove itself',
    'Ad Hominem': 'Attacking the person, not the idea',
    'Straw Man': 'Twisting what the other person said',
    'False Premise': 'Good pattern, but a clue is wrong',
    'False Cause': 'It came first, so it must be the cause',
    'Slippery Slope': 'One small step must lead to something terrible',
    'Appeal to Tradition': 'We always did it, so it must be right',
    'Appeal to Popularity': 'Many people believe it, so it must be true',
    'Appeal to Ignorance': 'Nobody proved it wrong, so it must be true',
    'Affirming the Consequent': 'Running the rule backwards',
    'Denying the Antecedent': 'The IF part is false, so the THEN part must be too',
    'No Fallacy': 'The reasoning works',
    'Incorrect Equivalence': 'The two do not mean the same thing',
    'No Error': 'The two do mean the same thing'
};

// ------------------------------------------------------------
// Working out expressions: NOT first, then AND, XOR, OR, IMPLIES
// ------------------------------------------------------------
// Returns a function of { A: true, ... }, or null if the tokens make no sense.
function parseLogic(tokens) {
    let i = 0;
    const ops = [
        ['IMPLIES', (a, b) => !a || b], ['OR', (a, b) => a || b],
        ['XOR', (a, b) => a !== b], ['AND', (a, b) => a && b]
    ];
    function atom() {
        const tok = tokens[i++];
        if (tok === 'NOT') { const f = atom(); return f && (v => !f(v)); }
        if (tok === '(') { const f = level(0); return f && tokens[i++] === ')' ? f : null; }
        if (tok === 'TRUE' || tok === 'FALSE') return () => tok === 'TRUE';
        return /^[A-Z]$/.test(tok || '') ? (v => v[tok]) : null;
    }
    function level(n) {
        if (n === ops.length) return atom();
        let left = level(n + 1);
        while (left && tokens[i] === ops[n][0]) {
            i++;
            const a = left, b = level(n + 1);
            left = b && (v => ops[n][1](a(v), b(v)));
        }
        return left;
    }
    const f = level(0);
    return f && i === tokens.length ? f : null;
}

function logicTokens(text) {
    return text.replace(/([()])/g, ' $1 ').trim().split(/\s+/);
}

// Every combination of true/false for the given letters, starting with all true
function allCases(letters) {
    const out = [];
    for (let n = (1 << letters.length) - 1; n >= 0; n--) {
        const v = {};
        letters.forEach((l, k) => { v[l] = !!((n >> (letters.length - 1 - k)) & 1); });
        out.push(v);
    }
    return out;
}

function sameLogic(tokensA, tokensB) {
    const f = parseLogic(tokensA), g = parseLogic(tokensB);
    if (!f || !g) return false;
    const letters = [...new Set([...tokensA, ...tokensB])].filter(x => /^[A-Z]$/.test(x));
    return allCases(letters).every(v => f(v) === g(v));
}

function isBuilderCorrect(q, built) {
    if (q.maxLen && built.length > q.maxLen) return false;
    if (q.exact) return built.join(' ') === q.target.join(' ');
    return sameLogic(built, q.target);
}

const CIRCUIT_GATES = {
    AND: (a, b) => a && b, OR: (a, b) => a || b, XOR: (a, b) => a !== b,
    NAND: (a, b) => !(a && b), NOR: (a, b) => !(a || b)
};

// One row per combination of inputs: { inputs, want, got }
function runCircuit(q, gateNames) {
    const letters = ['A', 'B', 'C'].slice(0, q.inputs);
    const target = parseLogic(logicTokens(q.target));
    return allCases(letters).map(v => {
        const outs = [];
        q.gates.forEach((from, g) => {
            const [a, b] = from.map(x => typeof x === 'string' ? outs[+x.slice(1)] : v[letters[x]]);
            outs.push(CIRCUIT_GATES[gateNames[g]](a, b));
        });
        return { inputs: letters.map(l => v[l]), want: target(v), got: outs[outs.length - 1] };
    });
}

function allGateChoices(q) {
    return q.gates.reduce((lists) => lists.flatMap(l => Object.keys(CIRCUIT_GATES).map(g => [...l, g])), [[]]);
}

// Every way of making the people truth-tellers (true) or liars (false) that fits what they said
function solveLiars(q) {
    const keys = q.people.map((_, i) => String.fromCharCode(65 + i));
    return allCases(keys).map(v => keys.map(k => v[k]))
        .filter(T => q.says.every(([who, , test]) => T[who] === !!test(T)));
}

// Every way of matching rows to columns that fits the clues
function solveGrid(q) {
    const perms = (left) => left.length ? left.flatMap(x => perms(left.filter(y => y !== x)).map(p => [x, ...p])) : [[]];
    return perms(q.cols.map((_, i) => i)).filter(p => q.clues.every(([, test]) => test(p)));
}
