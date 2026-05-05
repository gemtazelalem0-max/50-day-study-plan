const topics = [
  {
    "day": 1,
    "topics": [
      "Geography 1.1: Meaning of Geography & Scope and Branches",
      "History 1.1: Definition and Uses of History",
      "Economics 1.1: The Concept of Utility & Cardinal Utility Theory"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 2,
    "topics": [
      "History 1.2: Methods of Historical Study & Origin of Human Beings",
      "Economics 1.3: Consumer Maximization Problem",
      "Geography 1.2.1: Meaning, Basic Components and Uses of Maps"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 3,
    "topics": [
      "Economics 1.4.1–1.4.2: Indifference Curve, Set, Map & Properties",
      "Geography 1.2.2: Scale, Conversion, Distance & Area Measurement",
      "History 1.4: Emergence of State"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 4,
    "topics": [
      "Geography 1.2.3–1.2.4: Relief Features on Maps & Basic GIS Concepts",
      "History 2.1–2.2: Ancient Civilizations of Africa and Asia",
      "Economics 1.4.3–1.4.4: MRS & Marginal Utility and MRS"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 5,
    "topics": [
      "History 2.3–2.4: Civilizations in Europe and Latin America",
      "Economics 1.4.5 & Budget Line: Special Indifference Curves & Budget Line Slope",
      "Geography 2.1.1–2.1.2: Geological Time Scale & Continental Drift Theory"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 6,
    "topics": [
      "Economics 1.4.2–1.4.4: Factors Affecting Budget Line & Income/Price Effects",
      "Geography 2.1.3: Major Geological Processes, Forces and Landforms",
      "History 2.5: The Rise and Spread of Christianity"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 7,
    "topics": [
      "Geography 2.2.1–2.2.2: Location, Size, Shape & Geological History of Ethiopia",
      "History 3.1: Northern States — Punt, Da'amet, Aksum and Zagwe",
      "Economics 1.5–1.5.2: Consumer Optimum, Income/Price Effects & Demand Curve"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 8,
    "topics": [
      "History 3.2–3.3: South/Southwest States & Muslim Sultanates",
      "Economics 2.1–2.2: Theory of Demand & Theory of Supply",
      "Geography 2.2.3–2.2.4: World Major Landforms & Landforms of Africa"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 9,
    "topics": [
      "Economics 2.3–2.4: Market Equilibrium & Elasticity of Demand and Supply",
      "Geography 2.2.5: Landforms of Ethiopia",
      "History 3.4–3.5: Restored Solomonic Dynasty & Inter-State Conflict Causes"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 10,
    "topics": [
      "Geography 2.3.1–2.3.2: Meaning of Weather/Climate & Elements and Controls",
      "History 3.6–3.7: International Dimensions of Conflict & Population Movements",
      "Economics 2.5–2.6: Theory of Production & Theory of Cost"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 11,
    "topics": [
      "History 3.8: Gada System of the Oromo",
      "Economics 3.1–3.2.2: Market Structures Review & Perfect Competition Short-Run",
      "Geography 2.3.3–2.3.4: Measurements of Weather/Climate & Classifications"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 12,
    "topics": [
      "Economics 3.2.3–3.2.4: Short-Run Supply Curve & Long-Run Equilibrium",
      "Geography 2.3.5: Overview of World Climate Regions and Types",
      "History 4.1: Middle Age in Europe/Asia & The Renaissance"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 13,
    "topics": [
      "Geography 2.3.6: Climate of Ethiopia — Controls, Agro-climatic Zones, Variations",
      "History 4.2–4.3: The Reformation & Scientific Revolution and Enlightenment",
      "Economics 3.3: Pure Monopoly Market & Price Discrimination"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 14,
    "topics": [
      "History 4.4–4.5: Age of Exploration & Industrial Revolution",
      "Economics 3.4: Monopolistic Competition Market",
      "Geography 2.4.1–2.4.2: Basic Concepts of Climate Change & Global Trends"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 15,
    "topics": [
      "Economics 3.5: Oligopoly Market — Collusive and Non-collusive",
      "Geography 2.4.3–2.4.4: Causes/Consequences & Adaptation/Mitigation of Climate Change",
      "History 4.6–4.7: English Bourgeois Revolution & French Bourgeois Revolution"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 16,
    "topics": [
      "Geography 2.5.1–2.5.2: Meaning, Types & Overview of World Natural Resources",
      "History 4.8–4.9: French Revolution, Napoleonic Era & Wars in America",
      "Economics 4.1–4.3: Macroeconomic Variables, Economic Growth & Its Sources"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 17,
    "topics": [
      "History 4.10–4.11: Nationalism and Its Consequences & Unification of Italy",
      "Economics 4.4–4.6: Weaknesses of GDP, Business Cycle & National Income Importance",
      "Geography 2.5.3: Drainage Systems and Water Resources of Ethiopia"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 18,
    "topics": [
      "Economics 4.7: GDP and GNP Concepts",
      "Geography 2.5.4–2.5.5: Biotic Resources & Resources under Pressure",
      "History 4.12–4.13: Unification of Germany & The Eastern Question"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 19,
    "topics": [
      "Geography 2.5.6: Conflict over Resources & Resolution Practices",
      "History 5.1.1–5.1.2: Ancient/Medieval African States & North Africa",
      "Economics 4.8: Expenditure, Income & Value-added Approaches to National Income"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 20,
    "topics": [
      "History 5.1.3–5.1.4: Spread of Islam & States in West Africa",
      "Economics 4.9–4.10: Problems with GDP & Nominal/Real GDP and Deflator",
      "Geography 3.1.1–3.1.2: Concept of Human Population & World Population Growth"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 21,
    "topics": [
      "Economics 4.11–4.12: Other National Income Measures & GDP and Income Distribution",
      "Geography 3.1.3–3.1.4: Ethiopia & Africa Population Growth Trends",
      "History 5.1.5–5.1.7: Central/Eastern & Southern Africa & Regional Exchanges"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 22,
    "topics": [
      "Geography 3.1.5–3.1.6: Accelerated Growth Factors & Ethiopia Population Composition",
      "History 5.2.1–5.2.2: Medieval African States & Contacts with Outside World",
      "Economics 4.13–4.14: Economic Growth vs Development & Measures of Productivity"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 23,
    "topics": [
      "History 5.2.3–5.2.4: Slavery and Slave Trade & Legitimate Trade",
      "Economics 4.15–4.16: Human Development Index & Capability Approach",
      "Geography 3.1.7–3.1.8: Settlement Patterns & Population Growth on Sustainable Dev"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 24,
    "topics": [
      "Economics 4.17–4.19: Sustainable Development, MDGs & SDGs",
      "Geography 3.2–3.3: Theories on Population Growth & Population Policies",
      "History 5.2.5–5.2.6: White Settlement in South Africa & European Explorers/Missionaries"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 25,
    "topics": [
      "Geography 4.1–4.2: Environmental Problems & Unplanned Urbanization",
      "History 5.3.1–5.3.2: Background to Colonialism & Scramble for Africa",
      "Economics 5.1: Consumption — APC, MPC & Determinants"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 26,
    "topics": [
      "History 5.3.3–5.3.5: Colonial Policies, African Resistance & Impacts of Colonial Rule",
      "Economics 5.2: Saving — APS, MPS & Determinants",
      "Geography 4.3–4.4: Migration Impacts on Africa & Coastal Pollution"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 27,
    "topics": [
      "Economics 5.3–5.4: Saving/Consumption Relationship & Investment Types, Determinants & Role",
      "Geography 4.5: Recurrent Droughts and Famines",
      "History 5.4.1–5.4.3: Rise of Independent States, Economic Independence & Contemporary Africa"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 28,
    "topics": [
      "Geography 5.1.1–5.1.2: Classification of Economic Activities & Ethiopian Agriculture",
      "History 6.1–6.2: Jesuits in Ethiopia & Socio-economic Developments of Gondar",
      "Economics 6.1–6.3: Financial Intermediaries, Markets & Institutions"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 29,
    "topics": [
      "History 6.3–6.4: Yejju Dynasty & Era of the Lords",
      "Economics 6.4–6.5: Historical Development of Banks in Ethiopia & Micro-finance",
      "Geography 5.1.3: Trade, Transport and Tourism in Ethiopian Economy"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 30,
    "topics": [
      "Economics 6.6–6.7: Electronic Banking & Indigenous Financial Institutions",
      "Geography 5.2.1–5.2.2: Factors Hindering African Economy & Unemployment Solutions",
      "History 6.5: Polities of Shoa, Omo, Gibe, Harrar and Assosa"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 31,
    "topics": [
      "Geography 5.3.1–5.3.2: Geographic Location Effects on Development & Landlocked Countries",
      "History 7.1–7.2: Territorial Unification & Modernization Processes",
      "Economics 6.8–6.9: Domestic Trade & Basis of International Trade"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 32,
    "topics": [
      "History 7.3–7.4: Defending Sovereignty & Battles of Gundet, Gura, Mettema, Adwa",
      "Economics 6.10–6.11: Classical Trade Theories & Balance of Payment Components",
      "Geography 5.3.3: Interregional Trade in Africa"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 33,
    "topics": [
      "Economics 6.12–6.14: Trade Policies, Exchange Rate Determinations & Regional Integration",
      "Geography 5.4.1–5.4.2: Concept of Sustainable Development & Sustainability Challenges",
      "History 7.5: Italian Invasion 1935"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 34,
    "topics": [
      "Geography 5.4.3–5.4.5: Faces of Poverty, Globalization & Regional Growth Imbalance",
      "History 8.1–8.2: World War I & Russian Revolution 1917",
      "Economics 7.1–7.2: Agricultural & Industrial Sectors in Ethiopian Economy"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 35,
    "topics": [
      "History 8.3–8.4: Interwar Period & World War II",
      "Economics 7.3–7.4: Service Sector & Agriculture vs Industrial Development",
      "Geography — Review: Maps, GIS & Geological Processes"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 36,
    "topics": [
      "Economics 7.5–7.6: Agricultural Policies, Strategies & Specific Sector Policies",
      "Geography — Review: Ethiopia Landforms & African Landforms",
      "History 8.5–8.6: WWII Aftermath & United Nations Organization"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 37,
    "topics": [
      "Geography — Review: Weather, Climate & Climate Change",
      "History 8.7–8.8: Post-War Recovery & Cold War Realities",
      "Economics 7.7–7.8: Agricultural Problems & Industrial Policies (Imperial/Derg/Post-1991)"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 38,
    "topics": [
      "History 8.9–8.10: Situations in Asia & The Middle East",
      "Economics 7.9: Service Sector Policies — Education, Health, Transport, Tourism",
      "Geography — Review: Natural Resources & Resource Conflicts"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 39,
    "topics": [
      "Economics 7.10–7.11: Economy & Environment & Global Warming and Climate Change",
      "Geography — Review: Population Dynamics & Contemporary Issues",
      "History 8.11: Dissolution of Communist Bloc"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 40,
    "topics": [
      "Geography — Review: Economic Activities & Sustainable Development",
      "History 9.1–9.2: Imperial Restoration & Socio-economic Conditions",
      "Economics 7.12–7.13: Green Economy & Environment/Climate Change in Ethiopia"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 41,
    "topics": [
      "History 9.3–9.4: Autocracy Consolidation & 1974 Revolution",
      "Economics 8.1–8.2: Macroeconomics Definition, Focus Areas & Key Challenges",
      "Geography — Review: All Chapter 1 Geospatial Topics"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 42,
    "topics": [
      "Economics 8.3–8.4: Schools of Thought in Macroeconomics & Policy Types",
      "Geography — Review: All Chapter 2 Physical Environment Topics",
      "History 9.5–9.6: Military Regime Reforms & Downfall of the Derg"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 43,
    "topics": [
      "Geography — Review: All Chapter 3 Population & Chapter 4 Contemporary Issues",
      "History 9.7–9.8: Transitional Government & Ethiopia after 1995 Constitution",
      "Economics 8.5–8.6: Fiscal Policy & Monetary Policy"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 44,
    "topics": [
      "History 9.9–9.10: Socio-Economic Issues & Ethiopia's Peacekeeping Role",
      "Economics 8.7–8.11: Income Policy, Foreign Exchange, National Dev Plans & Fiscal Decentralization",
      "Geography — Review: All Chapter 5 Economic Systems Topics"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 45,
    "topics": [
      "Economics 9.1–9.3: Aggregate Demand, Aggregate Supply & AD/AS Equilibrium",
      "Geography — Final Review: Maps, Landforms, Ethiopia Physical Geography",
      "History 10.1–10.2: Indigenous Knowledge — Definition & Development Relationship"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 46,
    "topics": [
      "Geography — Final Review: Climate, Climate Change & Natural Resources",
      "History — Comprehensive Review Section 1: Ancient Age (Ch 1–3)",
      "Economics 10.1–10.5: Market Failure, Public Goods, Externalities & Consumer Protection"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 47,
    "topics": [
      "History — Comprehensive Review Section 2: Middle Age (Ch 4–6)",
      "Economics 11.1–11.5: Tax Theory — Definitions, Principles, Classification & Ethiopia Tax System",
      "Geography — Final Review: Population & Contemporary Geographic Issues"
    ],
    "subjects": ["History", "Economics", "Geography"]
  },
  {
    "day": 48,
    "topics": [
      "Economics 12.1–12.6: Poverty & Inequality — Concepts, Measurement, Global & Ethiopia",
      "Geography — Final Review: Economic Systems & Sustainable Development",
      "History — Comprehensive Review Section 3: Modern Age (Ch 7–8)"
    ],
    "subjects": ["Economics", "Geography", "History"]
  },
  {
    "day": 49,
    "topics": [
      "Geography — Final Comprehensive Review: All Units",
      "History — Comprehensive Review: Ethiopia Since 1945 (Ch 9–10)",
      "Economics 13.1–13.4: Business Startups, Innovation, Business Types & Feasibility"
    ],
    "subjects": ["Geography", "History", "Economics"]
  },
  {
    "day": 50,
    "topics": [
      "History — Full Exam Simulation Review: Key Dates, Events & Concepts",
      "Economics — Full Exam Simulation Review: Key Theories & Formulas",
      "Geography — Full Exam Simulation Review: Key Maps, Terms & Concepts"
    ],
    "subjects": ["History", "Economics", "Geography"]
  }
];