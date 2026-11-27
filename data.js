(function () {
  "use strict";

  function drivePreviewUrl(fileId) {
    return "https://drive.google.com/file/d/" + fileId + "/preview";
  }

  function driveViewUrl(fileId) {
    return "https://drive.google.com/file/d/" + fileId + "/view";
  }

  function driveThumbnailUrl(fileId) {
    return "https://drive.google.com/thumbnail?id=" + fileId + "&sz=w1600";
  }

  function pdfChapter(topicNumber, title, strand, fileName, driveId, summary, keywords) {
    return {
      topicNumber: topicNumber,
      title: title,
      strand: strand,
      type: "pdf",
      fileName: fileName,
      summary: summary,
      keywords: keywords,
      resources: [
        {
          label: "View Notes (PDF)",
          fileName: fileName,
          previewUrl: drivePreviewUrl(driveId),
          openUrl: driveViewUrl(driveId)
        }
      ],
      previewUrl: drivePreviewUrl(driveId),
      openUrl: driveViewUrl(driveId)
    };
  }

  function imagePage(pageNumber, fileName, label, driveId) {
    return {
      page: pageNumber,
      fileName: fileName,
      label: label,
      previewUrl: driveThumbnailUrl(driveId),
      openUrl: driveViewUrl(driveId)
    };
  }

  function pastPaper(options) {
    return {
      code: options.code,
      fileName: options.fileName,
      title: options.title,
      session: options.session,
      variant: options.variant || "",
      category: options.category,
      isPrelim: Boolean(options.isPrelim),
      note: options.note || "",
      previewUrl: drivePreviewUrl(options.driveId),
      openUrl: driveViewUrl(options.driveId)
    };
  }

  window.CHEM_DATA = {
    meta: {
      courseTitle: "Cambridge AS Level Chemistry",
      syllabusCode: "9701",
      studentName: "Owen",
      subtitle: "Notes & Past Paper Compilation",
      spotifyEmbedUrl: "https://open.spotify.com/embed/playlist/7CzHuNfmLIGgZUASaZ9aLc?utm_source=generator&theme=0&si=3da6f28f246144ea"
    },

    chapters: [
      {
        topicNumber: "01",
        title: "Atomic Structure",
        strand: "Physical Chemistry",
        type: "pdf",
        fileName: "01_Atomic_Structure_Part1.pdf, 01_Atomic_Structure_Part2.pdf",
        summary: "Sub-atomic particles, isotopes, electronic configurations (s, p, d orbitals), and trends in first and successive ionisation energies.",
        keywords: ["protons", "neutrons", "electrons", "orbitals", "ionisation energy", "shells"],
        resources: [
          {
            label: "View Notes — Part 1 (PDF)",
            fileName: "01_Atomic_Structure_Part1.pdf",
            previewUrl: drivePreviewUrl("17ygGJDXc22G1LejCYrS1Ulx5OdZ_T9Qx"),
            openUrl: driveViewUrl("17ygGJDXc22G1LejCYrS1Ulx5OdZ_T9Qx")
          },
          {
            label: "View Notes — Part 2 (PDF)",
            fileName: "01_Atomic_Structure_Part2.pdf",
            previewUrl: drivePreviewUrl("1ijIUqGRQehcJ8JSM-kSL6-50yMU4TRcI"),
            openUrl: driveViewUrl("1ijIUqGRQehcJ8JSM-kSL6-50yMU4TRcI")
          }
        ]
      },
      {
        topicNumber: "02",
        title: "Atoms, Molecules and Stoichiometry",
        strand: "Physical Chemistry",
        type: "image-series",
        summary: "Handwritten notes covering relative atomic and molecular masses, the mole concept, empirical and molecular formulae, reacting masses, and titration calculations.",
        keywords: ["mole", "empirical formula", "titration", "Avogadro", "percentage yield", "concentration"],
        pages: [
          imagePage(1, "02_Atoms_Molecules_and_Stoichiometry_p01.png", "Page 1 — Masses, Moles & Formulae", "1mu4fV-25qA0LKLBzgLiq4BzYkK4ZoNMg"),
          imagePage(2, "02_Atoms_Molecules_and_Stoichiometry_p02.png", "Page 2 — Reacting Masses & Gas Volumes", "1YdDcSpiY5LzQ1CL1G5mzzGLrnXrcr3Vz"),
          imagePage(3, "02_Atoms_Molecules_and_Stoichiometry_p03.png", "Page 3 — Solutions & Titration Stoichiometry", "1N4PqfHumEN0R1kw2D_aeefSKys8p79Mc")
        ]
      },
      {
        topicNumber: "03",
        title: "Chemical Bonding",
        strand: "Physical Chemistry",
        type: "image-series",
        summary: "Handwritten notes covering ionic, covalent, and metallic bonding, dot-and-cross diagrams, VSEPR molecular shapes, electronegativity, and intermolecular forces.",
        keywords: ["ionic", "covalent", "dative", "VSEPR", "hybridisation", "hydrogen bonding", "intermolecular"],
        pages: [
          imagePage(1, "03_Chemical_Bonding_p01.png", "Page 1 — Chemical Bonding Notes", "1E-b6BHXrD7BIzU-gX_izhXYldvWO7NBz"),
          imagePage(2, "03_Chemical_Bonding_p02.png", "Page 2 — Chemical Bonding Notes", "1fI0luI-gQt3pCQeRCvgzG0D39SUlmpz8"),
          imagePage(3, "03_Chemical_Bonding_p03.png", "Page 3 — Chemical Bonding Notes", "1ZqK2te6sfzwCSvCSgVBchwmCYYkZJyaC"),
          imagePage(4, "03_Chemical_Bonding_p04.png", "Page 4 — Chemical Bonding Notes", "1QSiyRCuxVHuoCVFyLSok7XmETUUtKiwy"),
          imagePage(5, "03_Chemical_Bonding_p05.png", "Page 5 — Chemical Bonding Notes", "10ELmQn7hmeidEbp4wZKLk6DLCh_48Aa6"),
          imagePage(6, "03_Chemical_Bonding_p06.png", "Page 6 — Chemical Bonding Notes", "1QNIimc6XoqGf57_TRvelAzBDxRo-vh-1"),
          imagePage(7, "03_Chemical_Bonding_p07.png", "Page 7 — Chemical Bonding Notes", "1z9yG-Xx587-9oG5fRs8YFE-Rwkh1RIOV"),
          imagePage(8, "03_Chemical_Bonding_p08.png", "Page 8 — Chemical Bonding Notes", "1vupx3NxBlkrWenl_YosttT6VA3Ys-kmD"),
          imagePage(9, "03_Chemical_Bonding_p09.png", "Page 9 — Chemical Bonding Notes", "1L0LBZN-wGHV0OL5rmwTT4bbVAI2TLMYj"),
          imagePage(10, "03_Chemical_Bonding_p10.png", "Page 10 — Chemical Bonding Notes", "1s20zo7PQqQz3__SbNClCWFdm5riZBTzV"),
          imagePage(11, "03_Chemical_Bonding_p11.png", "Page 11 — Chemical Bonding Notes", "1abYxzZe-CNVe50VkdQFEKrVUCT79cGfK"),
          imagePage(12, "03_Chemical_Bonding_p12.png", "Page 12 — Chemical Bonding Notes", "1PeY3m9eBMqZdQT3Te5zLNSyH_mJsiHa_"),
          imagePage(13, "03_Chemical_Bonding_p13.png", "Page 13 — Chemical Bonding Notes", "1CbaXGDXO1kHMuhwHlGlJQq4tuehQJmju")
        ]
      },
      pdfChapter(
        "04",
        "States of Matter",
        "Physical Chemistry",
        "04_States_of_Matter.pdf",
        "1eO8v4WYuz5724nu1tkuT3P6W_yvLOyv3",
        "Ideal gas equation (pV = nRT), assumptions of the kinetic theory of gases, liquid state behaviour, and giant ionic, metallic, molecular, and covalent lattices.",
        ["ideal gas", "pV=nRT", "lattices", "diamond", "graphite", "buckminsterfullerene"]
      ),
      pdfChapter(
        "05",
        "Chemical Energetics",
        "Physical Chemistry",
        "05_Chemical_Energetics.pdf",
        "1ApwREtxCJpPsvsGOMH1KPFrzO2BGHvAu",
        "Exothermic and endothermic enthalpy changes, calorimetry, standard enthalpy of formation and combustion, Hess's Law cycles, and bond energy calculations.",
        ["enthalpy", "Hess's law", "calorimetry", "bond energy", "exothermic", "endothermic"]
      ),
      pdfChapter(
        "06",
        "Electrochemistry",
        "Physical Chemistry",
        "06_Electrochemistry.pdf",
        "14Htht6EMw1ihmG1LSP-WdgxPnH49HNoL",
        "Oxidation numbers, identifying oxidation and reduction in redox reactions, disproportionation, and balancing ionic equations using half-equations.",
        ["redox", "oxidation number", "half-equations", "disproportionation", "oxidising agent"]
      ),
      pdfChapter(
        "07",
        "Equilibria",
        "Physical Chemistry",
        "07_Equilibria.pdf",
        "1NyYBGYBkX_p8EpvU9UuorNPXJX-pw-hb",
        "Dynamic equilibrium, Le Chatelier's principle, Kc and Kp expressions and calculations, Haber and Contact processes, and Brønsted-Lowry acids and bases.",
        ["Le Chatelier", "Kc", "Kp", "Haber process", "Contact process", "Bronsted-Lowry", "pH"]
      ),
      pdfChapter(
        "08",
        "Reaction Kinetics",
        "Physical Chemistry",
        "08_Reaction_Kinetics.pdf",
        "1KJDx2PjMdPxJeFg6MlXbt4iWvU396DCa",
        "Collision theory, activation energy, Boltzmann distribution curves, effects of concentration, pressure, and temperature, and homogeneous vs. heterogeneous catalysts.",
        ["collision theory", "Boltzmann distribution", "catalyst", "activation energy", "rate"]
      ),
      pdfChapter(
        "09",
        "The Periodic Table: Chemical Periodicity",
        "Inorganic Chemistry",
        "09_The_Periodic_Table_Chemical_Periodicity.pdf",
        "10D1n02AeTHT05YlrtIfNvx36GoWo270B",
        "Trends across Period 3 (Na to Ar) in atomic radius, ionic radius, melting point, electrical conductivity, and reactions of elements, oxides, and chlorides with water.",
        ["Period 3", "oxides", "chlorides", "melting point", "conductivity", "acid-base"]
      ),
      pdfChapter(
        "10",
        "Group 2",
        "Inorganic Chemistry",
        "10_Group_2.pdf",
        "1E2pr35_7X8SO3inepfsVPgKIQk3GVI9k",
        "Reactions of Group 2 metals with oxygen, water, and dilute acids; thermal decomposition of carbonates and nitrates; and solubility trends of hydroxides and sulfates.",
        ["alkaline earth", "thermal decomposition", "hydroxides", "sulfates", "carbonates", "nitrates"]
      ),
      pdfChapter(
        "11",
        "Group 17",
        "Inorganic Chemistry",
        "11_Group_17.pdf",
        "11iTPp2XBPBtO0kGOzV8H261nkwm4EWOV",
        "Physical trends of halogens, oxidising power, halide reactions with concentrated sulfuric acid and silver nitrate, and disproportionation of chlorine with NaOH.",
        ["halogens", "halides", "silver nitrate", "ammonia", "sulfuric acid", "chlorine"]
      ),
      pdfChapter(
        "12",
        "Nitrogen and Sulfur",
        "Inorganic Chemistry",
        "12_Nitrogen_and_Sulfur.pdf",
        "1Hjm0J3NOSlbWRm2mjGyfBhq3_-OtWKU9",
        "Lack of reactivity of nitrogen gas, basicity of ammonia and ammonium salts, atmospheric oxides of nitrogen, catalytic converters, and formation of acid rain.",
        ["ammonia", "ammonium", "NOx", "SO2", "acid rain", "photochemical smog"]
      ),
      pdfChapter(
        "13",
        "An Introduction to AS Level Organic Chemistry",
        "Organic Chemistry",
        "13_An_Introduction_to_AS_Level_Organic_Chemistry.pdf",
        "1SKV-L6k5aEOv0QvWmAV-U3bdX5ieZpAR",
        "Homologous series, IUPAC nomenclature, structural and stereoisomerism (cis-trans and optical), reaction mechanisms, homolytic/heterolytic fission, and curly arrows.",
        ["IUPAC", "isomerism", "stereoisomers", "optical", "nucleophile", "electrophile", "free radical"]
      ),
      pdfChapter(
        "14",
        "Hydrocarbons",
        "Organic Chemistry",
        "14_Hydrocarbons.pdf",
        "1WPtrGFrHoHzuDzTJRKufPb3v1iNgue0u",
        "Free-radical substitution of alkanes, cracking, electrophilic addition in alkenes (Markovnikov's rule and carbocation stability), and oxidative cleavage with KMnO4.",
        ["alkanes", "alkenes", "free-radical substitution", "electrophilic addition", "Markovnikov", "KMnO4"]
      ),
      pdfChapter(
        "15",
        "Halogen Compounds",
        "Organic Chemistry",
        "15_Halogen_Compounds.pdf",
        "1FmCWcsYc8w4-dG98KzZO4OJ7V_jQBrO2",
        "Nucleophilic substitution (SN1 and SN2 mechanisms) of halogenoalkanes with OH-, CN-, and NH3, elimination reactions with ethanolic OH-, and relative C-X bond reactivity.",
        ["halogenoalkanes", "SN1", "SN2", "nucleophilic substitution", "elimination", "CFCs"]
      ),
      pdfChapter(
        "16",
        "Hydroxy Compounds",
        "Organic Chemistry",
        "16_Hydroxy_Compounds.pdf",
        "1Mfpl5TvcYsBpc4SsH5C4zFLiH80NUPW3",
        "Classification and oxidation of primary, secondary, and tertiary alcohols; dehydration to alkenes; esterification; halogenation; and the tri-iodomethane (iodoform) test.",
        ["alcohols", "oxidation", "dichromate", "esterification", "iodoform", "dehydration"]
      ),
      pdfChapter(
        "17",
        "Carbonyl Compounds",
        "Organic Chemistry",
        "17_Carbonyl_Compounds.pdf",
        "1iY2vdBeUc8pdyM8m0lT02JYN-7sLCMiv",
        "Preparation of aldehydes and ketones, reduction with NaBH4 and LiAlH4, nucleophilic addition with HCN, and identification using 2,4-DNPH, Tollens', and Fehling's reagents.",
        ["aldehydes", "ketones", "2,4-DNPH", "Tollens", "Fehling", "NaBH4", "cyanohydrin"]
      ),
      pdfChapter(
        "18",
        "Carboxylic Acids and Derivatives",
        "Organic Chemistry",
        "18_Carboxylic_Acids_and_Derivatives.pdf",
        "1aMN1wVyqlYHhWraj31qqe5A1N3O-73zp",
        "Synthesis of carboxylic acids via oxidation and nitrile hydrolysis, reactions with metals, alkalis, and carbonates, and preparation and hydrolysis of esters.",
        ["carboxylic acids", "esters", "hydrolysis", "nitrile", "reflux"]
      ),
      pdfChapter(
        "19",
        "Nitrogen Compounds",
        "Organic Chemistry",
        "19_Nitrogen_Compounds.pdf",
        "1HYXQdWsgeRTzFiCB0_2yBcZ4nTr5saeS",
        "Formation of primary amines by nucleophilic substitution of halogenoalkanes with ethanolic ammonia and reduction of nitriles, plus formation of hydroxynitriles.",
        ["amines", "nitriles", "hydroxynitriles", "ethanolic ammonia", "LiAlH4"]
      ),
      pdfChapter(
        "20",
        "Polymerisation",
        "Organic Chemistry",
        "20_Polymerisation.pdf",
        "1BiSGJ5L5EbdSv7uTiJTDkePXxch0-EPi",
        "Addition polymerisation of substituted alkenes, identifying repeat units and monomers, and environmental challenges of poly(alkene) disposal and non-biodegradability.",
        ["addition polymerisation", "monomer", "repeat unit", "polyethene", "PVC", "disposal"]
      ),
      pdfChapter(
        "21",
        "Organic Synthesis",
        "Organic Chemistry",
        "21_Organic_Synthesis.pdf",
        "1lffpbx04JgY0xDzI-ZhhfPBo5FKStOE_",
        "Multi-step synthetic routes linking AS functional groups, reagents and reaction conditions map, functional group interconversions, and designing target molecules.",
        ["synthesis", "reaction map", "functional groups", "multi-step", "reagents"]
      ),
      pdfChapter(
        "22",
        "Analytical Techniques",
        "Analysis",
        "22_Analytical_Techniques.pdf",
        "1L7y-oknxCXLFe0eTnUI_hizM4aPYX0eg",
        "Infrared (IR) spectroscopy absorption wavenumbers and fingerprint region, plus mass spectrometry molecular ion (M+), fragmentation patterns, M+1 (13C), and M+2 (Cl/Br) peaks.",
        ["IR spectroscopy", "infrared", "mass spectrometry", "M+1", "M+2", "fragmentation", "wavenumber"]
      )
    ],

    pastPapers: [
      pastPaper({
        code: "9701/12/M/J/26",
        fileName: "9701_MJ_26_QP_12.pdf",
        title: "Paper 1 — Multiple Choice",
        session: "May/June 2026",
        variant: "Variant 12",
        category: "Official Cambridge",
        isPrelim: false,
        driveId: "1S9torlUVYCqtKGq1q7HuOnJhDIREHE6T"
      }),
      pastPaper({
        code: "9701/22/O/N/24",
        fileName: "9701_ON_24_QP_22.pdf",
        title: "Paper 2 — AS Level Structured Questions",
        session: "Oct/Nov 2024",
        variant: "Variant 22",
        category: "Official Cambridge",
        isPrelim: false,
        driveId: "12rmvyvDcoWQXzBbMjNCbGpMzlivJSzKT"
      }),
      pastPaper({
        code: "9701/22/F/M/24",
        fileName: "9701_FM_24_QP_22.pdf",
        title: "Paper 2 — AS Level Structured Questions",
        session: "Feb/March 2024",
        variant: "Variant 22",
        category: "Official Cambridge",
        isPrelim: false,
        driveId: "1nfOn50tfURz-5uMbUhKo-oY2fiVQ2vFN"
      }),
      pastPaper({
        code: "9701/12/F/M/24",
        fileName: "9701_FM_24_QP_12.pdf",
        title: "Paper 1 — Multiple Choice",
        session: "Feb/March 2024",
        variant: "Variant 12",
        category: "Official Cambridge",
        isPrelim: false,
        driveId: "1lnBVZadHE0VR5Z0AGzmp1xqrcYKF1Bnf"
      }),
      pastPaper({
        code: "9701/12/F/M/23",
        fileName: "9701_FM_23_QP_12.pdf",
        title: "Paper 1 — Multiple Choice",
        session: "Feb/March 2023",
        variant: "Variant 12",
        category: "Official Cambridge",
        isPrelim: false,
        driveId: "1MlqHECMWGZcm1a5AbfGZoPcgIemskSxE"
      }),
      pastPaper({
        code: "9701/23/O/N/20",
        fileName: "9701_ON_20_QP_23.pdf",
        title: "Paper 2 — AS Level Structured Questions",
        session: "Oct/Nov 2020",
        variant: "Variant 23",
        category: "Official Cambridge",
        isPrelim: false,
        driveId: "1EWB25NZZ2xGLwD7JWDF1wd6L-98vjpUF"
      }),
      pastPaper({
        code: "AS Prelim (2023/24) — Paper 1",
        fileName: "Prelim_2324_Paper_1.pdf",
        title: "AS Prelim (2023/24) — Paper 1",
        session: "2023/24 Academic Year",
        category: "AS Prelim",
        isPrelim: true,
        note: "School-set AS mock / grade-forecast exam following exact Cambridge 9701 specifications.",
        driveId: "1YyUO-jR5Up-QE4OLM-4y9mE5ebpucF7U"
      }),
      pastPaper({
        code: "AS Prelim (2022/23) — Paper 2",
        fileName: "Prelim_2223_Paper_2.pdf",
        title: "AS Prelim (2022/23) — Paper 2",
        session: "2022/23 Academic Year",
        category: "AS Prelim",
        isPrelim: true,
        note: "School-set AS mock / grade-forecast exam following exact Cambridge 9701 specifications.",
        driveId: "1FkRBH843kxrIGyHYXMe2oOrpZHk7r0-U"
      })
    ],

    aiLogs: [
      {
        title: "Past Paper reviewing - Asking about mistakes",
        links: [
          { label: "1. Chat 1", url: "https://share.gemini.google/ffdfXa9xP0kI" },
          { label: "2. Chat 2", url: "https://share.gemini.google/nI953lsiW5PM" },
          { label: "3. Chat 3", url: "https://share.gemini.google/T4obxab50WHu" },
          { label: "4. Chat 4", url: "https://share.gemini.google/QMbv3Vg4rkKA" }
        ]
      },
      {
        title: "Reviewing Bond Angles & organic chem",
        links: [
          { label: "Open Gemini Chat", url: "https://share.gemini.google/GQYXXYBN6mMA" }
        ]
      },
      {
        title: "Reviewing reactions of halogenoalkanes with NaOH",
        links: [
          { label: "Open Gemini Chat", url: "https://share.gemini.google/gn3xogqXeRnU" }
        ]
      },
      {
        title: "Reviewing Practical Skills",
        links: [
          { label: "Open Gemini Chat", url: "https://share.gemini.google/s3TY8dVA61os" }
        ]
      },
      {
        title: "Role of Aluminium in Nitrate Testing",
        links: [
          { label: "Open Gemini Chat", url: "https://share.gemini.google/NvdfUQO2p1h6" }
        ]
      },
      {
        title: "Al2O3 Reaction with H2SO4",
        links: [
          { label: "Open Gemini Chat", url: "https://share.gemini.google/rESiYImnyID5" }
        ]
      }
    ],

    youtubeResources: [
      /* Existing Chapter Lectures */
      {
        title: "Ionisation Energies, Orbitals & Electronic Configuration",
        channel: "Allery Chemistry",
        category: "Chapter Lectures",
        topicBadge: "Topic 01 • Atomic Structure",
        url: "https://www.youtube.com/results?search_query=Cambridge+AS+Chemistry+9701+Topic+1+Atomic+Structure+Ionisation+Energy"
      },
      {
        title: "VSEPR Shapes of Molecules, Polarity & Intermolecular Forces",
        channel: "Alt Academy",
        category: "Chapter Lectures",
        topicBadge: "Topic 03 • Chemical Bonding",
        url: "https://www.youtube.com/results?search_query=Cambridge+AS+Chemistry+9701+Chemical+Bonding+VSEPR+Intermolecular+Forces"
      },
      {
        title: "Enthalpy Cycles, Hess's Law & Bond Energy Calculations",
        channel: "MEGA Lecture",
        category: "Chapter Lectures",
        topicBadge: "Topic 05 • Chemical Energetics",
        url: "https://www.youtube.com/results?search_query=Cambridge+AS+Chemistry+9701+Chemical+Energetics+Hess+Law"
      },
      {
        title: "Dynamic Equilibrium, Kc, Kp & Le Chatelier's Principle",
        channel: "Chembridge",
        category: "Chapter Lectures",
        topicBadge: "Topic 07 • Equilibria",
        url: "https://www.youtube.com/results?search_query=Cambridge+AS+Chemistry+9701+Equilibria+Kc+Kp"
      },
      {
        title: "Period 3 Oxides & Chlorides Trends and Equations",
        channel: "Allery Chemistry",
        category: "Chapter Lectures",
        topicBadge: "Topic 09 • Periodicity",
        url: "https://www.youtube.com/results?search_query=Cambridge+AS+Chemistry+9701+Period+3+Oxides+Chlorides"
      },
      {
        title: "Group 17 Halogens & Halide Reactions with Sulfuric Acid",
        channel: "Alt Academy",
        category: "Chapter Lectures",
        topicBadge: "Topic 11 • Group 17",
        url: "https://www.youtube.com/results?search_query=Cambridge+AS+Chemistry+9701+Group+17+Halides+Sulfuric+Acid"
      },
      {
        title: "Nucleophilic Substitution (SN1 vs SN2) & Elimination",
        channel: "Allery Chemistry",
        category: "Chapter Lectures",
        topicBadge: "Topic 15 • Halogen Compounds",
        url: "https://www.youtube.com/results?search_query=Cambridge+AS+Chemistry+9701+SN1+SN2+Halogenoalkanes"
      },
      {
        title: "Infrared Spectroscopy & Mass Spectrometry (M+1, M+2 Peaks)",
        channel: "MEGA Lecture",
        category: "Chapter Lectures",
        topicBadge: "Topic 22 • Analytical Techniques",
        url: "https://www.youtube.com/results?search_query=Cambridge+AS+Chemistry+9701+Infrared+Spectroscopy+Mass+Spectrometry"
      },

      /* Past Paper Walkthroughs */
      {
        title: "CAIE 9701 Paper 1 MCQ Full Walkthrough & Time-Saving Strategies",
        channel: "MEGA Lecture",
        category: "Past Paper Walkthroughs",
        topicBadge: "Paper 1 • Multiple Choice",
        url: "https://www.youtube.com/results?search_query=CAIE+9701+Paper+1+MCQ+walkthrough+MEGA+Lecture"
      },
      {
        title: "9701 Paper 2 Structured Questions — Mark Scheme Phrasing Breakdown",
        channel: "Bilal Hameed",
        category: "Past Paper Walkthroughs",
        topicBadge: "Paper 2 • Structured Questions",
        url: "https://www.youtube.com/results?search_query=9701+Paper+2+walkthrough+Bilal+Hameed"
      },
      {
        title: "Common AS Chemistry Paper 1 & Paper 2 Exam Pitfalls (Stoichiometry & Redox)",
        channel: "Alt Academy",
        category: "Past Paper Walkthroughs",
        topicBadge: "Paper 1 & 2 • Exam Pitfalls",
        url: "https://www.youtube.com/results?search_query=Cambridge+9701+AS+Chemistry+past+paper+common+mistakes+Alt+Academy"
      },
      {
        title: "AS Organic Chemistry Synthesis & Mechanisms Past Paper Walkthrough",
        channel: "Allery Chemistry",
        category: "Past Paper Walkthroughs",
        topicBadge: "Paper 2 • Organic Mechanisms",
        url: "https://www.youtube.com/results?search_query=9701+AS+Organic+Chemistry+past+paper+walkthrough"
      },
      {
        title: "9701 Paper 1 Multiple Choice Hardest Questions Solved Step-by-Step",
        channel: "Chemistry with Mr. Manoj",
        category: "Past Paper Walkthroughs",
        topicBadge: "Paper 1 • Hardest MCQs",
        url: "https://www.youtube.com/results?search_query=9701+Paper+1+hardest+MCQs+walkthrough"
      },

      /* Practical Guides (Paper 3) */
      {
        title: "Paper 3 Titration Technique, Concordant Readings & Table Formatting",
        channel: "MEGA Lecture",
        category: "Practical Guides",
        topicBadge: "Paper 3 • Titration",
        url: "https://www.youtube.com/results?search_query=9701+Paper+3+titration+concordant+readings+MEGA+Lecture"
      },
      {
        title: "Paper 3 Enthalpy & Calorimetry Experiments (Cooling Curve Extrapolation)",
        channel: "Khawaja Yasin (SLATE)",
        category: "Practical Guides",
        topicBadge: "Paper 3 • Calorimetry",
        url: "https://www.youtube.com/results?search_query=9701+Paper+3+enthalpy+change+practical+calorimetry"
      },
      {
        title: "Paper 3 Qualitative Analysis: Cation, Anion & Gas Identification Tests",
        channel: "Labs Made Easy",
        category: "Practical Guides",
        topicBadge: "Paper 3 • Qualitative Analysis",
        url: "https://www.youtube.com/results?search_query=9701+Paper+3+qualitative+analysis+cations+anions+gases"
      },
      {
        title: "Paper 3 Percentage Uncertainty, Significant Figures & Error Calculations",
        channel: "Allery Chemistry",
        category: "Practical Guides",
        topicBadge: "Paper 3 • Errors & Uncertainty",
        url: "https://www.youtube.com/results?search_query=9701+Paper+3+percentage+uncertainty+error+calculations"
      }
    ],

    dataBooklet: {
      elements: [
        { z: 1, sym: "H", name: "Hydrogen", ar: "1.0", row: 1, col: 1 },
        { z: 2, sym: "He", name: "Helium", ar: "4.0", row: 1, col: 18 },
        { z: 3, sym: "Li", name: "Lithium", ar: "6.9", row: 2, col: 1 },
        { z: 4, sym: "Be", name: "Beryllium", ar: "9.0", row: 2, col: 2 },
        { z: 5, sym: "B", name: "Boron", ar: "10.8", row: 2, col: 13 },
        { z: 6, sym: "C", name: "Carbon", ar: "12.0", row: 2, col: 14 },
        { z: 7, sym: "N", name: "Nitrogen", ar: "14.0", row: 2, col: 15 },
        { z: 8, sym: "O", name: "Oxygen", ar: "16.0", row: 2, col: 16 },
        { z: 9, sym: "F", name: "Fluorine", ar: "19.0", row: 2, col: 17 },
        { z: 10, sym: "Ne", name: "Neon", ar: "20.2", row: 2, col: 18 },
        { z: 11, sym: "Na", name: "Sodium", ar: "23.0", row: 3, col: 1 },
        { z: 12, sym: "Mg", name: "Magnesium", ar: "24.3", row: 3, col: 2 },
        { z: 13, sym: "Al", name: "Aluminium", ar: "27.0", row: 3, col: 13 },
        { z: 14, sym: "Si", name: "Silicon", ar: "28.1", row: 3, col: 14 },
        { z: 15, sym: "P", name: "Phosphorus", ar: "31.0", row: 3, col: 15 },
        { z: 16, sym: "S", name: "Sulfur", ar: "32.1", row: 3, col: 16 },
        { z: 17, sym: "Cl", name: "Chlorine", ar: "35.5", row: 3, col: 17 },
        { z: 18, sym: "Ar", name: "Argon", ar: "39.9", row: 3, col: 18 },
        { z: 19, sym: "K", name: "Potassium", ar: "39.1", row: 4, col: 1 },
        { z: 20, sym: "Ca", name: "Calcium", ar: "40.1", row: 4, col: 2 },
        { z: 21, sym: "Sc", name: "Scandium", ar: "45.0", row: 4, col: 3 },
        { z: 22, sym: "Ti", name: "Titanium", ar: "47.9", row: 4, col: 4 },
        { z: 23, sym: "V", name: "Vanadium", ar: "50.9", row: 4, col: 5 },
        { z: 24, sym: "Cr", name: "Chromium", ar: "52.0", row: 4, col: 6 },
        { z: 25, sym: "Mn", name: "Manganese", ar: "54.9", row: 4, col: 7 },
        { z: 26, sym: "Fe", name: "Iron", ar: "55.8", row: 4, col: 8 },
        { z: 27, sym: "Co", name: "Cobalt", ar: "58.9", row: 4, col: 9 },
        { z: 28, sym: "Ni", name: "Nickel", ar: "58.7", row: 4, col: 10 },
        { z: 29, sym: "Cu", name: "Copper", ar: "63.5", row: 4, col: 11 },
        { z: 30, sym: "Zn", name: "Zinc", ar: "65.4", row: 4, col: 12 },
        { z: 31, sym: "Ga", name: "Gallium", ar: "69.7", row: 4, col: 13 },
        { z: 32, sym: "Ge", name: "Germanium", ar: "72.6", row: 4, col: 14 },
        { z: 33, sym: "As", name: "Arsenic", ar: "74.9", row: 4, col: 15 },
        { z: 34, sym: "Se", name: "Selenium", ar: "79.0", row: 4, col: 16 },
        { z: 35, sym: "Br", name: "Bromine", ar: "79.9", row: 4, col: 17 },
        { z: 36, sym: "Kr", name: "Krypton", ar: "83.8", row: 4, col: 18 },
        { z: 47, sym: "Ag", name: "Silver", ar: "107.9", heavy: true },
        { z: 53, sym: "I", name: "Iodine", ar: "126.9", heavy: true },
        { z: 56, sym: "Ba", name: "Barium", ar: "137.3", heavy: true },
        { z: 82, sym: "Pb", name: "Lead", ar: "207.2", heavy: true }
      ],
      constants: [
        { name: "Molar gas constant (R)", value: "8.31 J K⁻¹ mol⁻¹" },
        { name: "Avogadro constant (L)", value: "6.02 × 10²³ mol⁻¹" },
        { name: "Faraday constant (F)", value: "9.65 × 10⁴ C mol⁻¹" },
        { name: "Molar gas volume (r.t.p.)", value: "24.0 dm³ mol⁻¹ (298 K, 101 kPa)" },
        { name: "Specific heat capacity of water (c)", value: "4.18 J g⁻¹ K⁻¹" },
        { name: "Ionic product of water (Kw, 298 K)", value: "1.00 × 10⁻¹⁴ mol² dm⁻⁶" }
      ],
      bondEnergies: [
        { bond: "H–H", energy: "436", note: "Single" },
        { bond: "C–H", energy: "410", note: "Alkane / general" },
        { bond: "C–C", energy: "350", note: "Single" },
        { bond: "C=C", energy: "610", note: "Alkene double" },
        { bond: "C≡C", energy: "840", note: "Alkyne triple" },
        { bond: "C–O", energy: "360", note: "Alcohol / ester" },
        { bond: "C=O", energy: "740", note: "Aldehyde / ketone (805 in CO₂)" },
        { bond: "O–H", energy: "460", note: "Water / alcohol" },
        { bond: "N–H", energy: "390", note: "Ammonia / amine" },
        { bond: "N≡N", energy: "944", note: "Nitrogen gas" },
        { bond: "O=O", energy: "496", note: "Oxygen gas" },
        { bond: "C–Cl", energy: "340", note: "Chloroalkane" },
        { bond: "C–Br", energy: "280", note: "Bromoalkane" },
        { bond: "C–I", energy: "240", note: "Iodoalkane" },
        { bond: "H–Cl", energy: "431", note: "Hydrogen chloride" },
        { bond: "H–Br", energy: "366", note: "Hydrogen bromide" }
      ],
      irPeaks: [
        { bond: "C–O", group: "Alcohols, esters, carboxylic acids", range: "1040 – 1300", appearance: "Strong" },
        { bond: "C=C", group: "Alkenes", range: "1500 – 1680", appearance: "Weak – medium" },
        { bond: "C=O", group: "Aldehydes, ketones, carboxylic acids, esters", range: "1670 – 1740", appearance: "Strong, sharp" },
        { bond: "C≡N", group: "Nitriles", range: "2200 – 2250", appearance: "Weak – medium, sharp" },
        { bond: "O–H", group: "Carboxylic acids (H-bonded)", range: "2500 – 3000", appearance: "Strong, very broad" },
        { bond: "C–H", group: "Alkanes, alkenes, arenes", range: "2850 – 3100", appearance: "Weak – strong" },
        { bond: "O–H", group: "Alcohols (H-bonded)", range: "3200 – 3600", appearance: "Strong, broad" },
        { bond: "N–H", group: "Amines, amides", range: "3300 – 3500", appearance: "Weak – medium" }
      ],
      qualitativeAnalysis: {
        cations: [
          { ion: "NH₄⁺", naoh: "NH₃ gas evolved on warming", nh3: "—" },
          { ion: "Al³⁺", naoh: "White ppt; soluble in excess", nh3: "White ppt; insoluble in excess" },
          { ion: "Ba²⁺", naoh: "Faint white ppt or no change", nh3: "No precipitate" },
          { ion: "Ca²⁺", naoh: "White ppt; insoluble in excess", nh3: "No precipitate" },
          { ion: "Cr³⁺", naoh: "Grey-green ppt; soluble (dark green)", nh3: "Grey-green ppt; insoluble in excess" },
          { ion: "Cu²⁺", naoh: "Pale blue ppt; insoluble in excess", nh3: "Pale blue ppt; soluble (deep blue)" },
          { ion: "Fe²⁺", naoh: "Green ppt (turns brown); insoluble", nh3: "Green ppt (turns brown); insoluble" },
          { ion: "Fe³⁺", naoh: "Red-brown ppt; insoluble in excess", nh3: "Red-brown ppt; insoluble in excess" },
          { ion: "Mg²⁺", naoh: "White ppt; insoluble in excess", nh3: "White ppt; insoluble in excess" },
          { ion: "Mn²⁺", naoh: "Off-white ppt (turns brown); insoluble", nh3: "Off-white ppt (turns brown); insoluble" },
          { ion: "Zn²⁺", naoh: "White ppt; soluble in excess", nh3: "White ppt; soluble in excess" }
        ],
        anions: [
          { ion: "CO₃²⁻", test: "Add dilute acid", observation: "Effervescence; CO₂ turns limewater milky" },
          { ion: "SO₄²⁻", test: "Acidify (HNO₃/HCl), add Ba²⁺(aq)", observation: "White precipitate of BaSO₄" },
          { ion: "SO₃²⁻", test: "Warm with dilute acid", observation: "SO₂ turns acidified KMnO₄ colourless" },
          { ion: "NO₃⁻", test: "Add NaOH(aq) + Al foil, warm", observation: "NH₃ evolved; damp red litmus turns blue" },
          { ion: "Cl⁻", test: "Acidify (HNO₃), add AgNO₃(aq)", observation: "White ppt; soluble in dilute NH₃(aq)" },
          { ion: "Br⁻", test: "Acidify (HNO₃), add AgNO₃(aq)", observation: "Cream ppt; soluble in conc. NH₃(aq)" },
          { ion: "I⁻", test: "Acidify (HNO₃), add AgNO₃(aq)", observation: "Yellow ppt; insoluble in conc. NH₃(aq)" }
        ],
        gases: [
          { gas: "H₂", test: "Lighted splint", observation: "Burns with a squeaky pop" },
          { gas: "O₂", test: "Glowing splint", observation: "Relights the glowing splint" },
          { gas: "CO₂", test: "Bubble through limewater", observation: "Limewater turns milky / cloudy white" },
          { gas: "NH₃", test: "Damp red litmus paper", observation: "Turns blue (pungent smell)" },
          { gas: "Cl₂", test: "Damp blue litmus paper", observation: "Turns red, then bleaches white" },
          { gas: "SO₂", test: "Acidified KMnO₄(aq) paper", observation: "Decolourises purple KMnO₄ to colourless" }
        ]
      }
    }
  };

  /* Procedural Skeletal Molecule Builder for the 50-Molecule Pool */
  function createMolBuilder() {
    var atoms = [];
    var bonds = [];
    var rings = [];

    function addAtom(x, y, label) {
      atoms.push({
        id: atoms.length,
        x: Math.round(x * 10) / 10,
        y: Math.round(y * 10) / 10,
        label: label || ""
      });
      return atoms.length - 1;
    }

    function bond(a, b, type) {
      bonds.push({ from: a, to: b, type: type || "single" });
    }

    function ring(cx, cy, r, sides, startDeg, labels, aromatic) {
      var ids = [];
      var start = ((startDeg === undefined ? -90 : startDeg) * Math.PI) / 180;
      for (var i = 0; i < sides; i++) {
        var ang = start + (i * 2 * Math.PI) / sides;
        var lbl = labels && labels[i] ? labels[i] : "";
        ids.push(addAtom(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, lbl));
      }
      for (var j = 0; j < sides; j++) {
        bond(ids[j], ids[(j + 1) % sides], "single");
      }
      if (aromatic) {
        rings.push({ cx: cx, cy: cy, r: r * 0.56 });
      }
      return ids;
    }

    function hex(cx, cy, r, labels, aromatic) {
      return ring(cx, cy, r, 6, -90, labels, aromatic);
    }

    function fuse(aId, bId, sides, sideSign, labels, aromatic) {
      var A = atoms[aId];
      var B = atoms[bId];
      var dx = B.x - A.x;
      var dy = B.y - A.y;
      var L = Math.hypot(dx, dy);
      var ux = dx / L;
      var uy = dy / L;
      var nx = -uy * sideSign;
      var ny = ux * sideSign;
      var h = (L / 2) / Math.tan(Math.PI / sides);
      var cx = (A.x + B.x) / 2 + nx * h;
      var cy = (A.y + B.y) / 2 + ny * h;
      var r = (L / 2) / Math.sin(Math.PI / sides);
      var angA = Math.atan2(A.y - cy, A.x - cx);
      var angB = Math.atan2(B.y - cy, B.x - cx);
      var delta = angB - angA;
      while (delta <= -Math.PI) delta += 2 * Math.PI;
      while (delta > Math.PI) delta -= 2 * Math.PI;
      var step = (delta > 0 ? 1 : -1) * ((2 * Math.PI) / sides);
      var created = [];
      var prev = bId;
      for (var k = 1; k <= sides - 2; k++) {
        var ang = angB + k * step;
        var lbl = labels && labels[k - 1] ? labels[k - 1] : "";
        var nid = addAtom(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, lbl);
        bond(prev, nid, "single");
        created.push(nid);
        prev = nid;
      }
      bond(prev, aId, "single");
      if (aromatic) {
        rings.push({ cx: cx, cy: cy, r: r * 0.56 });
      }
      return created;
    }

    function branch(fromId, angleDeg, len, label, bondType) {
      var rad = (angleDeg * Math.PI) / 180;
      var p = atoms[fromId];
      var id = addAtom(p.x + Math.cos(rad) * len, p.y + Math.sin(rad) * len, label);
      bond(fromId, id, bondType || "single");
      return id;
    }

    function chain(startX, startY, steps) {
      var prev = addAtom(startX, startY, steps[0].label || "");
      var ids = [prev];
      for (var i = 1; i < steps.length; i++) {
        var s = steps[i];
        prev = branch(prev, s.deg, s.len || 22, s.label || "", s.bond || "single");
        ids.push(prev);
      }
      return ids;
    }

    function setLabel(id, label) {
      atoms[id].label = label;
    }

    return {
      atoms: atoms,
      bonds: bonds,
      rings: rings,
      addAtom: addAtom,
      bond: bond,
      ring: ring,
      hex: hex,
      fuse: fuse,
      branch: branch,
      chain: chain,
      setLabel: setLabel,
      done: function () {
        return { atoms: atoms, bonds: bonds, rings: rings };
      }
    };
  }

  function mol(name, iupac, formula, note, buildFn) {
    var b = createMolBuilder();
    buildFn(b);
    var geom = b.done();
    return {
      name: name,
      iupac: iupac,
      formula: formula,
      note: note,
      atoms: geom.atoms,
      bonds: geom.bonds,
      rings: geom.rings
    };
  }

  window.CHEM_DATA.molecules = [
    mol("Caffeine", "1,3,7-Trimethylpurine-2,6-dione", "C₈H₁₀N₄O₂", "A purine alkaloid with two fused heterocyclic rings and amide-like carbonyls.", function (b) {
      var h = b.hex(50, 50, 22, ["", "N", "", "N", "", ""]);
      b.bond(h[0], h[5], "double");
      b.branch(h[2], 30, 17, "O", "double");
      b.branch(h[4], 150, 17, "O", "double");
      b.branch(h[1], -30, 17, "");
      b.branch(h[3], 90, 17, "");
      var f = b.fuse(h[0], h[5], 5, -1, ["N", "", "N"]);
      b.bond(f[1], f[2], "double");
      b.branch(f[0], -60, 17, "");
    }),
    mol("Aspirin", "2-Acetoxybenzoic acid", "C₉H₈O₄", "Synthesised by esterification of salicylic acid using ethanolic/anhydrous ethanoylating reagents.", function (b) {
      var h = b.hex(50, 52, 22, null, true);
      var c1 = b.branch(h[0], -90, 20, "");
      b.branch(c1, -150, 18, "O", "double");
      b.branch(c1, -30, 18, "OH");
      var o = b.branch(h[1], -30, 18, "O");
      var c2 = b.branch(o, 30, 18, "");
      b.branch(c2, 90, 17, "O", "double");
      b.branch(c2, -30, 18, "");
    }),
    mol("Paracetamol", "N-(4-Hydroxyphenyl)ethanamide", "C₈H₉NO₂", "Contains both a phenolic –OH group and a secondary amide linkage.", function (b) {
      var h = b.hex(60, 50, 22, null, true);
      b.branch(h[3], 90, 19, "OH");
      var n = b.branch(h[0], -90, 19, "NH");
      var c = b.branch(n, -30, 20, "");
      b.branch(c, -90, 17, "O", "double");
      b.branch(c, 30, 19, "");
    }),
    mol("Vanillin", "4-Hydroxy-3-methoxybenzaldehyde", "C₈H₈O₃", "Features aldehyde, phenol, and ether functional groups—gives a positive 2,4-DNPH and Tollens' test.", function (b) {
      var h = b.hex(60, 50, 22, null, true);
      var cho = b.branch(h[0], -90, 20, "");
      b.branch(cho, -30, 17, "O", "double");
      b.branch(h[2], 30, 19, "O");
      b.branch(h[2], 30, 19, "O");
      b.atoms.pop(); b.bonds.pop();
      var om = b.branch(h[2], 30, 18, "O");
      b.branch(om, -30, 17, "");
      b.branch(h[3], 90, 19, "OH");
    }),
    mol("Limonene", "1-Methyl-4-(prop-1-en-2-yl)cyclohex-1-ene", "C₁₀H₁₆", "A chiral monoterpene in citrus peel with two alkene C=C bonds that decolourise bromine water.", function (b) {
      var h = b.hex(55, 50, 22);
      b.bond(h[0], h[1], "double");
      b.branch(h[0], -90, 19, "");
      var c = b.branch(h[3], 90, 20, "");
      b.branch(c, 30, 19, "", "double");
      b.branch(c, 150, 19, "");
    }),
    mol("Menthol", "5-Methyl-2-(propan-2-yl)cyclohexan-1-ol", "C₁₀H₂₀O", "A secondary cyclic alcohol with three chiral centres responsible for mint cooling.", function (b) {
      var h = b.hex(55, 50, 22);
      b.branch(h[0], -90, 19, "");
      b.branch(h[2], 30, 19, "OH");
      var c = b.branch(h[3], 90, 20, "");
      b.branch(c, 30, 18, "");
      b.branch(c, 150, 18, "");
    }),
    mol("Adrenaline", "4-[1-Hydroxy-2-(methylamino)ethyl]benzene-1,2-diol", "C₉H₁₃NO₃", "A catecholamine hormone containing a benzene-1,2-diol ring, chiral secondary alcohol, and amine.", function (b) {
      var h = b.hex(48, 52, 21, null, true);
      b.branch(h[3], 90, 18, "HO");
      b.branch(h[4], 150, 18, "HO");
      var c1 = b.branch(h[0], -30, 20, "");
      b.branch(c1, -90, 17, "OH");
      var c2 = b.branch(c1, 30, 20, "");
      var n = b.branch(c2, -30, 20, "NH");
      b.branch(n, 30, 18, "");
    }),
    mol("Dopamine", "4-(2-Aminoethyl)benzene-1,2-diol", "C₈H₁₁NO₂", "A neurotransmitter combining a phenolic diol ring with a primary ethylamine side chain.", function (b) {
      var h = b.hex(48, 52, 21, null, true);
      b.branch(h[3], 90, 18, "HO");
      b.branch(h[4], 150, 18, "HO");
      var c1 = b.branch(h[0], -30, 21, "");
      var c2 = b.branch(c1, 30, 21, "");
      b.branch(c2, -30, 20, "NH₂");
    }),
    mol("Serotonin", "3-(2-Aminoethyl)-1H-indol-5-ol", "C₁₀H₁₂N₂O", "An indole derivative with a phenolic –OH group and a primary amine chain.", function (b) {
      var h = b.hex(50, 52, 21, null, true);
      b.branch(h[4], 150, 18, "HO");
      var f = b.fuse(h[1], h[2], 5, -1, ["", "", "NH"]);
      b.bond(f[0], f[1], "double");
      var c1 = b.branch(f[0], -35, 20, "");
      var c2 = b.branch(c1, 25, 20, "");
      b.branch(c2, -35, 20, "NH₂");
    }),
    mol("Glucose", "6-(Hydroxymethyl)oxane-2,3,4,5-tetrol", "C₆H₁₂O₆", "A cyclic pyranose monosaccharide whose open-chain tautomer contains an aldehyde group.", function (b) {
      var h = b.hex(60, 50, 22, ["", "O"]);
      b.branch(h[2], 30, 18, "OH");
      b.branch(h[3], 90, 18, "OH");
      b.branch(h[4], 150, 18, "OH");
      b.branch(h[5], -150, 18, "HO");
      var c6 = b.branch(h[0], -90, 19, "");
      b.branch(c6, -30, 18, "OH");
    }),
    mol("Ibuprofen", "2-[4-(2-Methylpropyl)phenyl]propanoic acid", "C₁₃H₁₈O₂", "A chiral carboxylic acid NSAID sold as a racemic mixture or single (S)-enantiomer.", function (b) {
      var h = b.hex(65, 50, 20, null, true);
      var c1 = b.branch(h[4], -150, 19, "");
      var c2 = b.branch(c1, 150, 19, "");
      b.branch(c2, -150, 18, "");
      b.branch(c2, 90, 18, "");
      var ch = b.branch(h[1], -30, 20, "");
      b.branch(ch, -90, 17, "");
      var cooh = b.branch(ch, 30, 20, "");
      b.branch(cooh, -30, 17, "O", "double");
      b.branch(cooh, 90, 17, "OH");
    }),
    mol("Ascorbic Acid", "2-(1,2-Dihydroxyethyl)-4,5-dihydroxyfuran-3-one", "C₆H₈O₆", "Vitamin C: a cyclic lactone ester containing an enediol group that acts as a strong reducing agent.", function (b) {
      var r = b.ring(55, 52, 22, 5, -90, ["O"]);
      b.bond(r[2], r[3], "double");
      b.branch(r[1], -18, 17, "O", "double");
      b.branch(r[2], 54, 17, "OH");
      b.branch(r[3], 126, 17, "HO");
      var c5 = b.branch(r[4], -162, 19, "");
      b.branch(c5, -102, 17, "OH");
      var c6 = b.branch(c5, 138, 19, "");
      b.branch(c6, 198, 17, "HO");
    }),
    mol("Nicotine", "3-(1-Methylpyrrolidin-2-yl)pyridine", "C₁₀H₁₄N₂", "Contains both an aromatic pyridine ring and a basic tertiary amine in a pyrrolidine ring.", function (b) {
      var h = b.hex(46, 50, 21, ["", "", "", "N"], true);
      var r = b.ring(95, 52, 20, 5, -90, ["", "", "N"]);
      b.bond(h[1], r[4], "single");
      b.branch(r[2], 126, 17, "");
    }),
    mol("Capsaicin", "N-[(4-Hydroxy-3-methoxyphenyl)methyl]-8-methylnon-6-enamide", "C₁₈H₂₇NO₃", "Combines a vanillyl aromatic head, an amide bond, and a trans-alkene hydrocarbon tail.", function (b) {
      var h = b.hex(34, 52, 18, null, true);
      b.branch(h[3], 90, 15, "HO");
      var om = b.branch(h[2], 30, 15, "O");
      b.branch(om, -30, 14, "");
      var ch2 = b.branch(h[0], -30, 17, "");
      var n = b.branch(ch2, 30, 17, "NH");
      var co = b.branch(n, -30, 18, "");
      b.branch(co, -90, 15, "O", "double");
      var c1 = b.branch(co, 30, 17, "");
      var c2 = b.branch(c1, -30, 17, "");
      var c3 = b.branch(c2, 30, 17, "");
      var c4 = b.branch(c3, -30, 17, "", "double");
      var c5 = b.branch(c4, 30, 17, "");
      b.branch(c5, -30, 16, "");
      b.branch(c5, 90, 16, "");
    }),
    mol("Cinnamaldehyde", "(2E)-3-Phenylprop-2-enal", "C₉H₈O", "A conjugated aromatic aldehyde from cinnamon bark; reduces Tollens' reagent to a silver mirror.", function (b) {
      var h = b.hex(45, 52, 21, null, true);
      var c1 = b.branch(h[1], -30, 21, "");
      var c2 = b.branch(c1, 30, 21, "", "double");
      var c3 = b.branch(c2, -30, 21, "");
      b.branch(c3, 30, 18, "O", "double");
    }),
    mol("Eugenol", "4-Allyl-2-methoxyphenol", "C₁₀H₁₂O₂", "Clove oil aroma compound featuring phenol, ether, and terminal alkene functional groups.", function (b) {
      var h = b.hex(56, 50, 21, null, true);
      b.branch(h[0], -90, 18, "OH");
      var om = b.branch(h[1], -30, 17, "O");
      b.branch(om, 30, 16, "");
      var c1 = b.branch(h[3], 90, 19, "");
      var c2 = b.branch(c1, 30, 19, "");
      b.branch(c2, 90, 19, "", "double");
    }),
    mol("Citric Acid", "2-Hydroxypropane-1,2,3-tricarboxylic acid", "C₆H₈O₇", "A tribasic carboxylic acid with a tertiary alcohol group, common in citrus fruit.", function (b) {
      var c = b.chain(32, 55, [
        { label: "HO" },
        { deg: -30, len: 20 },
        { deg: 30, len: 20 },
        { deg: -30, len: 20 },
        { deg: 30, len: 20 },
        { deg: -30, len: 20 },
        { deg: 30, len: 20, label: "OH" }
      ]);
      b.branch(c[1], -90, 17, "O", "double");
      b.branch(c[5], -90, 17, "O", "double");
      b.branch(c[3], 90, 18, "OH");
      var cTop = b.branch(c[3], -90, 19, "");
      b.branch(cTop, -150, 17, "O", "double");
      b.branch(cTop, -30, 17, "OH");
    }),
    mol("Lactic Acid", "2-Hydroxypropanoic acid", "C₃H₆O₃", "A chiral 2-hydroxycarboxylic acid formed during anaerobic respiration and milk fermentation.", function (b) {
      var c = b.chain(45, 55, [
        { label: "" },
        { deg: -30, len: 24 },
        { deg: 30, len: 24 },
        { deg: -30, len: 22, label: "OH" }
      ]);
      b.branch(c[1], -90, 20, "OH");
      b.branch(c[2], 90, 20, "O", "double");
    }),
    mol("Urea", "Carbamide", "CH₄N₂O", "The first organic molecule synthesised from inorganic reagents (Wöhler, 1828).", function (b) {
      var c = b.addAtom(70, 55);
      b.branch(c, -90, 24, "O", "double");
      b.branch(c, 150, 24, "H₂N");
      b.branch(c, 30, 24, "NH₂");
    }),
    mol("Glycine", "2-Aminoethanoic acid", "C₂H₅NO₂", "The only non-chiral proteinogenic amino acid; exists predominantly as a zwitterion at neutral pH.", function (b) {
      var c = b.chain(45, 55, [
        { label: "H₂N" },
        { deg: -30, len: 24 },
        { deg: 30, len: 24 },
        { deg: -30, len: 22, label: "OH" }
      ]);
      b.branch(c[2], 90, 20, "O", "double");
    }),
    mol("Alanine", "2-Aminopropanoic acid", "C₃H₇NO₂", "The simplest chiral amino acid with a methyl side chain on the alpha-carbon.", function (b) {
      var c = b.chain(45, 55, [
        { label: "H₂N" },
        { deg: -30, len: 24 },
        { deg: 30, len: 24 },
        { deg: -30, len: 22, label: "OH" }
      ]);
      b.branch(c[1], -90, 20, "");
      b.branch(c[2], 90, 20, "O", "double");
    }),
    mol("Cysteine", "2-Amino-3-sulfanylpropanoic acid", "C₃H₇NO₂S", "A thiol-containing amino acid that forms disulfide bridges to stabilise protein tertiary structure.", function (b) {
      var c = b.chain(45, 55, [
        { label: "H₂N" },
        { deg: -30, len: 23 },
        { deg: 30, len: 23 },
        { deg: -30, len: 22, label: "OH" }
      ]);
      var c3 = b.branch(c[1], -90, 20, "");
      b.branch(c3, -30, 20, "SH");
      b.branch(c[2], 90, 19, "O", "double");
    }),
    mol("Penicillin G", "Benzylpenicillin", "C₁₆H₁₈N₂O₄S", "Contains a strained 4-membered beta-lactam ring fused to a 5-membered thiazolidine ring.", function (b) {
      var h = b.hex(34, 52, 17, null, true);
      var ch2 = b.branch(h[1], -30, 17, "");
      var co = b.branch(ch2, 30, 17, "");
      b.branch(co, 90, 15, "O", "double");
      var nh = b.branch(co, -30, 17, "NH");
      var r4 = b.ring(96, 52, 16, 4, -135, ["", "", "N", ""]);
      b.bond(nh, r4[0], "single");
      b.branch(r4[3], 135, 16, "O", "double");
      var f5 = b.fuse(r4[1], r4[2], 5, 1, ["", "", "S"]);
      b.branch(f5[1], 65, 15, "");
      b.branch(f5[1], 125, 15, "");
      var cooh = b.branch(f5[0], -10, 17, "");
      b.branch(cooh, -70, 15, "O", "double");
      b.branch(cooh, 50, 15, "OH");
    }),
    mol("Quinine", "(R)-(6-Methoxyquinolin-4-yl)[(2S,4S,8R)-8-vinylquinuclidin-2-yl]methanol", "C₂₀H₂₄N₂O₂", "An antimalarial alkaloid featuring a quinoline ring system, secondary alcohol, and alkene group.", function (b) {
      var h1 = b.hex(42, 54, 18, null, true);
      var om = b.branch(h1[4], 150, 15, "O");
      b.branch(om, -150, 14, "");
      var f = b.fuse(h1[1], h1[2], 6, -1, ["", "N", "", ""], true);
      var ch = b.branch(f[3], 90, 17, "");
      b.branch(ch, 150, 15, "OH");
      var q = b.hex(102, 56, 17, ["", "", "", "N"]);
      b.bond(ch, q[4], "single");
      b.bond(q[0], q[3], "single");
      var v = b.branch(q[1], -30, 16, "");
      b.branch(v, 30, 16, "", "double");
    }),
    mol("Melatonin", "N-[2-(5-Methoxy-1H-indol-3-yl)ethyl]ethanamide", "C₁₃H₁₆N₂O₂", "An indole-derived sleep hormone containing methoxy and secondary amide functional groups.", function (b) {
      var h = b.hex(44, 52, 19, null, true);
      var om = b.branch(h[4], 150, 16, "O");
      b.branch(om, -150, 15, "");
      var f = b.fuse(h[1], h[2], 5, -1, ["", "", "NH"]);
      b.bond(f[0], f[1], "double");
      var c1 = b.branch(f[0], -35, 18, "");
      var c2 = b.branch(c1, 25, 18, "");
      var n = b.branch(c2, -35, 18, "NH");
      var co = b.branch(n, 25, 18, "");
      b.branch(co, 85, 16, "O", "double");
      b.branch(co, -35, 17, "");
    }),
    mol("Histamine", "2-(1H-Imidazol-4-yl)ethan-1-amine", "C₅H₉N₃", "Formed by decarboxylation of the amino acid histidine; features an imidazole ring and primary amine.", function (b) {
      var r = b.ring(50, 52, 21, 5, -90, ["", "", "NH", "", "N"]);
      b.bond(r[0], r[1], "double");
      b.bond(r[3], r[4], "double");
      var c1 = b.branch(r[1], -18, 20, "");
      var c2 = b.branch(c1, 42, 20, "");
      b.branch(c2, -18, 20, "NH₂");
    }),
    mol("Resveratrol", "5-[(E)-2-(4-Hydroxyphenyl)ethenyl]benzene-1,3-diol", "C₁₄H₁₂O₃", "A stilbenoid polyphenol with three phenolic –OH groups linked across a trans-C=C double bond.", function (b) {
      var h1 = b.hex(42, 52, 19, null, true);
      b.branch(h1[3], 90, 16, "OH");
      var c1 = b.branch(h1[0], -30, 19, "");
      var c2 = b.branch(c1, 30, 19, "", "double");
      var h2 = b.hex(102, 52, 19, null, true);
      b.bond(c2, h2[4], "single");
      b.branch(h2[0], -90, 16, "OH");
      b.branch(h2[2], 30, 16, "OH");
    }),
    mol("Curcumin", "(1E,6E)-1,7-Bis(4-hydroxy-3-methoxyphenyl)hepta-1,6-diene-3,5-dione", "C₂₁H₂₀O₆", "Turmeric's conjugated pigment containing phenolic rings, α,β-unsaturated carbonyls, and diketone tautomerism.", function (b) {
      var h1 = b.hex(30, 54, 15, null, true);
      b.branch(h1[3], 90, 14, "HO");
      var c1 = b.branch(h1[1], -30, 15, "");
      var c2 = b.branch(c1, 30, 15, "", "double");
      var c3 = b.branch(c2, -30, 15, "");
      b.branch(c3, -90, 13, "O", "double");
      var c4 = b.branch(c3, 30, 15, "");
      var c5 = b.branch(c4, -30, 15, "");
      b.branch(c5, -90, 13, "O", "double");
      var c6 = b.branch(c5, 30, 15, "");
      var c7 = b.branch(c6, -30, 15, "", "double");
      var h2 = b.hex(132, 54, 15, null, true);
      b.bond(c7, h2[4], "single");
      b.branch(h2[1], -30, 14, "OH");
    }),
    mol("Piperine", "(2E,4E)-5-(1,3-Benzodioxol-5-yl)-1-(piperidin-1-yl)penta-2,4-dien-1-one", "C₁₇H₁₉NO₃", "Black pepper alkaloid featuring a conjugated diene amide and a heterocyclic piperidine ring.", function (b) {
      var h1 = b.hex(42, 54, 17, null, true);
      b.fuse(h1[3], h1[4], 5, -1, ["O", "", "O"]);
      var c1 = b.branch(h1[1], -30, 16, "");
      var c2 = b.branch(c1, 30, 16, "", "double");
      var c3 = b.branch(c2, -30, 16, "");
      var c4 = b.branch(c3, 30, 16, "", "double");
      var co = b.branch(c4, -30, 16, "");
      b.branch(co, -90, 14, "O", "double");
      var h2 = b.hex(125, 54, 17, ["", "", "", "", "N"]);
      b.bond(co, h2[4], "single");
    }),
    mol("Theobromine", "3,7-Dimethylpurine-2,6-dione", "C₇H₈N₄O₂", "Cocoa alkaloid differing from caffeine by a single N–H instead of an N–CH₃ at position 1.", function (b) {
      var h = b.hex(50, 50, 22, ["", "NH", "", "N", "", ""]);
      b.bond(h[0], h[5], "double");
      b.branch(h[2], 30, 17, "O", "double");
      b.branch(h[4], 150, 17, "O", "double");
      b.branch(h[3], 90, 17, "");
      var f = b.fuse(h[0], h[5], 5, -1, ["N", "", "N"]);
      b.bond(f[1], f[2], "double");
      b.branch(f[0], -60, 17, "");
    }),
    mol("Camphor", "1,7,7-Trimethylbicyclo[2.2.1]heptan-2-one", "C₁₀H₁₆O", "A strained bicyclic ketone terpenoid used to illustrate bridged ring stereochemistry.", function (b) {
      var h = b.hex(65, 52, 22);
      var br = b.addAtom(65, 52);
      b.bond(h[0], br, "single");
      b.bond(h[3], br, "single");
      b.branch(h[0], -90, 18, "");
      b.branch(br, -30, 16, "");
      b.branch(br, 30, 16, "");
      b.branch(h[1], -30, 18, "O", "double");
    }),
    mol("Geraniol", "(2E)-3,7-Dimethylocta-2,6-dien-1-ol", "C₁₀H₁₈O", "A primary allylic alcohol found in rose oil; oxidises gently with acidified dichromate to citral.", function (b) {
      var c = b.chain(26, 54, [
        { label: "HO" },
        { deg: -30, len: 18 },
        { deg: 30, len: 18 },
        { deg: -30, len: 18, bond: "double" },
        { deg: 30, len: 18 },
        { deg: -30, len: 18 },
        { deg: 30, len: 18 },
        { deg: -30, len: 18, bond: "double" },
        { deg: 30, len: 18 }
      ]);
      b.branch(c[3], -90, 16, "");
      b.branch(c[7], -90, 16, "");
    }),
    mol("Linalool", "3,7-Dimethylocta-1,6-dien-3-ol", "C₁₀H₁₈O", "A chiral tertiary alcohol isomer of geraniol that resists oxidation by acidified K₂Cr₂O₇.", function (b) {
      var c = b.chain(26, 54, [
        { label: "" },
        { deg: -30, len: 19, bond: "double" },
        { deg: 30, len: 19 },
        { deg: -30, len: 19 },
        { deg: 30, len: 19 },
        { deg: -30, len: 19 },
        { deg: 30, len: 19, bond: "double" },
        { deg: -30, len: 19 }
      ]);
      b.branch(c[2], 90, 16, "OH");
      b.branch(c[2], -30, 16, "");
      b.branch(c[6], 90, 16, "");
    }),
    mol("Thymol", "2-Isopropyl-5-methylphenol", "C₁₀H₁₄O", "A crystalline phenol from thyme oil; weakly acidic and reacts with NaOH(aq) but not Na₂CO₃.", function (b) {
      var h = b.hex(62, 50, 22, null, true);
      b.branch(h[0], -90, 19, "");
      b.branch(h[2], 30, 19, "OH");
      var c = b.branch(h[3], 90, 20, "");
      b.branch(c, 30, 18, "");
      b.branch(c, 150, 18, "");
    }),
    mol("Salicylic Acid", "2-Hydroxybenzoic acid", "C₇H₆O₃", "A bifunctional aromatic compound used as the precursor for both aspirin and methyl salicylate.", function (b) {
      var h = b.hex(62, 52, 22, null, true);
      var c1 = b.branch(h[0], -90, 20, "");
      b.branch(c1, -150, 18, "O", "double");
      b.branch(c1, -30, 18, "OH");
      b.branch(h[1], -30, 19, "OH");
    }),
    mol("Benzoic Acid", "Benzenecarboxylic acid", "C₇H₆O₂", "Formed by vigorous oxidation of alkylbenzenes using hot alkaline KMnO₄ followed by acidification.", function (b) {
      var h = b.hex(62, 54, 22, null, true);
      var c1 = b.branch(h[0], -90, 20, "");
      b.branch(c1, -150, 18, "O", "double");
      b.branch(c1, -30, 18, "OH");
    }),
    mol("Benzaldehyde", "Benzenecarbaldehyde", "C₇H₆O", "The simplest aromatic aldehyde; exhibits a sharp C=O IR stretch near 1700 cm⁻¹.", function (b) {
      var h = b.hex(62, 54, 22, null, true);
      var c1 = b.branch(h[0], -90, 20, "");
      b.branch(c1, -30, 19, "O", "double");
    }),
    mol("Acetone", "Propanone", "C₃H₆O", "The simplest ketone; gives a yellow precipitate of CHI₃ with alkaline aqueous iodine.", function (b) {
      var c = b.addAtom(70, 56);
      b.branch(c, -90, 23, "O", "double");
      b.branch(c, 150, 23, "");
      b.branch(c, 30, 23, "");
    }),
    mol("Ethanol", "Ethanol", "C₂H₆O", "A primary alcohol oxidised to ethanal on distillation or ethanoic acid under reflux with Cr₂O₇²⁻/H⁺.", function (b) {
      b.chain(45, 55, [
        { label: "" },
        { deg: -30, len: 25 },
        { deg: 30, len: 25, label: "OH" }
      ]);
    }),
    mol("Ethyl Ethanoate", "Ethyl ethanoate", "C₄H₈O₂", "A fruity-smelling ester formed from ethanol and ethanoic acid with a conc. H₂SO₄ catalyst.", function (b) {
      var c = b.chain(38, 54, [
        { label: "" },
        { deg: -30, len: 22 },
        { deg: 30, len: 22, label: "O" },
        { deg: -30, len: 22 },
        { deg: 30, len: 22 }
      ]);
      b.branch(c[1], -90, 19, "O", "double");
    }),
    mol("Acetanilide", "N-Phenylethanamide", "C₈H₉NO", "Prepared by reacting phenylamine (aniline) with ethanoyl chloride at room temperature.", function (b) {
      var h = b.hex(48, 52, 22, null, true);
      var n = b.branch(h[1], -30, 20, "NH");
      var co = b.branch(n, 30, 20, "");
      b.branch(co, 90, 18, "O", "double");
      b.branch(co, -30, 20, "");
    }),
    mol("Aniline", "Phenylamine", "C₆H₇N", "An aromatic amine prepared by reducing nitrobenzene with tin and concentrated hydrochloric acid.", function (b) {
      var h = b.hex(62, 54, 22, null, true);
      b.branch(h[0], -90, 20, "NH₂");
    }),
    mol("Phenol", "Phenol", "C₆H₆O", "Weakly acidic aromatic alcohol; decolourises bromine water at room temperature forming 2,4,6-tribromophenol.", function (b) {
      var h = b.hex(62, 54, 22, null, true);
      b.branch(h[0], -90, 20, "OH");
    }),
    mol("Toluene", "Methylbenzene", "C₇H₈", "An arene whose methyl group activates the ring towards electrophilic substitution at 2,4-positions.", function (b) {
      var h = b.hex(62, 54, 22, null, true);
      b.branch(h[0], -90, 20, "");
    }),
    mol("Naphthalene", "Naphthalene", "C₁₀H₈", "A planar bicyclic aromatic hydrocarbon with 10 delocalised pi-electrons.", function (b) {
      var h1 = b.hex(50, 50, 22, null, true);
      b.fuse(h1[1], h1[2], 6, -1, null, true);
    }),
    mol("Anthracene", "Anthracene", "C₁₄H₁₀", "A tricyclic linear polycyclic aromatic hydrocarbon used in fluorescent scintillators.", function (b) {
      var h1 = b.hex(34, 50, 19, null, true);
      var f1 = b.fuse(h1[1], h1[2], 6, -1, null, true);
      b.fuse(f1[1], f1[2], 6, -1, null, true);
    }),
    mol("Cholesterol", "Cholest-5-en-3β-ol", "C₂₇H₄₆O", "A steroid lipid with four fused rings (three 6-membered, one 5-membered), a C=C bond, and eight chiral centres.", function (b) {
      var a = b.hex(38, 60, 15);
      b.branch(a[4], 150, 14, "HO");
      var rB = b.fuse(a[1], a[2], 6, -1);
      b.bond(rB[2], rB[3], "double");
      var rC = b.fuse(rB[0], rB[1], 6, -1);
      b.fuse(rC[1], rC[2], 5, -1);
      b.branch(rC[0], -90, 12, "");
      var tail = b.branch(rC[1], -30, 15, "");
      var t2 = b.branch(tail, 30, 15, "");
      var t3 = b.branch(t2, -30, 15, "");
      b.branch(t3, 30, 14, "");
      b.branch(t3, -90, 14, "");
    }),
    mol("Retinol", "(2E,4E,6E,8E)-3,7-Dimethyl-9-(2,6,6-trimethylcyclohex-1-en-1-yl)nona-2,4,6,8-tetraen-1-ol", "C₂₀H₃₀O", "Vitamin A: a conjugated polyene primary alcohol essential for photochemistry in the retina.", function (b) {
      var h = b.hex(34, 54, 17);
      b.bond(h[0], h[1], "double");
      b.branch(h[0], -90, 14, "");
      b.branch(h[2], 30, 14, "");
      b.branch(h[2], -10, 14, "");
      var c = b.branch(h[1], -30, 15, "");
      var c2 = b.branch(c, 30, 15, "", "double");
      var c3 = b.branch(c2, -30, 15, "");
      b.branch(c3, -90, 13, "");
      var c4 = b.branch(c3, 30, 15, "", "double");
      var c5 = b.branch(c4, -30, 15, "");
      var c6 = b.branch(c5, 30, 15, "", "double");
      var c7 = b.branch(c6, -30, 15, "");
      b.branch(c7, -90, 13, "");
      var c8 = b.branch(c7, 30, 15, "", "double");
      b.branch(c8, -30, 15, "OH");
    }),
    mol("Testosterone", "17β-Hydroxyandrost-4-en-3-one", "C₁₉H₂₈O₂", "An anabolic steroid hormone featuring a conjugated α,β-unsaturated ketone and secondary alcohol.", function (b) {
      var a = b.hex(42, 60, 16);
      b.branch(a[4], 150, 15, "O", "double");
      var rB = b.fuse(a[1], a[2], 6, -1);
      b.bond(a[2], rB[3], "double");
      var rC = b.fuse(rB[0], rB[1], 6, -1);
      var rD = b.fuse(rC[1], rC[2], 5, -1);
      b.branch(rC[0], -90, 13, "");
      b.branch(rD[0], -30, 15, "OH");
    }),
    mol("Estradiol", "Estra-1,3,5(10)-triene-3,17β-diol", "C₁₈H₂₄O₂", "A steroid hormone in which ring A is an aromatic phenol ring.", function (b) {
      var a = b.hex(42, 60, 16, null, true);
      b.branch(a[4], 150, 15, "HO");
      var rB = b.fuse(a[1], a[2], 6, -1);
      var rC = b.fuse(rB[0], rB[1], 6, -1);
      var rD = b.fuse(rC[1], rC[2], 5, -1);
      b.branch(rD[0], -30, 15, "OH");
    })
  ];
})();
