// Edit this file to update the portfolio. No build step is needed.
// Each project can use an existing art style listed in README.md.
window.PORTFOLIO = {
  name: "Yian Lin",
  github: "https://github.com/yalin01",
  headline: "AI & software engineering",
  intro: "I build software and explore applied AI, from language systems to wearable health technology. Here’s a selection of the work I’ve contributed to.",
  about: "I’m an engineer with a background in computer engineering and electrical & computer engineering. I enjoy turning research ideas into practical software and working across disciplines.",
  motion: true,
  projects: [
    {
      id: "spg",
      title: "SPG wearable monitoring",
      category: "Research",
      categories: ["Research", "Software"],
      art: "signal",
      featured: true,
      summary: "Exploring camera-based physiological signals for a wearable blood-pressure and heart-rate monitoring device.",
      description: "A wearable research project using speckle plethysmography to explore cuffless physiological monitoring. The work connected camera capture, device testing, and signal processing.",
      contributions: [
        "Contributed to CMOS video capture and real-time transmission using an ESP32-CAM.",
        "Tested video and device behavior under changing network and power conditions.",
        "Processed captured signals with Python, OpenCV, and SciPy."
      ],
      tools: ["Python", "OpenCV", "SciPy", "ESP32-CAM"],
      repo: "https://github.com/yalin01/SPGapp",
      repoNote: "The public repository currently contains the license only."
    },
    {
      id: "ant-picnic",
      title: "ANT PICNIC",
      category: "Software",
      categories: ["Software"],
      art: "pixel",
      featured: true,
      summary: "A cozy browser puzzle where colored ant colonies clear layered pixel art in the right order.",
      description: "ANT PICNIC is a relaxed, bilingual pixel puzzle with ten levels. Choose colored colonies from the feed queue, open paths through the artwork, and clear every pixel without filling all five nests with blocked ants.",
      contributions: [
        "Built an interactive pixel board with colored colonies and ordered feed queues.",
        "Added animated ant travel, three playback speeds, and level selection.",
        "Included English and Chinese interfaces with saved progress."
      ],
      tools: ["HTML", "CSS", "JavaScript", "Pixel art"],
      game: "ant-picnic.html"
    },
    {
      id: "nlp",
      title: "NLP pipeline at Radical AI",
      category: "AI",
      categories: ["AI", "Software"],
      art: "language",
      featured: true,
      summary: "A natural language processing pipeline built during an AI engineering internship.",
      description: "Worked on a natural language processing pipeline and model optimization at Radical AI, applying software engineering to an applied AI workflow.",
      contributions: [
        "Developed components of a natural language processing pipeline.",
        "Helped optimize AI models as part of the engineering workflow."
      ],
      tools: ["Natural language processing", "Machine learning", "Python"]
    },
    {
      id: "evaluation",
      title: "LLM response evaluation",
      category: "AI",
      categories: ["AI", "Research"],
      art: "evaluation",
      featured: false,
      summary: "Structured review of language-model responses, focusing on reasoning and consistency.",
      description: "Contributed to an independent AI evaluation engagement with Handshake AI Solutions, reviewing model-generated responses against structured criteria.",
      contributions: [
        "Evaluated responses for reasoning quality and factual consistency.",
        "Provided structured feedback on model outputs."
      ],
      tools: ["LLM evaluation", "Qualitative analysis"]
    },
    {
      id: "speech",
      title: "Web speech recognition",
      category: "Software",
      categories: ["Software", "AI"],
      art: "speech",
      featured: true,
      summary: "A web-based speech recognition experience developed during a frontend internship.",
      description: "Contributed to the frontend development of a web speech recognition system at Tianyima Information Industry.",
      contributions: [
        "Helped build the web interface for a speech recognition workflow.",
        "Worked with the team to connect interface behavior to recognition features."
      ],
      tools: ["Web development", "Speech recognition", "Frontend"]
    },
    {
      id: "chess",
      title: "ChessGPT",
      category: "Software",
      categories: ["Software", "AI"],
      art: "chess",
      featured: false,
      summary: "A team-built chess game with human and computer play, a GUI, and move logging.",
      description: "A collaborative chess program supporting play against another person or a computer player. The project includes classic rules and special moves.",
      contributions: [
        "Collaborated on a C-based chess program with a student team.",
        "The team implemented computer play, a graphical interface, and move logs."
      ],
      tools: ["C", "Game development", "GUI"],
      repo: "https://github.com/yalin01/chess"
    },
    {
      id: "poker",
      title: "Poker & blackjack",
      category: "Software",
      categories: ["Software"],
      art: "cards",
      featured: false,
      summary: "A multiplayer Texas Hold’em and blackjack game with graphical and computer opponents.",
      description: "A collaborative C game project featuring Texas Hold’em and blackjack, with a graphical interface, multiplayer play, and computer-controlled opponents.",
      contributions: [
        "Collaborated with a student team on the game project.",
        "The team built game modes, a GUI, and computer-controlled play."
      ],
      tools: ["C", "Game development", "GUI"],
      repo: "https://github.com/yalin01/poker"
    }
  ],
  experience: [
    { type: "AI evaluation", name: "Handshake AI Solutions", description: "Independent contributor evaluating language-model responses for reasoning and consistency.", tag: "Research" },
    { type: "NLP engineering", name: "Radical AI", description: "Worked on a natural language processing pipeline and helped optimize AI models.", tag: "AI" },
    { type: "Frontend development", name: "Tianyima Information Industry", description: "Contributed to a web-based speech recognition system during a frontend internship.", tag: "Software" },
    { type: "Wearable research", name: "SPG wearable project", description: "Contributed to camera-based physiological signal processing and device testing.", tag: "Research" }
  ],
  education: [
    { mark: "JH", name: "Johns Hopkins University", degree: "M.S.E. Electrical & Computer Engineering" },
    { mark: "UC", name: "University of California, Irvine", degree: "B.S. Computer Engineering" }
  ]
};
