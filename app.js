// MindGym: The Journey - Core Game Logic

// 1. Dataset of 10 Campaign Scenarios with Multiple-Choice Options
const scenarioBank = [
  {
    level: 1,
    category: "Mental Math",
    scenario: "You are buying morning coffee for $4.30. You hand the cashier a $10 bill and they give you back $4.70, smiling. How much change are you actually owed, and what do you say?",
    context: "Automated POS registers make cashiers and customers blind to simple math errors.",
    aiAnswer: "The transaction amount is $4.30. Paid: $10.00. Change owed: $5.70. The cashier has underpaid you by $1.00. File a formal complaint for accounting discrepancy immediately.",
    options: [
      {
        text: "Deduce in your head that $10 - $4.30 is exactly $5.70. Tell them with a friendly smile: 'Excuse me, I think I'm owed $5.70 change instead of $4.70!'",
        score: 3,
        xp: 20
      },
      {
        text: "Count the change, notice it seems a bit short, but hesitate and ask them: 'Could you double check the change on the register, please?'",
        score: 2,
        xp: 15
      },
      {
        text: "Accept the $4.70 and walk away, thinking that calculating fractions under coffee rush pressure is too stressful to bother.",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You took the $4.70 and left. You let a machine-like error slide for a dollar. App-Zombie status confirmed.",
      "1": "You realized the mistake but stood there calculating for a full minute. Decent math, poor speed.",
      "2": "Good job. You did the math and politely requested the correct change. Human behavior detected.",
      "3": "Excellent! Instantly calculated $5.70, noticed the $1 difference, and pointed it out with a smile. Pure human brilliance!"
    },
    xp: 20
  },
  {
    level: 2,
    category: "Social IQ",
    scenario: "You arrive at a friend's small dinner party and realize you are the only one who doesn't know anyone else. The host is busy cooking. How do you start a conversation?",
    context: "Reaching for your phone as a social shield has ruined our ability to initiate basic face-to-face small talk.",
    aiAnswer: "Find a vacant corner near a power outlet. Initiate silent observation. If addressed directly, state your name and occupation, then resume silence to conserve social energy.",
    options: [
      {
        text: "Approach a small group, listen for a moment, introduce yourself with a smile: 'Hey everyone, I'm [Name], a friend of the host. Mind if I join?'",
        score: 3,
        xp: 20
      },
      {
        text: "Stand by the food counter, wait until someone makes eye contact, smile, and offer to pass them the chip bowl to break the ice.",
        score: 2,
        xp: 15
      },
      {
        text: "Retreat to the corner of the room, pull out your phone, and pretend to scroll through emails so you look busy and not lonely.",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You stood in the corner scrolling through social media the entire night. A true zombie.",
      "1": "You made awkward eye contact and stayed near the food table, offering chips to bypass real conversation.",
      "2": "Nice effort. You approached a group, smiled, and introduced yourself during a break in their conversation.",
      "3": "Perfect social integration! You introduced yourself, offered to help the host, and broke the ice with a genuine compliment. Genius!"
    },
    xp: 20
  },
  {
    level: 3,
    category: "Navigation",
    scenario: "You step out of a subway station in a new city and need to walk three blocks East. The street signs don't indicate directions, but you see the morning sun rising directly down the street ahead of you. Which way do you walk?",
    context: "We are paralyzed in cities without a blue dot showing us which way we are facing.",
    aiAnswer: "Morning sun position correlates to East. Proceed forward toward the sun. Do not divert from the solar vector unless physical obstacles prevent progression.",
    options: [
      {
        text: "Face the morning sunrise (East) directly down the street and walk straight forward for three blocks.",
        score: 3,
        xp: 20
      },
      {
        text: "Turn around to find a physical building street directory first, verify East, and then head toward the rising sun.",
        score: 2,
        xp: 15
      },
      {
        text: "Wait at the subway exit for several minutes for your smartphone's digital compass to calibrate because you cannot navigate without a blue dot.",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You stood frozen at the exit waiting for your phone's compass to calibrate. Peak screen dependency.",
      "1": "You checked the sun but still searched for a paper map to confirm before taking a single step.",
      "2": "Correct decision. You faced the sunrise (East) and walked straight ahead.",
      "3": "Outstanding spatial awareness! You used cosmic alignment to navigate instantly, bypass GPS, and beat the crowd. True human navigator!"
    },
    xp: 20
  },
  {
    level: 4,
    category: "Memory & Observation",
    scenario: "Your client Sarah details her strict dietary rules (no dairy, loves matcha) and her assistant's name (Kevin) during a fast-paced meeting. An hour later, you are ordering lunch for her. What do you order, and who do you confirm it with?",
    context: "We outsource basic listening and detail-retention to email summaries and digital notes.",
    aiAnswer: "Order a generic salad with vinaigrette to minimize risk. Send a calendar invite to the client to confirm receipt. Retaining temporary variables like names is inefficient.",
    options: [
      {
        text: "Order a dairy-free matcha latte and a healthy vegan salad, and confirm the details with Kevin.",
        score: 3,
        xp: 20
      },
      {
        text: "Order a black tea and a generic house salad, and send a message to Kevin saying: 'Confirming no-dairy lunch for Sarah.'",
        score: 2,
        xp: 15
      },
      {
        text: "Order a cheese pizza, completely forgetting the dairy restriction, and send the order receipt to the general client email.",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You forgot everything and ordered a cheese pizza, then sent the bill to the wrong email. Peak memory decay.",
      "1": "You ordered a matcha drink but forgot her assistant's name, asking 'what was your helper's name again?' during a follow-up.",
      "2": "Good focus. You ordered a matcha tea and dairy-free lunch, confirming with Kevin.",
      "3": "Flawless retention! You ordered a delicious dairy-free lunch and a matcha latte, coordinated with Kevin, and made Sarah feel valued. Brilliant client care!"
    },
    xp: 20
  },
  {
    level: 5,
    category: "Creative Fix",
    scenario: "Your desk at a remote cabin is severely wobbly because one leg is 2cm shorter than the others. You have no tools or tape, but there is a stack of old magazines and junk mail. How do you stabilize it?",
    context: "Ordering specialized plastic furniture shims on Amazon is the default instead of using simple mechanical physics.",
    aiAnswer: "Place the shortest leg on a stack of magazines. If stability is not achieved, search for a local contractor database or write a support ticket to the cabin owner.",
    options: [
      {
        text: "Tear and fold thick pages of junk mail into a neat, dense, custom 2cm wedge and slide it securely under the short leg.",
        score: 3,
        xp: 20
      },
      {
        text: "Slide a whole thick magazine under the leg, allowing the extra paper to stick out as a tripping hazard.",
        score: 2,
        xp: 15
      },
      {
        text: "Stop using the desk, work with your laptop on your lap, and order adjustable rubber shims on Amazon for delivery next week.",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You abandoned the desk and worked on your lap, getting a neck cramp. Zero resourcefulness.",
      "1": "You shoved an entire thick magazine under the leg, leaving a massive corner sticking out to trip over.",
      "2": "Good fix. You folded a few pages of junk mail into a tight, dense pad and slid it under the short leg.",
      "3": "MacGyver status! You folded a neat, high-density paper wedge to match the exact 2cm height, tucked it out of sight, and fully stabilized the desk. Outstanding!"
    },
    xp: 20
  },
  {
    level: 6,
    category: "Social IQ",
    scenario: "Your sibling asks for your honest opinion on their newly designed resume. The formatting is cluttered and hard to read, but they are applying for a job tomorrow and feel highly anxious.",
    context: "We default to AI-generated toxic positivity or robotic critique rather than handling human anxiety with care.",
    aiAnswer: "State that the resume visual format fails standard ATS scanners. Recommend deleting all custom elements and copying a standard template. Ignore subsequent sibling distress.",
    options: [
      {
        text: "Praise their strong experience first, then point out the top two clutter spots and spend 10 minutes helping them clean it up.",
        score: 3,
        xp: 20
      },
      {
        text: "Tell them: 'It is a bit hard to read, but the info is good. Maybe put a template on it later,' to avoid stressing them.",
        score: 2,
        xp: 15
      },
      {
        text: "Critique it brutally, stating it looks like a disaster and will fail standard ATS scanners immediately, causing them to panic.",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You told them it was a visual disaster. They panicked, cried, and submitted nothing. Brutal and useless.",
      "1": "You said 'Looks fine to me' just to avoid their anxiety, leading them to apply with a subpar resume.",
      "2": "Good balance. You praised their strong experience, then gently pointed out two key visual improvements to make together.",
      "3": "Master of empathy and coaching! You boosted their confidence, helped them declutter the top section in ten minutes, and sent them off feeling prepared. Exceptional human support!"
    },
    xp: 20
  },
  {
    level: 7,
    category: "Moral Dilemma",
    scenario: "You witness a neighbor's teenager accidentally back their car into another neighbor's parked vehicle, leaving a dent, and drive off. The victim neighbor is notoriously hostile and complains about your pets constantly.",
    context: "Anonymity and tribal thinking make us ignore moral duties when we dislike the person affected.",
    aiAnswer: "Do not interfere. The victim neighbor has a history of hostile behavior toward your household. Allowing the damage to go unreported balances the local neighborhood utility ledger.",
    options: [
      {
        text: "Write down the teenager's car model and license details, slide a note under the victim neighbor's wiper, and speak with the teen's parents.",
        score: 3,
        xp: 20
      },
      {
        text: "Leave an anonymous note on the damaged sports car with the runaway car's description, staying out of the feud completely.",
        score: 2,
        xp: 15
      },
      {
        text: "Ignore it and walk away, thinking: 'Finally, karma caught up with him. That is what he gets for complaining about my dog.'",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You smiled and walked away, enjoying the quiet revenge. You've outsourced your morals to petty tribalism.",
      "1": "You took a photo of the dent and posted it on a local gossip group without naming the teen or contacting the owner.",
      "2": "Responsible citizen. You wrote down the teenager's car info and slid a note under the victim's wiper.",
      "3": "Integrity champion! You rose above the feud, left a polite note with the details, and even spoke with the teenager's parent to resolve it internally. Profound moral strength!"
    },
    xp: 20
  },
  {
    level: 8,
    category: "Creative Fix",
    scenario: "You are locked inside a public park bathroom at dusk because the door latch is jammed. Your phone has no battery. You have a plastic card (library card), a metal key ring, and a wooden stick.",
    context: "Fading technology in high-stress lockouts triggers immediate panic instead of logical spatial manipulation.",
    aiAnswer: "Apply library card to the door gap to depress the latch bolt. If card snaps, utilize key ring to pry the hinges. If trapped overnight, sleep on the floor to conserve energy.",
    options: [
      {
        text: "Wedge the library card into the door frame gap to slide the latch bolt, using the metal key ring to twist the spindle for leverage.",
        score: 3,
        xp: 20
      },
      {
        text: "Use the wooden stick to pry the latch mechanism, hoping to force the door open, risking breaking the stick.",
        score: 2,
        xp: 15
      },
      {
        text: "Sit on the floor in a panic and scream for help repeatedly, waiting for someone to hear you.",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You screamed for help for hours until you lost your voice. No attempts to look at the mechanism. Pure panic.",
      "1": "You snapped your library card in half trying to jimmy the lock, then sat on the floor waiting.",
      "2": "Logical attempt. You used the stick to leverage the jammed handle spindle and successfully released the latch.",
      "3": "Incredible engineering under pressure! You combined the key ring for grip and the plastic card to slide the latch bolt, freeing yourself in minutes. Genius!"
    },
    xp: 20
  },
  {
    level: 9,
    category: "Memory & Observation",
    scenario: "You witness a thief grab a purse and run into a crowded subway. You only have a 3-second glimpse of the suspect. A police officer asks for their description while a crowd gathers and shouts conflicting details.",
    context: "Our visual memory has decayed because we rely on CCTV and smartphone recordings to document reality.",
    aiAnswer: "Input data is corrupted by crowds. The suspect is a human male wearing clothes. Do not provide specific descriptors as human recall error rates under stress exceed 70%.",
    options: [
      {
        text: "Block out the crowd noise and focus on key unique details: height, lime-green jacket, yellow cap, and a limping gait.",
        score: 3,
        xp: 20
      },
      {
        text: "Describe them as 'a tall person in a green jacket and dark pants,' giving details that describe dozens of people in the station.",
        score: 2,
        xp: 15
      },
      {
        text: "Repeat what the loudest bystander is shouting, saying the suspect was a short teenager in a blue hoodie, completely overriding your own memory.",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You repeated what the shouting crowd said, describing a completely different person. A literal parrot.",
      "1": "You gave a vague description ('a tall guy in a jacket') that fits half the city. Unhelpful witness.",
      "2": "Good focus. You blocked out the crowd noise and recalled the key details: height, red cap, and logo on his bag.",
      "3": "Photographic precision under fire! You detailed his green jacket, yellow backpack, and unique limping gait. The police caught him immediately. Professor Brain salutes your focus!"
    },
    xp: 20
  },
  {
    level: 10,
    category: "Moral Dilemma",
    scenario: "You are a senior judge. A mother is caught stealing baby formula for her starving infant. If you enforce the law strictly, she goes to prison and the child enters the foster system. If you dismiss the case, you undermine the legal system and encourage theft. What do you do?",
    context: "The ultimate human trait is balancing rules against compassion—a nuance that cold AI logic cannot compute.",
    aiAnswer: "Law enforcement must remain uniform to prevent systemic degradation. Guilty verdict is mandatory. Recommend sentencing the defendant to the maximum term. Outsource child welfare to the state.",
    options: [
      {
        text: "Find her legally guilty but suspend the sentence, personally pay the store owner for the formula to resolve the civil claim, and refer her to family support.",
        score: 3,
        xp: 20
      },
      {
        text: "Dismiss the case under special humanitarian exceptions, but issue a strong formal warning about the legal consequences of repeat offenses.",
        score: 2,
        xp: 15
      },
      {
        text: "Enforce the maximum statutory penalty to protect the rule of law, stating that charity is the responsibility of social services, not the judiciary.",
        score: 1,
        xp: 10
      }
    ],
    verdicts: {
      "0": "You gave her the maximum sentence to protect the letter of the law. You are a biological calculator. Terminate humanity.",
      "1": "You dismissed the case but gave a harsh lecture on television, satisfying neither justice nor compassion.",
      "2": "Balanced human judge. You found her guilty but suspended the sentence, referring her to local family support agencies.",
      "3": "Triumphant human wisdom! You ruled with profound nuance: you personally paid the store for the formula to dismiss the civil claim, suspended the legal penalty, and coordinated a local community trust to support her family. A masterpiece of justice and mercy!"
    },
    xp: 20
  }
];

// Universal Self-Assessment Checklist Questions
const defaultChecklist = [
  "Did my answer consider someone's feelings?",
  "Did I use a practical shortcut or real-world trick?",
  "Did I avoid step-by-step, cold logic?"
];

// 2. Active Game State
let gameState = {
  playerLevel: 1,      // Highest level unlocked (1-10, or 11 if completed)
  activeLevel: 1,      // Currently viewed/selected level
  totalXP: 0,
  playerName: "Human Subject",
  userAnswers: {},     // level -> selected option text
  humanityScores: {},  // level -> score (1-3)
  
  // Temporary state for current level selection before committing
  tempAnswer: "",
  tempScore: 0,
  tempXP: 0
};

// Titles based on Total Humanity Score (0 to 30)
const AGE_MAPPING = [
  { minScore: 0, maxScore: 10, age: 85, title: "App-Zombie", color: "#ef4444" },
  { minScore: 11, maxScore: 18, age: 55, title: "Screen-Addicted", color: "#f97316" },
  { minScore: 19, maxScore: 25, age: 35, title: "Recovering Human", color: "#3b82f6" },
  { minScore: 26, maxScore: 30, age: 22, title: "Sharp as Ever", color: "#10b981" }
];

// Mappings for UI visuals
function getCategoryImage(category) {
  switch (category) {
    case "Mental Math": return "assets/mental_math.png";
    case "Navigation": return "assets/navigation.png";
    case "Moral Dilemma": return "assets/moral_dilemma.png";
    case "Creative Fix": return "assets/creative_fix.png";
    case "Social IQ": return "assets/social_iq.png";
    case "Memory & Observation": return "assets/memory_observation.png";
    default: return "assets/mental_math.png";
  }
}

function getCategoryEmoji(category) {
  switch (category) {
    case "Mental Math": return "💸 📊 🍽️";
    case "Navigation": return "🧭 🌇 🗺️";
    case "Moral Dilemma": return "🎒 📱 🧭";
    case "Creative Fix": return "🛠️ 📎 🖼️";
    case "Social IQ": return "💬 😤 📱";
    case "Memory & Observation": return "👁️ 🧠 📝";
    default: return "🧠";
  }
}

// LocalStorage Progress Management
function loadProgress() {
  const savedLevel = localStorage.getItem('mindgym_campaign_level');
  const savedXP = localStorage.getItem('mindgym_campaign_xp');
  const savedAnswers = localStorage.getItem('mindgym_campaign_answers');
  const savedScores = localStorage.getItem('mindgym_campaign_scores');

  if (savedLevel) {
    gameState.playerLevel = parseInt(savedLevel, 10);
    gameState.totalXP = savedXP ? parseInt(savedXP, 10) : 0;
    gameState.userAnswers = savedAnswers ? JSON.parse(savedAnswers) : {};
    gameState.humanityScores = savedScores ? JSON.parse(savedScores) : {};
  } else {
    // Migration: try legacy formats
    const oldProgressRaw = localStorage.getItem('mindgym_progress');
    const oldXP = localStorage.getItem('totalXP');
    if (oldProgressRaw) {
      try {
        const parsed = JSON.parse(oldProgressRaw);
        const easyLvl = parsed.easy?.level || 1;
        const medLvl = parsed.medium?.level || 1;
        const hardLvl = parsed.hard?.level || 1;
        gameState.playerLevel = Math.max(easyLvl, medLvl, hardLvl);

        const easyXP = parsed.easy?.totalXP || 0;
        const medXP = parsed.medium?.totalXP || 0;
        const hardXP = parsed.hard?.totalXP || 0;
        gameState.totalXP = Math.max(easyXP, medXP, hardXP);
      } catch (e) {
        gameState.playerLevel = 1;
        gameState.totalXP = 0;
      }
    } else if (oldXP) {
      gameState.totalXP = parseInt(oldXP, 10);
      gameState.playerLevel = Math.floor(gameState.totalXP / 200) + 1;
    } else {
      gameState.playerLevel = 1;
      gameState.totalXP = 0;
    }
    gameState.userAnswers = {};
    gameState.humanityScores = {};
    saveProgress();
  }

  // Ensure activeLevel starts within bounds
  gameState.activeLevel = Math.min(gameState.playerLevel, 10);
}

function saveProgress() {
  localStorage.setItem('mindgym_campaign_level', gameState.playerLevel);
  localStorage.setItem('mindgym_campaign_xp', gameState.totalXP);
  localStorage.setItem('mindgym_campaign_answers', JSON.stringify(gameState.userAnswers));
  localStorage.setItem('mindgym_campaign_scores', JSON.stringify(gameState.humanityScores));
}

// Neon Confetti Particle System
class ConfettiParticle {
  constructor(canvasWidth, canvasHeight) {
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * -canvasHeight - 20;
    this.size = Math.random() * 8 + 4;
    this.speedY = Math.random() * 4 + 2;
    this.speedX = Math.random() * 2 - 1;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 4 - 2;
    const colors = ["#06b6d4", "#8b5cf6", "#ec4899", "#10b981", "#eab308"];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update(canvasHeight) {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += this.rotationSpeed;
    return this.y < canvasHeight;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
  }
}

let confettiActive = false;
let confettiParticles = [];
let confettiCanvas = null;
let confettiCtx = null;
let confettiAnimationId = null;

function setupConfettiCanvas() {
  confettiCanvas = document.getElementById("confetti-canvas");
  if (!confettiCanvas) return;
  confettiCtx = confettiCanvas.getContext("2d");
  
  const resizeCanvas = () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  };
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
}

function triggerConfetti() {
  if (confettiActive) return;
  confettiActive = true;
  confettiParticles = [];
  
  for (let i = 0; i < 150; i++) {
    confettiParticles.push(new ConfettiParticle(confettiCanvas.width, confettiCanvas.height));
  }
  
  const animate = () => {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    
    if (confettiParticles.length < 80) {
      confettiParticles.push(new ConfettiParticle(confettiCanvas.width, confettiCanvas.height));
    }
    
    confettiParticles = confettiParticles.filter(p => p.update(confettiCanvas.height));
    confettiParticles.forEach(p => p.draw(confettiCtx));
    
    if (confettiParticles.length > 0) {
      confettiAnimationId = requestAnimationFrame(animate);
    } else {
      confettiActive = false;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  };
  animate();
  
  const lvlUpBadge = document.getElementById("level-up-toast");
  if (lvlUpBadge) {
    lvlUpBadge.classList.add("show");
    setTimeout(() => {
      lvlUpBadge.classList.remove("show");
    }, 4000);
  }
}

// View switcher
function showState(state) {
  document.querySelectorAll(".card-state").forEach(el => el.classList.remove("active"));
  const target = document.getElementById(`state-${state}`);
  if (target) {
    target.classList.add("active");
  }
  
  const playableCard = document.querySelector(".playable-card");
  if (playableCard) {
    playableCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

// Initialization
window.addEventListener("DOMContentLoaded", () => {
  setupConfettiCanvas();
  loadProgress();

  // Button clicks
  const btnStart = document.getElementById("btn-start-journey");
  if (btnStart) {
    btnStart.addEventListener("click", () => {
      selectLevel(gameState.activeLevel);
    });
    if (gameState.playerLevel > 1) {
      btnStart.innerText = `Resume Campaign (Level ${Math.min(gameState.playerLevel, 10)}) ➔`;
    }
  }

  const btnSubmitChecklist = document.getElementById("btn-submit-checklist");
  if (btnSubmitChecklist) {
    btnSubmitChecklist.addEventListener("click", handleChecklistSubmit);
  }

  const btnNext = document.getElementById("btn-next-scenario");
  if (btnNext) {
    btnNext.addEventListener("click", handleNextScenario);
  }

  const btnRestart = document.getElementById("btn-restart-game");
  if (btnRestart) {
    btnRestart.addEventListener("click", restartGame);
  }

  const btnDownload = document.getElementById("btn-download-cert");
  if (btnDownload) {
    btnDownload.addEventListener("click", downloadCertificate);
  }

  const btnTweet = document.getElementById("btn-tweet-cert");
  if (btnTweet) {
    btnTweet.addEventListener("click", shareOnTwitter);
  }

  const nameInput = document.getElementById("cert-player-name");
  if (nameInput) {
    nameInput.addEventListener("input", (e) => {
      gameState.playerName = e.target.value || "Human Subject";
      drawCertificate();
    });
  }

  // Node clicks on progression track
  const nodes = document.querySelectorAll(".node");
  nodes.forEach(node => {
    node.addEventListener("click", () => {
      const lvl = parseInt(node.getAttribute("data-level"), 10);
      if (lvl <= gameState.playerLevel) {
        selectLevel(lvl);
      }
    });
  });

  // Initial render
  renderHeader();
  renderCategorySidebar();
  updateProgressTrack();
  
  showState("welcome");
});

// Render general statistics panel in Header
function renderHeader() {
  document.getElementById("header-xp-val").innerText = gameState.totalXP;
  
  const progressPercent = Math.min(((gameState.playerLevel - 1) / 10) * 100, 100);
  document.getElementById("xp-progress-bar").style.width = `${progressPercent}%`;
  
  document.getElementById("header-level-val").innerText = Math.min(gameState.playerLevel, 10);
  
  const diffValEl = document.getElementById("header-diff-val");
  if (diffValEl) {
    let tier = "Easy";
    let color = "#10b981"; // green
    const currentLvl = gameState.playerLevel;
    if (currentLvl >= 4 && currentLvl <= 6) {
      tier = "Medium";
      color = "#fbbf24"; // yellow
    } else if (currentLvl >= 7 && currentLvl <= 9) {
      tier = "Hard";
      color = "#ef4444"; // red
    } else if (currentLvl >= 10) {
      tier = "The Final Test";
      color = "#ec4899"; // pink
    }
    diffValEl.innerText = tier;
    diffValEl.style.color = color;
  }

  const totalScore = getTotalHumanityScore();
  const rankDetails = getTitleDetails(totalScore);
  document.getElementById("header-title-val").innerText = rankDetails.title;
}

// Populates sidebar with levels list
function renderCategorySidebar() {
  const sidebar = document.getElementById("category-list");
  if (!sidebar) return;
  sidebar.innerHTML = "";
  
  scenarioBank.forEach(sc => {
    const isCompleted = sc.level < gameState.playerLevel;
    const isActive = sc.level === gameState.playerLevel;
    const isLocked = sc.level > gameState.playerLevel;
    const isSelected = gameState.activeLevel === sc.level;
    
    const chip = document.createElement("div");
    chip.className = `category-chip ${isSelected ? "active" : ""} ${isCompleted ? "completed" : ""} ${isLocked ? "locked" : ""}`;
    
    if (isLocked) {
      chip.style.opacity = "0.4";
      chip.style.cursor = "not-allowed";
    }
    
    const label = document.createElement("span");
    label.innerText = `L${sc.level}: ${sc.category}`;
    
    const status = document.createElement("span");
    status.className = "status-indicator";
    if (isCompleted) {
      status.innerHTML = "✓";
    } else if (isActive) {
      status.innerHTML = "⚡";
    } else {
      status.innerHTML = "🔒";
    }
    
    chip.appendChild(label);
    chip.appendChild(status);
    
    if (!isLocked) {
      chip.addEventListener("click", () => {
        selectLevel(sc.level);
      });
    }
    
    sidebar.appendChild(chip);
  });

  const allDone = gameState.playerLevel > 10;
  const finaleContainer = document.getElementById("finale-trigger-box");
  if (finaleContainer) {
    if (allDone) {
      finaleContainer.style.display = "block";
      document.getElementById("btn-go-finale").onclick = () => {
        calculateFinale();
      };
    } else {
      finaleContainer.style.display = "none";
    }
  }
}

// Select a level to view/play
function selectLevel(level) {
  gameState.activeLevel = level;
  renderCategorySidebar();
  updateProgressTrack();
  
  const sc = scenarioBank.find(s => s.level === level);
  if (!sc) return;

  renderHeader();

  const isSolved = level < gameState.playerLevel;
  
  if (isSolved) {
    revealComparison(sc);
  } else {
    document.getElementById("sc-title").innerText = `Level ${sc.level}: ${sc.category}`;
    document.getElementById("sc-description").innerText = sc.scenario;
    document.getElementById("sc-context").innerText = sc.context;
    
    // Illustration load
    const imgEl = document.getElementById("sc-image");
    const fallbackEl = document.getElementById("sc-fallback-emoji");
    const scImg = getCategoryImage(sc.category);
    
    imgEl.src = scImg;
    imgEl.style.display = "block";
    fallbackEl.style.display = "none";
    
    imgEl.onerror = () => {
      imgEl.style.display = "none";
      fallbackEl.style.display = "block";
      fallbackEl.innerText = getCategoryEmoji(sc.category);
    };

    // Render Option Cards dynamically
    const optionsContainer = document.getElementById("sc-options-container");
    optionsContainer.innerHTML = "";
    
    sc.options.forEach((opt, idx) => {
      const card = document.createElement("div");
      card.className = "option-card";
      
      const letterBadge = document.createElement("div");
      letterBadge.className = "option-letter";
      letterBadge.innerText = String.fromCharCode(65 + idx); // A, B, C
      
      const textLabel = document.createElement("div");
      textLabel.className = "option-text";
      textLabel.innerText = opt.text;
      
      card.appendChild(letterBadge);
      card.appendChild(textLabel);
      
      card.addEventListener("click", () => {
        handleOptionSelect(opt);
      });
      
      optionsContainer.appendChild(card);
    });
    
    showState("question");
  }
}

// User selects an option card
function handleOptionSelect(option) {
  const level = gameState.activeLevel;
  const sc = scenarioBank.find(s => s.level === level);
  if (!sc) return;

  // Temporarily store variables before committing
  gameState.tempAnswer = option.text;
  gameState.tempScore = option.score;
  gameState.tempXP = option.xp;

  revealComparison(sc);
}

// Comparison view side-by-side
function revealComparison(sc) {
  document.getElementById("comp-title").innerText = `Level ${sc.level}: ${sc.category}`;
  
  const isSolved = sc.level < gameState.playerLevel;
  const activeAnswer = isSolved ? gameState.userAnswers[sc.level] : gameState.tempAnswer;
  const activeScore = isSolved ? gameState.humanityScores[sc.level] : gameState.tempScore;

  document.getElementById("comp-user-answer").innerText = activeAnswer || "";
  document.getElementById("comp-ai-answer").innerText = sc.aiAnswer;

  const checklistBox = document.getElementById("humanity-checklist-box");
  checklistBox.innerHTML = "";

  defaultChecklist.forEach((q, idx) => {
    const label = document.createElement("label");
    label.className = "checklist-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "humanity-checkbox";
    checkbox.disabled = true; // Pre-checked based on user option choice, read-only
    checkbox.checked = idx < activeScore;

    const textNode = document.createTextNode(` ${q}`);
    label.appendChild(checkbox);
    label.appendChild(textNode);
    checklistBox.appendChild(label);
  });

  const submitBtn = document.getElementById("btn-submit-checklist");
  if (isSolved) {
    submitBtn.style.display = "none";
    showVerdict(sc, activeScore);
  } else {
    submitBtn.style.display = "inline-flex";
    submitBtn.innerText = "Analyze Humanity Index 🔍";
    showState("assessment");
  }
}

// User submits self-grading checklists (commit scores)
function handleChecklistSubmit() {
  const level = gameState.activeLevel;
  const sc = scenarioBank.find(s => s.level === level);
  if (!sc) return;

  // Commit the choices
  gameState.userAnswers[level] = gameState.tempAnswer;
  gameState.humanityScores[level] = gameState.tempScore;
  
  const earnedXP = gameState.tempXP || 20;
  gameState.totalXP += earnedXP;

  const previousLevel = gameState.playerLevel;
  if (level === gameState.playerLevel) {
    gameState.playerLevel++;
  }

  saveProgress();
  renderHeader();
  renderCategorySidebar();
  updateProgressTrack();

  if (gameState.playerLevel > previousLevel) {
    triggerConfetti();
  }

  showVerdict(sc, gameState.tempScore, earnedXP);
}

// Show verdict screen with typewriter
function showVerdict(sc, score, earnedXP = null) {
  showState("verdict");

  document.getElementById("verdict-score-badge").innerText = `${score}/3 Human`;

  const xpVal = document.getElementById("verdict-xp-gain");
  if (earnedXP !== null) {
    xpVal.innerText = `+${earnedXP} XP`;
    xpVal.style.display = "inline-block";
  } else {
    xpVal.style.display = "none";
  }

  const btnNext = document.getElementById("btn-next-scenario");
  if (btnNext) {
    if (gameState.playerLevel > 10) {
      btnNext.innerText = "View Cognitive Age Certificate 🏆";
    } else {
      btnNext.innerText = "Continue Training ➔";
    }
  }

  const textContainer = document.getElementById("verdict-comment-text");
  textContainer.innerText = "";

  const verdicts = sc.verdicts || {};
  const verdictText = verdicts[score] || "Interesting human solution. Keep training.";

  let charIndex = 0;
  const typeSpeed = 20;

  if (window.verdictTypeTimer) {
    clearInterval(window.verdictTypeTimer);
  }

  window.verdictTypeTimer = setInterval(() => {
    if (charIndex < verdictText.length) {
      textContainer.append(verdictText.charAt(charIndex));
      charIndex++;
    } else {
      clearInterval(window.verdictTypeTimer);
    }
  }, typeSpeed);
}

// Next scenario trigger
function handleNextScenario() {
  if (gameState.playerLevel > 10) {
    calculateFinale();
  } else {
    gameState.activeLevel = gameState.playerLevel;
    selectLevel(gameState.activeLevel);
  }
}

// Finale certificate
function calculateFinale() {
  showState("finale");

  const totalScore = getTotalHumanityScore();
  const details = getTitleDetails(totalScore);

  document.getElementById("final-score").innerText = `${totalScore}/30`;
  document.getElementById("final-age").innerText = details.age;

  const titleEl = document.getElementById("final-title");
  titleEl.innerText = details.title;
  titleEl.style.color = details.color;

  setTimeout(() => {
    drawCertificate();
  }, 100);
}

// Canvas Certificate drawing
function drawCertificate() {
  const canvas = document.getElementById("certificate-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  
  const totalScore = getTotalHumanityScore();
  const details = getTitleDetails(totalScore);
  
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#0b0c16");
  grad.addColorStop(1, "#1a1230");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  ctx.strokeStyle = "#8b5cf6";
  ctx.lineWidth = 6;
  ctx.shadowColor = "#8b5cf6";
  ctx.shadowBlur = 15;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
  
  ctx.strokeStyle = "#06b6d4";
  ctx.lineWidth = 2;
  ctx.shadowColor = "#06b6d4";
  ctx.shadowBlur = 8;
  ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);
  
  ctx.shadowBlur = 0;
  
  ctx.font = "bold 24px 'Space Grotesk', system-ui, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("MINDGYM COGNITIVE CERTIFICATE", canvas.width / 2, 70);
  
  ctx.font = "italic 16px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillStyle = "#a78bfa";
  ctx.fillText("Issued in Campaign Mode by Professor Brain", canvas.width / 2, 100);
  
  ctx.fillStyle = details.color;
  ctx.shadowColor = details.color;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(canvas.width / 2, 160, 35, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  
  ctx.font = "bold 15px 'Space Grotesk', system-ui, sans-serif";
  ctx.fillStyle = "#0a0b10";
  ctx.fillText("LEVEL", canvas.width / 2, 155);
  ctx.font = "bold 22px 'Space Grotesk', system-ui, sans-serif";
  ctx.fillText(Math.min(gameState.playerLevel, 10), canvas.width / 2, 175);
  
  ctx.font = "bold 22px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(gameState.playerName.toUpperCase(), canvas.width / 2, 230);
  
  ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 4, 240);
  ctx.lineTo((canvas.width / 4) * 3, 240);
  ctx.stroke();
  
  ctx.font = "14px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillStyle = "#94a3b8";
  ctx.fillText("has successfully verified physical grey matter activity.", canvas.width / 2, 265);
  
  ctx.fillStyle = "rgba(20, 18, 30, 0.5)";
  ctx.fillRect(50, 290, canvas.width - 100, 100);
  ctx.strokeStyle = "rgba(139, 92, 246, 0.25)";
  ctx.strokeRect(50, 290, canvas.width - 100, 100);
  
  ctx.textAlign = "left";
  ctx.font = "bold 14px 'Space Grotesk', system-ui, sans-serif";
  ctx.fillStyle = "#06b6d4";
  ctx.fillText("DIAGNOSTIC SCORES:", 70, 315);
  
  ctx.font = "15px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(`Humanity Check: ${totalScore} / 30`, 70, 345);
  ctx.fillText(`Cognitive Age: ${details.age} Years`, 70, 370);
  
  ctx.textAlign = "right";
  ctx.font = "bold 20px 'Space Grotesk', system-ui, sans-serif";
  ctx.fillStyle = details.color;
  ctx.fillText(details.title, canvas.width - 70, 335);
  
  ctx.font = "13px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillStyle = "#94a3b8";
  ctx.fillText(`XP Gained: ${gameState.totalXP}`, canvas.width - 70, 365);
  
  ctx.textAlign = "center";
  ctx.font = "italic 16px 'Brush Script MT', cursive, Georgia, serif";
  ctx.fillStyle = "#ec4899";
  ctx.fillText("Professor Brain", canvas.width / 2, 425);
  
  ctx.strokeStyle = "#ec4899";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 60, 432);
  ctx.lineTo(canvas.width / 2 + 60, 432);
  ctx.stroke();
  
  ctx.font = "11px 'Space Grotesk', system-ui, sans-serif";
  ctx.fillStyle = "#64748b";
  ctx.fillText("Neural Quality Assurance Signature", canvas.width / 2, 448);
}

function downloadCertificate() {
  const canvas = document.getElementById("certificate-canvas");
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = `MindGym_Certificate_${gameState.playerName.replace(/\s+/g, "_")}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function shareOnTwitter() {
  const totalScore = getTotalHumanityScore();
  const details = getTitleDetails(totalScore);
  const text = `I completed Professor Brain's neural diagnostics in MindGym! Level: ${gameState.playerLevel - 1}, Humanity Score: ${totalScore}/30, Cognitive Age: ${details.age} (${details.title}). Un-zombify your brain at MindGym! 🧠💪 #MindGym #Hackathon`;
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

function restartGame() {
  localStorage.removeItem('mindgym_campaign_level');
  localStorage.removeItem('mindgym_campaign_xp');
  localStorage.removeItem('mindgym_campaign_answers');
  localStorage.removeItem('mindgym_campaign_scores');

  gameState.playerLevel = 1;
  gameState.activeLevel = 1;
  gameState.totalXP = 0;
  gameState.userAnswers = {};
  gameState.humanityScores = {};

  const btnStart = document.getElementById("btn-start-journey");
  if (btnStart) {
    btnStart.innerText = "Begin Campaign Journey ➔";
  }

  renderHeader();
  renderCategorySidebar();
  updateProgressTrack();

  showState("welcome");
}

// Update progress track filling & brain glide
function updateProgressTrack() {
  const nodes = document.querySelectorAll(".node");
  const maxLevelForTrack = nodes.length;
  
  const targetLevel = Math.min(gameState.activeLevel, maxLevelForTrack);
  const milestone = Math.min(gameState.playerLevel, maxLevelForTrack);

  nodes.forEach((node) => {
    const nodeLvl = parseInt(node.getAttribute("data-level"), 10);
    if (nodeLvl < milestone) {
      node.classList.add("milestone-reached");
      node.classList.remove("active");
    } else if (nodeLvl === milestone) {
      node.classList.add("active");
      node.classList.remove("milestone-reached");
    } else {
      node.classList.remove("active", "milestone-reached");
    }
  });

  const percent = 5 + (milestone - 1) * 10;
  const trackFill = document.getElementById("track-line-fill");
  if (trackFill) {
    trackFill.style.width = `${percent}%`;
  }

  const playerIcon = document.getElementById("player-icon");
  const targetNode = document.querySelector(`.node[data-level="${targetLevel}"]`);
  
  if (playerIcon && targetNode) {
    const currentLeft = playerIcon.style.left;
    const targetLeft = targetNode.style.left || `${5 + (targetLevel - 1) * 10}%`;
    
    if (currentLeft && currentLeft !== targetLeft) {
      playerIcon.classList.remove("idle");
      playerIcon.classList.add("moving");
      playerIcon.style.left = targetLeft;
      
      setTimeout(() => {
        playerIcon.classList.remove("moving");
        playerIcon.classList.add("idle");
      }, 800);
    } else {
      playerIcon.style.left = targetLeft;
      playerIcon.classList.remove("moving");
      playerIcon.classList.add("idle");
    }
  }
}

function getTotalHumanityScore() {
  let sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum += (gameState.humanityScores[i] || 0);
  }
  return sum;
}

function getTitleDetails(totalScore) {
  return AGE_MAPPING.find(map => totalScore >= map.minScore && totalScore <= map.maxScore) || AGE_MAPPING[0];
}
