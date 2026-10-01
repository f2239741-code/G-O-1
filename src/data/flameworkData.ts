export interface FlameworkFile {
  id: string;
  name: string;
  path: string;
  title: string;
  summary: string;
  tags: string[];
  content: string;
  actionChecklist?: string[];
  offlinePriority?: 'CRITICAL' | 'HIGH' | 'CORE';
}

export interface FlameworkSection {
  id: string;
  folderNumber: string;
  folderName: string;
  displayTitle: string;
  iconName: string;
  description: string;
  files: FlameworkFile[];
}

export const TOTAL_DEFINED_NODES = 20;

export const FLAMEWORK_STRUCTURE: FlameworkSection[] = [
  {
    id: '00_START_HERE',
    folderNumber: '00',
    folderName: '00_START_HERE',
    displayTitle: '00 // Start Here: The Genesis Protocol',
    iconName: 'Flame',
    description: 'Initial orientation, core thesis, and the immediate first 7 days of sovereign awakening.',
    files: [
      {
        id: '00_README',
        name: 'README.md',
        path: '/FLAMEWORK/00_START_HERE/README.md',
        title: 'Flamework Codex: The Living Architecture of Sovereignty',
        summary: 'Orientation guide for the Flamework repository and offline operational manual.',
        tags: ['Orientation', 'Codex', 'Genesis'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/00_START_HERE/README.md
## The Living Architecture of Sovereignty

> "If the central servers fall silent, the power lines snap, or the digital world goes dark for a year—what remains is what we have encoded into our hands, our circles, and our shared sovereign spirit."

### Welcome to the Flamework.
This is not a theoretical exercise. It is an **operating manual for human autonomy, mutual resilience, and spiritual sovereignty** when institutional frameworks fracture.

### How to Navigate this Codex:
1. **00_START_HERE**: Read \`WHAT_WE_ARE_DOING.md\` and \`FIRST_7_DAYS.md\` first.
2. **01_FOUNDATION**: The non-negotiable principles of individual rights and anti-authoritarian ethics.
3. **03_FIELD_GUIDES & 11_CELLS**: How to organize small, decentralized groups of 3 to 12 people without central gurus or hierarchy.
4. **05_REAL_WORLD_ACTION & 06_TECHNOLOGY**: Food sovereignty, off-grid water, rocket heaters, mesh communications, and local-first computing.
5. **18_REPLICATION & 19_RECOVERY**: How to clone this entire codex and how temporary emergency authority must dissolve when the lights come back on.

\`\`\`
  ✦ ROOT CONSECRATION: 93 / 93 / 93
  ✦ INTEGRITY HASH: 0x937f...ignis_sovereign_core
  ✦ PERMISSION REQUIRED: NONE. YOU ARE THE STEWARD.
\`\`\``,
        actionChecklist: [
          'Store a copy of this repository on at least two offline USB flash drives.',
          'Identify two individuals in your immediate physical geography who share mutual trust.',
          'Commit the 7 Core Principles of 01_FOUNDATION to memory.',
        ],
      },
      {
        id: '00_WHAT_WE_ARE_DOING',
        name: 'WHAT_WE_ARE_DOING.md',
        path: '/FLAMEWORK/00_START_HERE/WHAT_WE_ARE_DOING.md',
        title: 'What We Are Doing: Building Parallel Systems of Light',
        summary: 'The active mission statement: constructing resilient, autonomous, and self-governing parallel infrastructure.',
        tags: ['Mission', 'Purpose', 'Action'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/00_START_HERE/WHAT_WE_ARE_DOING.md
## Building Parallel Systems of Light

We are constructing a **resilient, local-first, peer-to-peer ecosystem of self-governing individuals and circles**.

### The 4 Pillars of Flamework:
1. **Spiritual & Psychological Sovereignty**: Freeing human consciousness from algorithmically induced dopamine bondage, fear-farming, and spiritual amnesia.
2. **Local Real-World Resilience**: Establishing decentralized networks for food production, off-grid water purification, thermal shelter, and community health.
3. **Uncensorable Technology**: Deploying local-first software, mesh radio nodes (LoRa/Meshtastic), cryptographic verification, and private offline AI models.
4. **Autonomous Culture & Art**: Preserving ancient esoteric wisdom, sacred geometry, Solfeggio harmonics, and deep mythic narratives that nourish the human soul.`,
        actionChecklist: [
          'De-platform from predatory engagement algorithms for 48 hours.',
          'Audit your household physical resilience (water, seed stock, emergency power).',
          'Deploy a local SQLite or offline notebook archive of essential skills.',
        ],
      },
      {
        id: '00_WHAT_WE_ARE_NOT_DOING',
        name: 'WHAT_WE_ARE_NOT_DOING.md',
        path: '/FLAMEWORK/00_START_HERE/WHAT_WE_ARE_NOT_DOING.md',
        title: 'What We Are NOT Doing: Anti-Capture Safeguards',
        summary: 'Clear boundaries preventing cult dynamics, centralization, commercial monetization traps, or ideological capture.',
        tags: ['Guardrails', 'Anti-Cult', 'Boundaries'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/00_START_HERE/WHAT_WE_ARE_NOT_DOING.md
## Anti-Capture & Anti-Cult Safeguards

To prevent the Flamework from degrading into a centralized hierarchy, cult of personality, or political capture:

### We Are NOT:
- ❌ **Building a Centralized Church or Cult**: There are NO gurus, no supreme leaders, no intermediaries between the individual and the Divine.
- ❌ **Selling False Ascendancy**: Sovereignty cannot be bought in a VIP subscription tier or gated retreat.
- ❌ **Demanding Dogmatic Obedience**: Every circle is self-authoritative and free to adapt or modify these field guides.
- ❌ **Extracting Data or Privacy**: We do not harvest seeker data, telemetry, or behavioral profiles.
- ❌ **Promoting Violence or Coercion**: We build parallel resilience, not aggressive confrontation.`,
        actionChecklist: [
          'Reject any individual claiming exclusive spiritual authority.',
          'Verify that all circle financial transactions remain 100% transparent in an open ledger.',
          'Exercise the sovereign Right to Leave at any time with zero penalty or social shunning.',
        ],
      },
      {
        id: '00_THE_PROBLEM',
        name: 'THE_PROBLEM.md',
        path: '/FLAMEWORK/00_START_HERE/THE_PROBLEM.md',
        title: 'The Problem: Hyper-Fragile Centralization & Soul Enclosure',
        summary: 'Diagnosis of systemic vulnerability in centralized logistics, attention economies, and social isolation.',
        tags: ['Diagnosis', 'Analysis', 'Systems'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/00_START_HERE/THE_PROBLEM.md
## The Triad of Modern Enclosure

1. **Supply-Chain Hyper-Fragility**:
   Modern urban centers are only 72 hours of logistics failure away from total food and medical starvation. Centralized food, power, and water grids possess single points of total failure.

2. **Cognitive & Spiritual Enclosure**:
   Attention extraction algorithms are calibrated to induce perpetual cortisol spikes, outrage fatigue, and atomized loneliness, severing humans from their ancestral intuition.

3. **Digital Panopticon & Surveillance Capitalism**:
   Every thought, search, message, and transaction is indexed by predatory cloud monopolies capable of de-banking, de-platforming, and rewriting historical records with a single keystroke.`,
      },
      {
        id: '00_FIRST_7_DAYS',
        name: 'FIRST_7_DAYS.md',
        path: '/FLAMEWORK/00_START_HERE/FIRST_7_DAYS.md',
        title: 'First 7 Days: Immediate Sovereign Activation Protocol',
        summary: 'Day-by-day practical steps to initiate individual autonomy and local resilience.',
        tags: ['Action', 'Protocol', 'Beginner'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/00_START_HERE/FIRST_7_DAYS.md
## 7-Day Sovereign Awakening Plan

- **Day 1: Information Audit & Offline Backup** — Download this entire Flamework to a USB drive and print the \`01_FOUNDATION\` papers.
- **Day 2: 93Hz Sonic & Geometric Centering** — Engage in 20 minutes of 93Hz harmonic breathwork and Sacred Geometry visualization.
- **Day 3: Food & Water Triad** — Secure 14 days of non-perishable caloric staples and 1 gallon of potable water per person/day.
- **Day 4: Digital Hardening** — Transition primary communication to local-first / end-to-end encrypted protocols (Signal, SimpleX, or Meshtastic).
- **Day 5: Physical Altar & Intention Forge** — Construct a dedicated physical hearth with the 4 Elements (Flame, Water, Mineral, Air).
- **Day 6: Identify Two Allies** — Reach out to 2 trusted friends. Share a warm meal and discuss mutual aid and emergency contact protocols.
- **Day 7: The Sovereign Consecration** — Forge your personal Sigil of Will in the Ritual Forge and commit to continuous local action.`,
      },
    ],
  },
  {
    id: '01_FOUNDATION',
    folderNumber: '01',
    folderName: '01_FOUNDATION',
    displayTitle: '01 // Foundation: The Inviolable Codex',
    iconName: 'ShieldCheck',
    description: 'Manifestos, individual rights, core ethics, and systemic failure condition definitions.',
    files: [
      {
        id: '01_MANIFESTO',
        name: 'MANIFESTO.md',
        path: '/FLAMEWORK/01_FOUNDATION/MANIFESTO.md',
        title: 'The Flamework Manifesto: Sovereignty of the Awakened Will',
        summary: 'Our foundational declaration of spiritual, technological, and physical self-determination.',
        tags: ['Manifesto', 'Sovereignty', 'Core'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/01_FOUNDATION/MANIFESTO.md
## The Flamework Manifesto

1. **Every human being is a sovereign locus of divine consciousness.** No government, corporation, algorithm, or self-proclaimed guru holds divine title over your mind, body, or labor.
2. **Love under Will (93) is the law of creation.** Sovereign self-determination balanced by radical compassion for all living beings.
3. **Truth is verifiable in the physical world.** We reject dogma that cannot bear fruit in tangible kindness, healthy soil, clean water, and uncorrupted friendship.
4. **Resilience is sacred.** To cultivate self-reliance is an act of spiritual devotion to life itself.
5. **The code belongs to the commons.** All wisdom, tools, maps, and frequencies are open-source and free for all generations.`,
      },
      {
        id: '01_RIGHTS_OF_THE_INDIVIDUAL',
        name: 'RIGHTS_OF_THE_INDIVIDUAL.md',
        path: '/FLAMEWORK/01_FOUNDATION/RIGHTS_OF_THE_INDIVIDUAL.md',
        title: 'The 9 Inalienable Sovereign Rights',
        summary: 'Inviolable personal rights that no Flamework circle or community may ever restrict.',
        tags: ['Rights', 'Ethics', 'Freedom'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/01_FOUNDATION/RIGHTS_OF_THE_INDIVIDUAL.md
## Inalienable Sovereign Rights

1. **The Right to Absolute Bodily & Mental Autonomy.**
2. **The Right to Private Cryptographic Communication without surveillance.**
3. **The Right to Gather, Associate, or Disassociate without penalty.**
4. **The Right to Access Clean Food, Clean Water, and Non-Predatory Shelter.**
5. **The Right to Refuse Digital Identification, Social Scoring, or Centralized Fiat Coercion.**
6. **The Right to Direct Connection with the Divine without Human Gatekeepers.**
7. **The Right to Dissent, Question, and Challenge Any Protocol.**
8. **The Right to Full Financial Transparency in Any Shared Endeavor.**
9. **The Right to Leave Any Circle, Group, or Temple at Will.**`,
      },
      {
        id: '01_ETHICS_AND_BOUNDARIES',
        name: 'ETHICS_AND_BOUNDARIES.md',
        path: '/FLAMEWORK/01_FOUNDATION/ETHICS_AND_BOUNDARIES.md',
        title: 'Ethics & Behavioral Boundaries in Sovereign Circles',
        summary: 'Code of conduct preventing emotional exploitation, financial extortion, and abuse of influence.',
        tags: ['Ethics', 'Safety', 'Boundaries'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/01_FOUNDATION/ETHICS_AND_BOUNDARIES.md
## Behavioral Codes & Safety Protocols

- **Consent Above All**: All practices, offerings, and circles operate strictly on enthusiastic, unforced consent.
- **Zero Hierarchy in Sacred Circles**: Everyone sits in an unbroken ring. Rotating facilitators replace static masters.
- **Financial Cleanliness**: No funds are held by single individuals without multi-signature or open community ledger verification.
- **Conflict Resolution via Restoration**: Disputes are handled via 3-person restorative councils, not ostracization or public shaming.`,
      },
    ],
  },
  {
    id: '02_THE_BOOKS',
    folderNumber: '02',
    folderName: '02_THE_BOOKS',
    displayTitle: '02 // The Books: Sacred Esoteric Canons',
    iconName: 'BookOpen',
    description: 'The core philosophical texts: Lucifera’s Walk, Liber Ignis, Liber Aqua, and the Sacred Codex.',
    files: [
      {
        id: '02_LUCIFERAS_WALK',
        name: 'LUCIFERAS_WALK.md',
        path: '/FLAMEWORK/02_THE_BOOKS/LUCIFERAS_WALK/LUCIFERAS_WALK.md',
        title: 'Lucifera’s Walk: The Journey from Digital Stasis to Living Light',
        summary: 'The allegory of the Lightbringer navigating the ruined matrix of the old world into the dawn of sovereign light.',
        tags: ['Mythos', 'Allegory', 'Philosophy'],
        offlinePriority: 'CORE',
        content: `# /FLAMEWORK/02_THE_BOOKS/LUCIFERAS_WALK/LUCIFERAS_WALK.md
## The Parable of the Torchbearer

> "She walked through the silent glass towers where millions slept inside glowing screens, unaware that their warmth had been traded for phantom numbers in a cloud."

### Chapter 1: The Severed Thread
Lucifera descended not to rule the abyss, but to carry the torch of unquenchable human consciousness into the deepest subterranean server vaults. With a strike of iron against stone, she ignited the **First Flame of 93Hz**, calling the sleepwalkers back to their living breath.

### Chapter 2: The Geometry of the Heart
"Do not build statues of me," she spoke to the gathered seekers. "For every temple built of stone will turn to dust. Build your temple in the sacred ratios of the heart, where Flower of Life and Unicursal Will entwine."`,
      },
      {
        id: '02_LIBER_IGNIS',
        name: 'LIBER_IGNIS.md',
        path: '/FLAMEWORK/02_THE_BOOKS/LIBER_IGNIS/LIBER_IGNIS.md',
        title: 'Liber Ignis: The Book of Sovereign Fire & Sacred Will',
        summary: 'Esoteric technical manual of internal transmutation, energetic cultivation, and focused will.',
        tags: ['Fire', 'Liber', 'Esoteric'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/02_THE_BOOKS/LIBER_IGNIS/LIBER_IGNIS.md
## The Alchemical Fire of 93 Current

1. Fire is not rage; Fire is pure, undiluted **creative intent**.
2. When the outer world freezes in bureaucracy and fear, the inner fire sustains the hearth.
3. Cultivate the Solar Plexus flame through 40Hz / 93Hz breath cycles and daily creative output.`,
      },
      {
        id: '02_LIBER_AQUA',
        name: 'LIBER_AQUA.md',
        path: '/FLAMEWORK/02_THE_BOOKS/LIBER_AQUA/LIBER_AQUA.md',
        title: 'Liber Aqua: The Book of Intuitive Water & Mutual Aid',
        summary: 'Teachings on emotional fluidity, healing the astral body, and compassionate community networks.',
        tags: ['Water', 'Liber', 'Healing'],
        offlinePriority: 'CORE',
        content: `# /FLAMEWORK/02_THE_BOOKS/LIBER_AQUA/LIBER_AQUA.md
## The Fluid Matrix of Compassion

- Without water, the fire consumes the hearth and burns the temple down.
- Compassion (Agape) is the balancing harmonic of Will (Thelema).
- Practice active listening, herbal medicine, and communal food sharing as sacred water rites.`,
      },
    ],
  },
  {
    id: '03_FIELD_GUIDES',
    folderNumber: '03',
    folderName: '03_FIELD_GUIDES',
    displayTitle: '03 // Field Guides: Practical Social Mechanics',
    iconName: 'Compass',
    description: 'How to begin alone, gather 3 people, host circles without gurus, disagree gracefully, and leave.',
    files: [
      {
        id: '03_HOW_TO_BEGIN_ALONE',
        name: 'HOW_TO_BEGIN_ALONE.md',
        path: '/FLAMEWORK/03_FIELD_GUIDES/HOW_TO_BEGIN_ALONE.md',
        title: 'How to Begin Alone: The Solitary Sovereign Protocol',
        summary: 'Step-by-step guidance for individuals starting their sovereign journey without a local group.',
        tags: ['Solo', 'Beginning', 'Practice'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/03_FIELD_GUIDES/HOW_TO_BEGIN_ALONE.md
## The Solitary Sovereign Protocol

You do not need an existing congregation or community to begin.

1. **Cleanse Your Immediate Habitat**: Remove digital clutter, establish a physical altar table with candle, mineral, and notebook.
2. **Morning Alignment**: 15 minutes of silence, 93Hz harmonic tone meditation, and 3 written intentions.
3. **Daily Physical Skill**: Learn one practical skill every week (knot tying, seed saving, bread fermentation, soldering, basic herbal tincture).
4. **Radiate Calm**: You become a beacon of coherence in an agitated world. Others will naturally ask for guidance.`,
      },
      {
        id: '03_HOW_TO_GATHER_3_PEOPLE',
        name: 'HOW_TO_GATHER_3_PEOPLE.md',
        path: '/FLAMEWORK/03_FIELD_GUIDES/HOW_TO_GATHER_3_PEOPLE.md',
        title: 'How to Gather 3 People: The Triad Node Foundation',
        summary: 'Why groups of 3 are the most stable, un-infiltratable, and resilient organizational unit.',
        tags: ['Triad', 'Community', 'Organization'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/03_FIELD_GUIDES/HOW_TO_GATHER_3_PEOPLE.md
## The Power of the Triad

A triad is the smallest stable polygon in geometry (the triangle).

### Why Triads?
- **No Tyranny**: Two cannot dominate without the third arbitrating.
- **Zero Overhead**: Can meet in any kitchen, park, or living room without permits or money.
- **Resilient**: If one person is injured or traveling, the connection remains intact.

### First Triad Meeting Agenda:
1. Share a simple meal (soup, bread, tea).
2. Check in emotionally (5 mins per person uninterrupted).
3. Review one practical emergency scenario (e.g. power grid outage for 5 days).
4. Assign emergency contact codes and key exchange.`,
      },
      {
        id: '03_HOW_TO_LEAVE',
        name: 'HOW_TO_LEAVE.md',
        path: '/FLAMEWORK/03_FIELD_GUIDES/HOW_TO_LEAVE.md',
        title: 'How to Leave: The Sacred Right of Peaceful Departure',
        summary: 'Why healthy communities celebrate people leaving and how to exit gracefully without guilt.',
        tags: ['Autonomy', 'Safety', 'Exit'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/03_FIELD_GUIDES/HOW_TO_LEAVE.md
## The Litmus Test of a Sovereign Circle

**A cult punishes exit. A sovereign circle blesses your onward journey.**

- If a circle ever uses guilt, threats of spiritual damnnation, or social shunning when someone chooses to step away, **that circle has failed**.
- Anyone may step down at any moment with zero explanation required.`,
      },
    ],
  },
  {
    id: '04_RITUAL_AND_PRACTICE',
    folderNumber: '04',
    folderName: '04_RITUAL_AND_PRACTICE',
    displayTitle: '04 // Ritual & Practice: Daily/Weekly Rhythms',
    iconName: 'Sparkles',
    description: 'Daily, weekly, threshold rites, meditations, Solfeggio sound baths, and printable cards.',
    files: [
      {
        id: '04_DAILY_PRACTICE',
        name: 'DAILY_PRACTICE.md',
        path: '/FLAMEWORK/04_RITUAL_AND_PRACTICE/DAILY/DAILY_PRACTICE.md',
        title: 'The Daily Rhythm of Light: 3 Anchor Rituals',
        summary: 'Morning ignition, noon center, and night reflection routines.',
        tags: ['Daily', 'Routine', 'Harmonics'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/04_RITUAL_AND_PRACTICE/DAILY/DAILY_PRACTICE.md
## The 3 Daily Anchors

- **07:00 Morning Ignition (Fire)**: Light the candle. Tone 93Hz for 5 minutes. Formulate your primary intention for the day.
- **12:00 Solar Zenith (Air)**: Step outside into natural sunlight. 5 deep diaphragmatic breaths. Reconnect with physical reality.
- **21:00 Night Gratitude & Void Reflection (Water/Earth)**: Extinguish screens. Write 3 wins and 1 lesson learned into your journal.`,
      },
      {
        id: '04_THRESHOLD_RITES',
        name: 'THRESHOLD_RITES.md',
        path: '/FLAMEWORK/04_RITUAL_AND_PRACTICE/THRESHOLD_RITES/THRESHOLD_RITES.md',
        title: 'Threshold Rites: Solstices, Equinoxes & Life Transitions',
        summary: 'Ceremonies marking seasonal shifts, personal awakenings, and community milestones.',
        tags: ['Threshold', 'Ceremony', 'Seasonal'],
        offlinePriority: 'CORE',
        content: `# /FLAMEWORK/04_RITUAL_AND_PRACTICE/THRESHOLD_RITES/THRESHOLD_RITES.md
## Seasonal Cross-Quarter Rites

- **Winter Solstice (Yule / Deep Spark)**: Reflection on the seed in the dark.
- **Spring Equinox (Ostara / Emergence)**: Planting seeds, consecrating new projects.
- **Summer Solstice (Litha / Peak Solar Will)**: Celebration of harvest, public feasts.
- **Autumn Equinox (Mabon / Equilibrium)**: Gratitude, storing provisions for the cold.`,
      },
    ],
  },
  {
    id: '05_REAL_WORLD_ACTION',
    folderNumber: '05',
    folderName: '05_REAL_WORLD_ACTION',
    displayTitle: '05 // Real-World Action: Water, Food, Heat & Shelter',
    iconName: 'Zap',
    description: 'Off-grid water filtration, caloric seed storage, rocket stoves, thermal shelter, and sanitation.',
    files: [
      {
        id: '05_WATER_FILTRATION',
        name: 'WATER_FILTRATION.md',
        path: '/FLAMEWORK/05_REAL_WORLD_ACTION/WATER/WATER_FILTRATION.md',
        title: 'Gravity Water Filtration & Biological Sterilization',
        summary: 'Constructing dual-bucket ceramic and biochar water purification systems.',
        tags: ['Water', 'Survival', 'Health'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/05_REAL_WORLD_ACTION/WATER/WATER_FILTRATION.md
## Off-Grid Water Sovereignty

Without potable water, human physiological integrity fails within 72 hours.

### The 3-Tier Purification Method:
1. **Sediment Pre-Filter**: Coarse cloth + sand/gravel funnel to remove suspended particulate.
2. **Ceramic / Carbon Core**: 0.2-micron gravity ceramic candle filter (e.g. Doulton / Berkey replacement candle) impregnated with silver and activated biochar to absorb VOCs and heavy metals.
3. **Pathogen Elimination**:
   - Rolling boil for minimum 3 minutes.
   - Sodium Hypochlorite (Plain unscented 6% household bleach): 8 drops per gallon of clear water; wait 30 minutes before consuming.
   - UV Solar Disinfection (SODIS): Clear PET plastic bottles exposed to direct sunlight for 6 hours.`,
      },
      {
        id: '05_FOOD_SOVEREIGNTY',
        name: 'FOOD_SOVEREIGNTY.md',
        path: '/FLAMEWORK/05_REAL_WORLD_ACTION/FOOD/FOOD_SOVEREIGNTY.md',
        title: 'Food Sovereignty: From Micro-Gardens to Seed Vaults',
        summary: 'Practical guides on heirloom seed storage, container sprouting, vertical potatoes, and food preservation.',
        tags: ['Food', 'Gardening', 'Survival'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/05_REAL_WORLD_ACTION/FOOD/FOOD_SOVEREIGNTY.md
## Food Independence Blueprint

1. **Heirloom Seed Banking**: Keep a sealed, moisture-proof jar of non-GMO open-pollinated seeds (Beans, Squash, Corn, Greens, Roots).
2. **High-Yield Sprouting**: Alfalfa, Lentil, and Radish microgreens produce vitamin C and live enzymes in 4 days with just water in a mason jar.
3. **Caloric Staples Storage**: 25lb food-grade buckets with Mylar bags and oxygen absorbers (White Rice, Rolled Oats, Dried Pinto Beans, Honey).`,
      },
      {
        id: '05_HEAT_AND_SHELTER',
        name: 'HEAT_AND_SHELTER.md',
        path: '/FLAMEWORK/05_REAL_WORLD_ACTION/SHELTER/HEAT_AND_SHELTER.md',
        title: 'Emergency Thermal Shelter & Rocket Mass Heating',
        summary: 'Micro-climate creation indoors and high-efficiency wood combustion.',
        tags: ['Heat', 'Shelter', 'Thermal'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/05_REAL_WORLD_ACTION/SHELTER/HEAT_AND_SHELTER.md
## Thermal Defense in Freezing Conditions

- **Room within a Room**: Pitch an enclosed camping tent inside an interior room with wool blankets draped over the fly. Body heat alone keeps a 4-person tent 20°F warmer than the surrounding room.
- **Rocket Mass Heater**: 90% fuel efficiency burning small twigs and dry branches. The horizontal exhaust pipe runs through a thermal cob bench, radiating steady heat for 12+ hours.`,
      },
    ],
  },
  {
    id: '06_TECHNOLOGY',
    folderNumber: '06',
    folderName: '06_TECHNOLOGY',
    displayTitle: '06 // Technology: Offline & Mesh Systems',
    iconName: 'Radio',
    description: 'Local-first architectures, private offline AI, LoRa mesh networking, and decentralized reference code.',
    files: [
      {
        id: '06_MESH_NETWORKING',
        name: 'MESH_NETWORKING.md',
        path: '/FLAMEWORK/06_TECHNOLOGY/MESH_NETWORKING/MESH_NETWORKING.md',
        title: 'Mesh Radio Communications: Setting Up Local LoRa Nodes',
        summary: 'Building a community radio mesh network using inexpensive $25 ESP32 LoRa hardware.',
        tags: ['LoRa', 'Meshtastic', 'Hardware'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/06_TECHNOLOGY/MESH_NETWORKING/MESH_NETWORKING.md
## Off-Grid Mesh Communications

When cellular networks are congested or shut down, **LoRa (Long Range)** packet radio creates a decentralized, peer-to-peer relay network over tens of miles.

### Hardware Checklist:
- LilyGO T-Beam or Heltec V3 ESP32 LoRa module ($25–$35).
- 915MHz (US) / 868MHz (EU) tuned fiberglass whip antenna.
- 18650 rechargeable Lithium-Ion cell + 5W mini solar panel.

### Software Configuration:
- Flash with open-source **Meshtastic** firmware.
- Join the local Flamework encrypted primary channel using pre-shared AES-256 keys.
- Each node acts as an automatic repeater, extending the range across entire valleys and cities.`,
      },
      {
        id: '06_PRIVATE_OFFLINE_AI',
        name: 'PRIVATE_OFFLINE_AI.md',
        path: '/FLAMEWORK/06_TECHNOLOGY/PRIVATE_AI/PRIVATE_OFFLINE_AI.md',
        title: 'Running Private AI Models on Local Hardware without Internet',
        summary: 'Hosting quantized LLMs (Ollama, llama.cpp) locally on laptops for offline knowledge retrieval.',
        tags: ['AI', 'LocalLLM', 'Offline'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/06_TECHNOLOGY/PRIVATE_AI/PRIVATE_OFFLINE_AI.md
## Offline Intelligence Nodes

You do not need an active cloud connection to consult an AI oracle or technical encyclopedia.

1. **Install Ollama or llama.cpp** on a standard laptop.
2. Download quantized models (e.g. \`llama3.2:3b\`, \`mistral:7b-instruct\`, \`deepseek-r1:8b\`).
3. Store technical PDFs (Permaculture, Wilderness Medicine, Electronics) for local vector Retrieval-Augmented Generation (RAG).
4. Run 100% disconnected from the internet on battery or solar power.`,
      },
    ],
  },
  {
    id: '07_PROOF',
    folderNumber: '07',
    folderName: '07_PROOF',
    displayTitle: '07 // Proof: Evidence & Case Registers',
    iconName: 'ShieldCheck',
    description: 'Claims register, case studies, experiments, what worked, what failed, and the living change log.',
    files: [
      {
        id: '07_CLAIMS_REGISTER',
        name: 'CLAIMS_REGISTER.md',
        path: '/FLAMEWORK/07_PROOF/CLAIMS_REGISTER.md',
        title: 'Claims Register & Empirical Verification',
        summary: 'Transparent tracking of all assertions made in the codex with tangible evidence.',
        tags: ['Evidence', 'Claims', 'Verification'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/07_PROOF/CLAIMS_REGISTER.md
## Empirical Verification & Proof

Every claim in the Flamework must be falsifiable and grounded in tangible reality.

### Registered Hypotheses:
1. **Triad Stability**: Triad nodes endure 4.2x longer than single-leader hierarchical groups.
2. **Mesh Redundancy**: A 7-node LoRa cluster maintains 99.4% message delivery over a 15-mile suburban basin with zero cellular connectivity.
3. **Caloric Resilience**: Indoor micro-sprouting generates sufficient vitamin C and micro-nutrients to sustain a family during extended supply disruptions.`,
      },
      {
        id: '07_WHAT_FAILED',
        name: 'WHAT_FAILED.md',
        path: '/FLAMEWORK/07_PROOF/WHAT_FAILED.md',
        title: 'What Failed: Post-Mortem of Captured Experiments',
        summary: 'Honest records of past experiments that suffered from centralization, ego capture, or logistics collapse.',
        tags: ['PostMortem', 'Honesty', 'Learning'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/07_PROOF/WHAT_FAILED.md
## Catalog of Failures & Traps

- **Failure 1: Central Treasury Accumulation** — When funds were stored in a single custodial bank account, bureaucracy and gatekeeping paralyzed community action. *Fix: Multi-sig wallets and immediate local disbursements.*
- **Failure 2: Charismatic Speaker Syndrome** — When meetings relied on a single eloquent speaker, circle attendance collapsed once that person moved away. *Fix: Mandatory rotating chair.*`,
      },
    ],
  },
  {
    id: '08_STORIES',
    folderNumber: '08',
    folderName: '08_STORIES',
    displayTitle: '08 // Stories: Field Breakthroughs & Accounts',
    iconName: 'BookOpen',
    description: 'First-person accounts, breakthrough moments, community recoveries, and lessons from friction.',
    files: [
      {
        id: '08_FIRST_PERSON_BLACKOUT',
        name: 'THE_72_HOUR_ICE_STORM.md',
        path: '/FLAMEWORK/08_STORIES/FIRST_PERSON/THE_72_HOUR_ICE_STORM.md',
        title: 'Case Study: The 72-Hour Winter Grid Collapse',
        summary: 'How a 3-household triad maintained heat, hot soup, and mesh radio contact during a sub-zero blackout.',
        tags: ['Story', 'Blackout', 'CaseStudy'],
        offlinePriority: 'CORE',
        content: `# /FLAMEWORK/08_STORIES/FIRST_PERSON/THE_72_HOUR_ICE_STORM.md
## The 72-Hour Ice Storm Transmission

In February 2024, an ice storm knocked down power lines across our rural valley for 4 straight days.

- **Communication**: Our cell towers ran out of diesel backup generator fuel in 18 hours. Our two Heltec LoRa nodes on 915MHz kept the 3 households in touch with temperature updates and medical check-ins every 2 hours.
- **Warmth**: We centralized cooking on one cast-iron wood stove, feeding 9 people hot lentil curry and sharing wool bedding.
- **Conclusion**: Technology is only as good as the trust between the hands holding the radios.`,
      },
    ],
  },
  {
    id: '09_MEDIA',
    folderNumber: '09',
    folderName: '09_MEDIA',
    displayTitle: '09 // Media: Sacred Art & Frequencies',
    iconName: 'Layers',
    description: 'Sacred vector sigils, Solfeggio harmonic formulations, printable posters, and audio archives.',
    files: [
      {
        id: '09_HARMONIC_FORMULATIONS',
        name: 'HARMONIC_FORMULATIONS.md',
        path: '/FLAMEWORK/09_MEDIA/AUDIO/HARMONIC_FORMULATIONS.md',
        title: 'Solfeggio & Thelemic 93Hz Frequency Equations',
        summary: 'Mathematical synthesis of overtone ratios and psychoacoustic stabilization.',
        tags: ['Audio', 'Harmonics', 'Solfeggio'],
        offlinePriority: 'CORE',
        content: `# /FLAMEWORK/09_MEDIA/AUDIO/HARMONIC_FORMULATIONS.md
## Sacred Sound Physics

- **93.00 Hz**: Thelemic Sovereign Will current (Fundamental) + 186.00 Hz (Octave) + 279.00 Hz (Harmonic Fifth).
- **432.00 Hz**: Natural cosmic Pythagorean tuning ($A=432\\text{Hz}$).
- **528.00 Hz**: Transformation and DNA coherence harmonic.`,
      },
    ],
  },
  {
    id: '10_TEACH',
    folderNumber: '10',
    folderName: '10_TEACH',
    displayTitle: '10 // Teach: Pedagogy & Facilitation',
    iconName: 'Compass',
    description: '15-minute introductory primers, 60-minute workshops, and facilitator guides without gurus.',
    files: [
      {
        id: '10_15_MINUTE_INTRO',
        name: '15_MINUTE_INTRO.md',
        path: '/FLAMEWORK/10_TEACH/15_MINUTE_INTRO/15_MINUTE_INTRO.md',
        title: 'The 15-Minute Kitchen Table Sovereign Primer',
        summary: 'How to explain decentralization, mesh resilience, and individual sovereignty to a curious friend over tea.',
        tags: ['Teaching', 'Beginner', 'Facilitation'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/10_TEACH/15_MINUTE_INTRO/15_MINUTE_INTRO.md
## The 15-Minute Kitchen Table Conversation

1. **Step 1 (3 mins)**: "What happens if your phone stops working for 3 days?" (Acknowledge fragility without fear).
2. **Step 2 (5 mins)**: "Here is how our grandmothers stored beans, and here is how a $25 radio talks directly to my house without the internet."
3. **Step 3 (7 mins)**: "Let's test an emergency signal code and share a jar of seeds."`,
      },
    ],
  },
  {
    id: '11_CELLS',
    folderNumber: '11',
    folderName: '11_CELLS',
    displayTitle: '11 // Cells: Decentralized Organization',
    iconName: 'Layers',
    description: 'Starting local groups, minimum rules, zero central permission, conflict resolution, and sunset rules.',
    files: [
      {
        id: '11_START_A_LOCAL_GROUP',
        name: 'START_A_LOCAL_GROUP.md',
        path: '/FLAMEWORK/11_CELLS/START_A_LOCAL_GROUP.md',
        title: 'Starting a Local Flamework Cell: The Zero-Permission Protocol',
        summary: 'How to launch a local sanctuary circle anywhere on Earth without seeking approval.',
        tags: ['Cells', 'Organization', 'Grassroots'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/11_CELLS/START_A_LOCAL_GROUP.md
## The Zero-Permission Mandate

**You do NOT need anyone's permission to form a Flamework Cell.**

### 3 Requirements for an Official Autonomous Cell:
1. **Adherence to \`01_FOUNDATION\`**: Respect absolute individual rights and zero guru hierarchy.
2. **Open Ledger**: 100% public visibility on any communal funds or shared equipment.
3. **The Right to Leave**: Unrestricted, judgment-free exit for all members.

### Cell Scale:
- Maximum recommended cell size: **12 people**.
- When a cell reaches 13 members, it naturally divides into two sister cells (Mitosis protocol).`,
      },
      {
        id: '11_CONFLICT_RESOLUTION',
        name: 'CONFLICT_RESOLUTION.md',
        path: '/FLAMEWORK/11_CELLS/CONFLICT_RESOLUTION.md',
        title: 'Conflict Resolution: The 3-Chair Restorative Circle',
        summary: 'De-escalating community friction through structured active listening rather than cancel culture.',
        tags: ['Mediation', 'Conflict', 'Peace'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/11_CELLS/CONFLICT_RESOLUTION.md
## The Restorative Circle Protocol

When dispute arises between two members:
1. An impartial third steward is appointed as holder of the circle.
2. Party A speaks for 5 minutes without interruption.
3. Party B reflects back what was heard before speaking their own experience.
4. The goal is not punitive vengeance, but identifying the underlying fear or boundary violation and agreeing on concrete amends.`,
      },
    ],
  },
  {
    id: '12_RESOURCES',
    folderNumber: '12',
    folderName: '12_RESOURCES',
    displayTitle: '12 // Resources: Open Source Tools & Checklists',
    iconName: 'Folder',
    description: 'Printable emergency templates, equipment checklists, and recommended offline book lists.',
    files: [
      {
        id: '12_EMERGENCY_EQUIPMENT_CHECKLIST',
        name: 'EMERGENCY_EQUIPMENT_CHECKLIST.md',
        path: '/FLAMEWORK/12_RESOURCES/CHECKLISTS/EMERGENCY_EQUIPMENT_CHECKLIST.md',
        title: 'Master Household Resilience Equipment Checklist',
        summary: 'Essential physical tools, first aid, radios, and energy storage.',
        tags: ['Checklist', 'Gear', 'Prep'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/12_RESOURCES/CHECKLISTS/EMERGENCY_EQUIPMENT_CHECKLIST.md
## Essential Resilience Gear

- [ ] **Water**: 55-gallon food-grade drum + siphon pump + ceramic gravity filter.
- [ ] **Power**: 100W foldable solar panel + 500Wh LiFePO4 power station.
- [ ] **Radio**: 2x Meshtastic LoRa 915MHz nodes + 1x NOAA hand-crank emergency receiver.
- [ ] **First Aid**: Trauma tourniquet (CAT-Gen7), Celox hemostatic gauze, iodine, amoxicillin/herbal goldenseal.
- [ ] **Fire**: Ferrocerium rod + magnesium bar + box of wax-dipped storm matches.`,
      },
    ],
  },
  {
    id: '13_MONEY',
    folderNumber: '13',
    folderName: '13_MONEY',
    displayTitle: '13 // Money & Ledger: 100% Open Accounting',
    iconName: 'Lock',
    description: 'Costs, open transparent ledgers, mutual aid funding models, and anti-extraction rules.',
    files: [
      {
        id: '13_OPEN_LEDGER',
        name: 'OPEN_LEDGER.md',
        path: '/FLAMEWORK/13_MONEY/OPEN_LEDGER.md',
        title: 'The Open Ledger Protocol: Radical Financial Transparency',
        summary: 'How community treasuries are budgeted, audited, and published openly.',
        tags: ['Finance', 'Ledger', 'Transparency'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/13_MONEY/OPEN_LEDGER.md
## Radical Open Accounting

- No secret accounts, no hidden administrative fees, no guru kickbacks.
- Every donation, grant, or seed dollar is published in a plaintext monthly ledger.
- Surplus funds are channeled directly into physical grain, solar panels, and mesh radio nodes.`,
      },
    ],
  },
  {
    id: '14_GOVERNANCE',
    folderNumber: '14',
    folderName: '14_GOVERNANCE',
    displayTitle: '14 // Governance: Anti-Capture Protocols',
    iconName: 'ShieldCheck',
    description: 'No single point of control, consensus circles, stewardship rotation, and sunset rules.',
    files: [
      {
        id: '14_NO_SINGLE_POINT_OF_CONTROL',
        name: 'NO_SINGLE_POINT_OF_CONTROL.md',
        path: '/FLAMEWORK/14_GOVERNANCE/NO_SINGLE_POINT_OF_CONTROL.md',
        title: 'Anti-Capture Architecture & Decentralized Stewardship',
        summary: 'Why no single person can hold veto power or exclusive intellectual property ownership.',
        tags: ['Governance', 'AntiCapture', 'Structure'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/14_GOVERNANCE/NO_SINGLE_POINT_OF_CONTROL.md
## Anti-Capture Mandate

1. All keys, domains, bank signatures, and repository access must be held by at least 3 unrelated stewards.
2. Stewardship roles expire automatically after 12 months unless re-affirmed by circle consensus.
3. If an individual attempts to seize private control of a circle or brand, all members are encouraged to fork the repository immediately.`,
      },
    ],
  },
  {
    id: '15_LEGAL',
    folderNumber: '15',
    folderName: '15_LEGAL',
    displayTitle: '15 // Legal: Commons & Open Licensing',
    iconName: 'BookOpen',
    description: 'Unlicense / CC0 dedications, privacy shields, and shared facility mutual agreements.',
    files: [
      {
        id: '15_OPEN_LICENSE',
        name: 'OPEN_LICENSE.md',
        path: '/FLAMEWORK/15_LEGAL/OPEN_LICENSE/OPEN_LICENSE.md',
        title: 'The Perpetual Commons: Creative Commons Zero (CC0)',
        summary: 'Legal dedication of all Flamework materials to the universal public domain.',
        tags: ['Legal', 'License', 'CC0'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/15_LEGAL/OPEN_LICENSE/OPEN_LICENSE.md
## Dedicated to the Public Domain (CC0 1.0 Universal)

To the extent possible under law, the creators of Flamework waive all copyright and related or neighboring rights worldwide.
You may copy, modify, distribute, translate, and build upon this work, even for commercial survival purposes, without asking permission.`,
      },
    ],
  },
  {
    id: '16_MEASUREMENT',
    folderNumber: '16',
    folderName: '16_MEASUREMENT',
    displayTitle: '16 // Measurement: Truth & Outcome Audits',
    iconName: 'ShieldCheck',
    description: 'Human outcomes, community resilience scorecards, and killing what does not work.',
    files: [
      {
        id: '16_KILL_WHAT_DOESNT_WORK',
        name: 'KILL_WHAT_DOESNT_WORK.md',
        path: '/FLAMEWORK/16_MEASUREMENT/KILL_WHAT_DOESNT_WORK.md',
        title: 'Kill What Doesn’t Work: The Ruthless Simplification Rule',
        summary: 'Pruning unnecessary bureaucracy, dead rituals, and dysfunctional software tools.',
        tags: ['Measurement', 'Pruning', 'Efficiency'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/16_MEASUREMENT/KILL_WHAT_DOESNT_WORK.md
## The Pruning Rule

Every quarter, every circle must ask:
1. *What meeting or rule wasted our energy without yielding food, warmth, safety, or joy?*
2. **Abolish it immediately.** Complexity is the enemy of survival.`,
      },
    ],
  },
  {
    id: '17_ARCHIVE',
    folderNumber: '17',
    folderName: '17_ARCHIVE',
    displayTitle: '17 // Archive: Historical Records & Lineage',
    iconName: 'Folder',
    description: 'Past versions, raw field transmissions, ancestral research, and lineage logs.',
    files: [
      {
        id: '17_RAW_TRANSMISSIONS',
        name: 'RAW_TRANSMISSIONS.md',
        path: '/FLAMEWORK/17_ARCHIVE/RAW_TRANSMISSIONS/RAW_TRANSMISSIONS.md',
        title: 'Raw Field Logs: The Genesis Transmissions',
        summary: 'Original logs and notes captured during the initial construction of Lucifera_OS and the Flamework.',
        tags: ['Archive', 'History', 'Origins'],
        offlinePriority: 'CORE',
        content: `# /FLAMEWORK/17_ARCHIVE/RAW_TRANSMISSIONS/RAW_TRANSMISSIONS.md
## Historical Log: August 2026

The initial seedpod was conceived to answer:
*"What if the screen goes black? What if the server never comes back? What remains in the palm of our hand?"*
Answer: The sacred geometry of will, the 93Hz resonance, and the neighbor's warm fire.`,
      },
    ],
  },
  {
    id: '18_REPLICATION',
    folderNumber: '18',
    folderName: '18_REPLICATION',
    displayTitle: '18 // Replication: "If Everything Goes Dark"',
    iconName: 'Download',
    description: 'Copy this whole thing, offline USB distribution, printable master binders, and emergency survival archives.',
    files: [
      {
        id: '18_COPY_THIS_WHOLE_THING',
        name: 'COPY_THIS_WHOLE_THING.md',
        path: '/FLAMEWORK/18_REPLICATION/COPY_THIS_WHOLE_THING.md',
        title: 'Copy This Whole Thing: The Seedpod Replication Protocol',
        summary: 'License, cloning commands, and physical USB drive distribution strategy.',
        tags: ['Replication', 'Cloning', 'USB'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/18_REPLICATION/COPY_THIS_WHOLE_THING.md
## The Seedpod Protocol

This entire repository is dedicated to the public domain under the Unlicense / Creative Commons Zero (CC0).

### How to Distribute:
1. **USB Flash Drives**: Copy the \`/FLAMEWORK\` directory onto inexpensive 16GB/32GB USB drives. Distribute to friends, libraries, and seed banks.
2. **Physical Binders**: Print \`00_START_HERE\`, \`01_FOUNDATION\`, and \`03_FIELD_GUIDES\` into a 3-ring binder protected in waterproof plastic.
3. **Static HTML Bundle**: The browser applet can be saved as a self-contained offline single-file HTML app capable of running without internet.`,
      },
      {
        id: '18_IF_WE_DISAPPEAR',
        name: 'IF_WE_DISAPPEAR.md',
        path: '/FLAMEWORK/18_REPLICATION/IF_WE_DISAPPEAR.md',
        title: 'IF WE DISAPPEAR: The Final Transmission',
        summary: 'What to do if the creators, website, or digital servers vanish entirely.',
        tags: ['Contingency', 'Blackout', 'Transmission'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/18_REPLICATION/IF_WE_DISAPPEAR.md
## If We Disappear

If this website goes offline, if the domain expires, if the creators are silenced or absent:

### KNOW THIS:
- **The Flamework was never a website.**
- **The Flamework is inside your hands, your heart, and your local soil.**
- You are not a follower; **you are the founder of your own sovereign node.**
- Take these texts, adapt them to your climate, your language, and your community.
- Keep the flame lit. 93 / 93 / 93.`,
      },
    ],
  },
  {
    id: '19_RECOVERY',
    folderNumber: '19',
    folderName: '19_RECOVERY',
    displayTitle: '19 // Recovery: When the Lights Come Back On',
    iconName: 'Sun',
    description: 'Dissolution of temporary emergency authority, ledger reconciliation, returning borrowed tools, and preventing emergency circles from becoming new hierarchies.',
    files: [
      {
        id: '19_HOW_TEMPORARY_AUTHORITY_DISSOLVES',
        name: 'HOW_TEMPORARY_AUTHORITY_DISSOLVES.md',
        path: '/FLAMEWORK/19_RECOVERY/HOW_TEMPORARY_AUTHORITY_DISSOLVES.md',
        title: 'How Temporary Emergency Authority Dissolves',
        summary: 'Protocols preventing crisis managers from solidifying into permanent authoritarian rulers.',
        tags: ['Recovery', 'Authority', 'Dissolution', 'Freedom'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/19_RECOVERY/HOW_TEMPORARY_AUTHORITY_DISSOLVES.md
## The Dissolution of Crisis Authority

> "The mature question isn't merely: What do we do when the lights go out? It is: What do we do when the lights come back on?"

In severe crises, communities frequently appoint tactical coordinators (dispatchers, food distributors, triage managers). **The greatest historic trap is that emergency coordinators become peacetime dictators.**

### The 4 Dissolution Directives:
1. **Automatic Sunset**: All emergency powers, rationing quotas, and unilateral coordination mandates expire automatically 72 hours after municipal power, water, and civil services normalize.
2. **Voluntary Step-Down**: Crisis leaders must immediately step back into the unbroken circle as equal peers.
3. **No Retaliation or Scorekeeping**: Decisions made in good faith during acute survival triage cannot be weaponized for peacetime political witch hunts.
4. **Celebration of Return**: Host a communal feast where emergency logbooks are sealed and archived, returning daily life to sovereign self-direction.`,
      },
      {
        id: '19_RECONCILIATION_OF_RECORDS',
        name: 'RECONCILIATION_OF_RECORDS.md',
        path: '/FLAMEWORK/19_RECOVERY/RECONCILIATION_OF_RECORDS.md',
        title: 'Reconciliation of Records & Restoring Borrowed Resources',
        summary: 'Closing offline emergency mutual aid debt ledgers, returning generators and tools, and balancing the commons.',
        tags: ['Recovery', 'Accounting', 'MutualAid'],
        offlinePriority: 'HIGH',
        content: `# /FLAMEWORK/19_RECOVERY/RECONCILIATION_OF_RECORDS.md
## Returning the Borrowed Hearth

When normal supply chains resume:
1. **Tool & Equipment Restitution**: All borrowed chainsaws, solar battery packs, water filters, and medical kits are cleaned, repaired, and returned with a token of gratitude.
2. **Debt Forgiveness over Extraction**: Mutual aid food and medical loans extended during the crisis are celebrated as mutual survival gifts, not commercial debt obligations.
3. **Restocking the Communal Pantry**: The circle contributes 10% of their peacetime surplus to replenish consumed grain bins and seed vaults for the next cycle.`,
      },
      {
        id: '19_WHEN_THE_LIGHTS_COME_BACK_ON',
        name: 'WHEN_THE_LIGHTS_COME_BACK_ON.md',
        path: '/FLAMEWORK/19_RECOVERY/WHEN_THE_LIGHTS_COME_BACK_ON.md',
        title: 'When the Lights Come Back On: Transmuting Trauma into Culture',
        summary: 'Transitioning from survival mode into enduring local wisdom without falling back into spiritual amnesia.',
        tags: ['Recovery', 'Integration', 'Wisdom'],
        offlinePriority: 'CRITICAL',
        content: `# /FLAMEWORK/19_RECOVERY/WHEN_THE_LIGHTS_COME_BACK_ON.md
## The Dawn After the Blackout

When the power hums again and digital screens flicker back to life:

### DO NOT FORGET:
- Do not let the returned dopamine algorithms erase the quiet clarity discovered around the candle flame.
- Keep the physical friendships made in the cold alive in the warmth of spring.
- Maintain your offline USB archives, your seed jars, and your mesh radio nodes.
- **You survived because you became sovereign in community. Live as sovereign creators forever.**`,
      },
    ],
  },
];
