// Subject definitions and preset content per major

export interface SubjectConfig {
  id: string
  label: string
  icon: string
  presetFile: string
  topicTitle: string
  notes: { heading: string; points: string[] }[]
  mindmap: {
    center: string
    branches: { label: string; leaves: string[] }[]
  }
  flashcards: { q: string; a: string }[]
}

export const subjects: SubjectConfig[] = [
  {
    id: 'cs',
    label: 'CS & Engineering',
    icon: '💻',
    presetFile: 'Algorithms - Sorting & Complexity.pdf',
    topicTitle: 'Sorting Algorithms & Complexity',
    notes: [
      {
        heading: 'Comparison-Based Sorting',
        points: [
          'Merge Sort: divide-and-conquer, O(n log n) worst case, stable',
          'Quick Sort: average O(n log n), worst O(n²), in-place',
          'Heap Sort: O(n log n) guaranteed, not stable',
        ],
      },
      {
        heading: 'Time Complexity Classes',
        points: [
          'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)',
          'Big-O: upper bound; Big-Ω: lower bound; Big-Θ: tight bound',
          'Amortized analysis for dynamic arrays and hash tables',
        ],
      },
      {
        heading: 'Space Complexity',
        points: [
          'In-place algorithms use O(1) extra space',
          'Merge Sort requires O(n) auxiliary space',
          'Recursion stack depth counts as space usage',
        ],
      },
    ],
    mindmap: {
      center: 'Sorting & Complexity',
      branches: [
        { label: 'O(n log n)', leaves: ['Merge Sort', 'Quick Sort'] },
        { label: 'O(n²)', leaves: ['Bubble', 'Insertion'] },
        { label: 'Analysis', leaves: ['Big-O', 'Amortized'] },
      ],
    },
    flashcards: [
      {
        q: 'What is the worst-case time complexity of Quick Sort?',
        a: 'O(n²), which occurs when the pivot selection consistently results in the most unbalanced partitions.',
      },
      {
        q: 'Why is Merge Sort considered stable?',
        a: 'Because equal elements maintain their relative order in the sorted output.',
      },
      {
        q: 'What does amortized O(1) mean for dynamic arrays?',
        a: 'While individual insertions may cost O(n) during resizing, the average cost per insertion over a sequence of operations is O(1).',
      },
    ],
  },
  {
    id: 'med',
    label: 'Medicine & Life Sciences',
    icon: '🧬',
    presetFile: 'Cell Biology - Membrane Transport.pdf',
    topicTitle: 'Cell Membrane & Transport',
    notes: [
      {
        heading: 'Membrane Structure',
        points: [
          'Phospholipid bilayer forms the basic scaffold',
          'Integral proteins span the membrane; peripheral proteins attach to surfaces',
          'Fluid Mosaic Model (Singer & Nicolson, 1972)',
        ],
      },
      {
        heading: 'Transport Mechanisms',
        points: [
          'Simple diffusion: down concentration gradient, no energy needed',
          'Active transport: against gradient, requires ATP',
          'Facilitated diffusion: carrier proteins, no energy cost',
        ],
      },
      {
        heading: 'Organelle Functions',
        points: [
          'Mitochondria: aerobic respiration, ATP production',
          'Ribosomes: protein synthesis',
          'Endoplasmic reticulum: protein processing & transport',
        ],
      },
    ],
    mindmap: {
      center: 'Cell Biology',
      branches: [
        { label: 'Membrane', leaves: ['Phospholipid', 'Proteins'] },
        { label: 'Transport', leaves: ['Active', 'Passive'] },
        { label: 'Organelles', leaves: ['Mitochondria', 'Ribosome'] },
      ],
    },
    flashcards: [
      {
        q: 'What is the Fluid Mosaic Model?',
        a: 'A model describing cell membranes as fluid phospholipid bilayers with embedded proteins, proposed by Singer & Nicolson in 1972.',
      },
      {
        q: 'Difference between active transport and facilitated diffusion?',
        a: 'Active transport moves molecules against concentration gradient using ATP; facilitated diffusion moves them down the gradient via carrier proteins without energy.',
      },
      {
        q: 'Main function of mitochondria?',
        a: 'Perform aerobic respiration, converting chemical energy from organic molecules into ATP that cells can use directly.',
      },
    ],
  },
  {
    id: 'biz',
    label: 'Business & Economics',
    icon: '📊',
    presetFile: 'Microeconomics - Supply, Demand & Market Equilibrium.pdf',
    topicTitle: 'Supply, Demand & Equilibrium',
    notes: [
      {
        heading: 'Demand Curve',
        points: [
          'Inverse relationship between price and quantity demanded',
          'Shifts caused by income, preferences, substitutes/complements',
          'Price elasticity measures responsiveness to price changes',
        ],
      },
      {
        heading: 'Supply Curve',
        points: [
          'Positive relationship between price and quantity supplied',
          'Shifts caused by input costs, technology, number of sellers',
          'Short-run vs long-run supply elasticity differs',
        ],
      },
      {
        heading: 'Market Equilibrium',
        points: [
          'Equilibrium where supply equals demand',
          'Surplus pushes price down; shortage pushes price up',
          'Government intervention: price floors, price ceilings, taxes',
        ],
      },
    ],
    mindmap: {
      center: 'Market Economics',
      branches: [
        { label: 'Demand', leaves: ['Elasticity', 'Shifters'] },
        { label: 'Supply', leaves: ['Costs', 'Technology'] },
        { label: 'Equilibrium', leaves: ['Surplus', 'Shortage'] },
      ],
    },
    flashcards: [
      {
        q: 'What causes the demand curve to shift right?',
        a: 'Increase in income, favorable change in preferences, price increase of substitutes, or price decrease of complements.',
      },
      {
        q: 'What happens when price is above equilibrium?',
        a: 'A surplus occurs — quantity supplied exceeds quantity demanded, putting downward pressure on price.',
      },
      {
        q: 'What is price elasticity of demand?',
        a: 'A measure of how much quantity demanded changes in response to a price change. Elastic (>1) means highly responsive; inelastic (<1) means less responsive.',
      },
    ],
  },
  {
    id: 'law',
    label: 'Law',
    icon: '⚖️',
    presetFile: 'Contract Law - Offer, Acceptance & Consideration.pdf',
    topicTitle: 'Contract Formation',
    notes: [
      {
        heading: 'Offer',
        points: [
          'Must be definite, communicated, and show intent to be bound',
          'Distinguished from invitation to treat (e.g., display of goods)',
          'Can be revoked before acceptance (Payne v Cave)',
        ],
      },
      {
        heading: 'Acceptance',
        points: [
          'Must be unconditional and mirror the offer terms',
          'Postal rule: acceptance effective when posted (Adams v Lindsell)',
          'Silence cannot constitute acceptance (Felthouse v Bindley)',
        ],
      },
      {
        heading: 'Consideration',
        points: [
          'Something of value exchanged between parties',
          'Must be sufficient but need not be adequate',
          'Past consideration is generally not valid consideration',
        ],
      },
    ],
    mindmap: {
      center: 'Contract Law',
      branches: [
        { label: 'Offer', leaves: ['Revocation', 'Inv. to Treat'] },
        { label: 'Acceptance', leaves: ['Postal Rule', 'Mirror'] },
        { label: 'Consideration', leaves: ['Sufficiency', 'Past'] },
      ],
    },
    flashcards: [
      {
        q: 'What distinguishes an offer from an invitation to treat?',
        a: 'An offer shows intent to be bound upon acceptance; an invitation to treat merely invites others to make offers (e.g., goods displayed in a shop window).',
      },
      {
        q: 'What is the postal rule?',
        a: 'Acceptance is effective the moment the letter is posted, not when received. Established in Adams v Lindsell (1818).',
      },
      {
        q: 'Why is past consideration not valid?',
        a: 'Because consideration must be given in return for the promise. An act done before the promise was made cannot support a new contract.',
      },
    ],
  },
  {
    id: 'hum',
    label: 'Humanities & Social Sciences',
    icon: '📚',
    presetFile: 'Research Methods - Qualitative vs Quantitative.pdf',
    topicTitle: 'Research Methodology',
    notes: [
      {
        heading: 'Qualitative Methods',
        points: [
          'Focus on understanding meaning and context',
          'Techniques: interviews, ethnography, case studies',
          'Data is non-numerical; analysis via coding and themes',
        ],
      },
      {
        heading: 'Quantitative Methods',
        points: [
          'Focus on measurable data and statistical analysis',
          'Techniques: surveys, experiments, longitudinal studies',
          'Emphasizes objectivity, replicability, generalizability',
        ],
      },
      {
        heading: 'Mixed Methods',
        points: [
          'Combines qualitative and quantitative approaches',
          'Triangulation strengthens validity of findings',
          'Sequential or concurrent design strategies',
        ],
      },
    ],
    mindmap: {
      center: 'Research Methods',
      branches: [
        { label: 'Qualitative', leaves: ['Interviews', 'Ethnography'] },
        { label: 'Quantitative', leaves: ['Surveys', 'Experiments'] },
        { label: 'Mixed', leaves: ['Triangulation', 'Design'] },
      ],
    },
    flashcards: [
      {
        q: 'Key difference between qualitative and quantitative research?',
        a: 'Qualitative explores meaning through non-numerical data (interviews, observations); quantitative measures variables through numerical data and statistical analysis.',
      },
      {
        q: 'What is triangulation?',
        a: 'Using multiple methods or data sources to cross-verify findings, increasing the validity and reliability of research.',
      },
      {
        q: 'When should you use mixed methods?',
        a: 'When a research question benefits from both depth (qualitative) and breadth (quantitative), or when one method alone cannot fully address the research question.',
      },
    ],
  },
  {
    id: 'sci',
    label: 'Natural Sciences',
    icon: '🔬',
    presetFile: 'Thermodynamics - Laws & Entropy.pdf',
    topicTitle: 'Laws of Thermodynamics',
    notes: [
      {
        heading: 'First Law',
        points: [
          'Energy cannot be created or destroyed, only transformed',
          'ΔU = Q - W (internal energy = heat - work)',
          'Applies to all thermodynamic processes',
        ],
      },
      {
        heading: 'Second Law',
        points: [
          'Entropy of an isolated system never decreases',
          'Heat flows spontaneously from hot to cold',
          'No heat engine can be 100% efficient (Carnot limit)',
        ],
      },
      {
        heading: 'Entropy',
        points: [
          'Measure of disorder or number of microstates',
          'S = k_B ln Ω (Boltzmann equation)',
          'Drives the direction of spontaneous processes',
        ],
      },
    ],
    mindmap: {
      center: 'Thermodynamics',
      branches: [
        { label: '1st Law', leaves: ['Energy', 'ΔU = Q-W'] },
        { label: '2nd Law', leaves: ['Entropy', 'Carnot'] },
        { label: 'Applications', leaves: ['Engines', 'Refrigeration'] },
      ],
    },
    flashcards: [
      {
        q: 'State the First Law of Thermodynamics.',
        a: 'Energy cannot be created or destroyed. The change in internal energy equals heat added minus work done: ΔU = Q - W.',
      },
      {
        q: 'What does entropy measure?',
        a: 'The degree of disorder or randomness in a system, equivalently the number of possible microstates (S = k_B ln Ω).',
      },
      {
        q: 'Why can no heat engine be 100% efficient?',
        a: 'The Second Law requires that some heat must be rejected to a cold reservoir. Maximum efficiency is given by the Carnot limit: 1 - T_cold/T_hot.',
      },
    ],
  },
  {
    id: 'art',
    label: 'Arts & Design',
    icon: '🎨',
    presetFile: 'Design Principles - Gestalt Theory.pdf',
    topicTitle: 'Gestalt Design Principles',
    notes: [
      {
        heading: 'Proximity',
        points: [
          'Elements close together are perceived as a group',
          'Reduces visual clutter and creates logical groupings',
          'Spacing is as important as the elements themselves',
        ],
      },
      {
        heading: 'Similarity',
        points: [
          'Similar elements are perceived as related',
          'Can be based on color, shape, size, or texture',
          'Used to create visual hierarchies and categories',
        ],
      },
      {
        heading: 'Closure & Continuation',
        points: [
          'Brain fills in gaps to perceive complete forms',
          'Continuation: eye follows the smoothest path',
          'Enables minimalist design while conveying meaning',
        ],
      },
    ],
    mindmap: {
      center: 'Gestalt Principles',
      branches: [
        { label: 'Grouping', leaves: ['Proximity', 'Similarity'] },
        { label: 'Completion', leaves: ['Closure', 'Continuation'] },
        { label: 'Figure/Ground', leaves: ['Contrast', 'Depth'] },
      ],
    },
    flashcards: [
      {
        q: 'What is the Gestalt principle of proximity?',
        a: 'Elements that are close together are perceived as belonging to the same group, even if they differ in shape or color.',
      },
      {
        q: 'How does the principle of closure work?',
        a: 'The brain fills in missing information to perceive incomplete shapes as complete. This allows designers to use minimal elements while still communicating clearly.',
      },
      {
        q: 'Why is Gestalt theory important in UI design?',
        a: 'It explains how users naturally organize and interpret visual information, helping designers create intuitive layouts and clear visual hierarchies.',
      },
    ],
  },
  {
    id: 'edu',
    label: 'Education & Psychology',
    icon: '🧠',
    presetFile: 'Cognitive Psychology - Memory & Learning.pdf',
    topicTitle: 'Memory & Learning',
    notes: [
      {
        heading: 'Memory Models',
        points: [
          'Atkinson-Shiffrin: sensory → short-term → long-term',
          'Working memory: Baddeley model with central executive',
          'Encoding specificity: context aids retrieval',
        ],
      },
      {
        heading: 'Learning Strategies',
        points: [
          'Spaced repetition outperforms massed practice',
          'Active recall strengthens memory traces',
          'Interleaving improves discrimination between concepts',
        ],
      },
      {
        heading: 'Metacognition',
        points: [
          'Awareness and regulation of one\'s own learning',
          'Illusion of competency: rereading feels effective but isn\'t',
          'Self-testing reveals actual understanding gaps',
        ],
      },
    ],
    mindmap: {
      center: 'Memory & Learning',
      branches: [
        { label: 'Memory', leaves: ['Short-term', 'Long-term'] },
        { label: 'Strategies', leaves: ['Spaced Rep.', 'Active Recall'] },
        { label: 'Metacognition', leaves: ['Self-test', 'Monitoring'] },
      ],
    },
    flashcards: [
      {
        q: 'What is spaced repetition?',
        a: 'A learning technique where review sessions are spread over increasing intervals, leveraging the spacing effect to strengthen long-term retention.',
      },
      {
        q: 'Why is rereading an ineffective study strategy?',
        a: 'It creates an illusion of competency — the material feels familiar, but this familiarity doesn\'t translate to actual recall ability on tests.',
      },
      {
        q: 'Explain the Atkinson-Shiffrin memory model.',
        a: 'Information flows from sensory memory (brief) to short-term memory (limited capacity, ~20s) to long-term memory (unlimited, permanent) through rehearsal and encoding.',
      },
    ],
  },
  {
    id: 'other',
    label: 'Others',
    icon: '📝',
    presetFile: 'How to Study for Any Exam - Evidence-Based Techniques.pdf',
    topicTitle: 'Evidence-Based Study Techniques',
    notes: [
      {
        heading: 'Active Recall',
        points: [
          'Test yourself instead of passively rereading',
          'Flashcards and practice questions are most effective',
          'Retrieval practice strengthens neural pathways',
        ],
      },
      {
        heading: 'Spaced Practice',
        points: [
          'Distribute study sessions over multiple days',
          'Forgetting curve: review before memory fully decays',
          'Combine with interleaving for best results',
        ],
      },
      {
        heading: 'Elaboration',
        points: [
          'Explain concepts in your own words',
          'Connect new information to what you already know',
          'Ask "why" and "how" to deepen understanding',
        ],
      },
    ],
    mindmap: {
      center: 'Study Techniques',
      branches: [
        { label: 'Recall', leaves: ['Flashcards', 'Self-test'] },
        { label: 'Spacing', leaves: ['Schedule', 'Interleave'] },
        { label: 'Elaboration', leaves: ['Explain', 'Connect'] },
      ],
    },
    flashcards: [
      {
        q: 'Why is active recall more effective than rereading?',
        a: 'Active recall forces your brain to retrieve information, strengthening memory traces. Rereading only creates familiarity without improving actual recall ability.',
      },
      {
        q: 'What is the spacing effect?',
        a: 'Learning is more durable when study sessions are spaced apart over time, rather than crammed into a single session.',
      },
      {
        q: 'How does elaboration improve learning?',
        a: 'By explaining concepts in your own words and connecting them to prior knowledge, you create more retrieval cues and deeper understanding.',
      },
    ],
  },
]

export function getSubjectConfig(id: string): SubjectConfig {
  return subjects.find((s) => s.id === id) || subjects[subjects.length - 1]
}
