/* ==========================================================================
   DRIFT — Results Page: Canvas Radar Chart, Confetti, and Page Bootstrap
   No charting libraries — every pixel here is plain Canvas 2D API.
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. SPECIALISATION CONTENT — copy, imagery, and next steps per category
   -------------------------------------------------------------------------- */
const SPECIALISATIONS = {
  lowLevel: {
    name: 'Low-Level Programming',
    colorVar: '--color-lowlevel',
    patternVar: '--pattern-lowlevel',
    image: 'assets/images/spec-lowlevel.jpg',
    description: [
      "Low-Level Programming is for people who want to know exactly what the machine is doing underneath everything else. You'll work close to hardware, including memory, registers, operating systems, and compilers, building the foundations every other layer depends on.",
      'Expect a specialisation built on precision: reading assembly, chasing race conditions, and caring about every wasted cycle.'
    ],
    nextSteps: [
      { title: 'Learn C fundamentals', desc: 'Start with memory management, pointers, and how data moves at the hardware level.' },
      { title: 'Explore operating systems', desc: 'Understand how processes, threads, and scheduling work under the hood.' },
      { title: 'Build something embedded', desc: 'Pick a microcontroller project and write code that talks directly to hardware.' }
    ],
    careers: ['Embedded Systems Engineer', 'Firmware Engineer', 'Kernel Developer', 'Compiler Engineer', 'Performance Engineer'],
    languages: ['C', 'C++', 'Rust', 'Assembly'],
    tools: ['GDB', 'Valgrind', 'QEMU', 'Make/CMake'],
    laptop: "Nothing exotic needed: a mid-range CPU and 16GB of RAM handles compiling and a VM comfortably. Linux (native or dual-boot) makes this track noticeably smoother than Windows alone.",
    youtube: ['Low Level Learning', 'Ben Eater', 'CS50']
  },
  arVr: {
    name: 'AR/VR',
    colorVar: '--color-arvr',
    patternVar: '--pattern-arvr',
    image: 'assets/images/spec-arvr.jpg',
    description: [
      "AR/VR sits at the intersection of software and the physical world. You'll build spatial experiences such as 3D environments, interaction models, and presence, where the interface disappears and the experience takes over.",
      'Expect a mix of graphics programming, human-computer interaction, and a genuine fascination with making digital things feel real.'
    ],
    nextSteps: [
      { title: 'Get into Unity', desc: 'Start with Unity basics, scene building, and understanding the 3D coordinate system.' },
      { title: 'Study interaction design', desc: 'Learn how users navigate and manipulate objects in spatial environments.' },
      { title: 'Build a walkable space', desc: 'Create a simple VR environment someone can move through and interact with.' }
    ],
    careers: ['AR/VR Developer', 'Graphics Programmer', 'Spatial Computing Engineer', 'Game Engine Developer', '3D Interaction Designer'],
    languages: ['C#', 'C++', 'Swift'],
    tools: ['Unity', 'Unreal Engine', 'Blender', 'ARKit/ARCore'],
    laptop: "This is the one track where hardware really matters: a dedicated GPU (even an entry-level one) makes engine work and testing far less painful. 16GB RAM minimum, 32GB if you can manage it.",
    youtube: ['Valem', 'Dilmer Valecillos', 'Brackeys']
  },
  fullStack: {
    name: 'Full-Stack Web Dev',
    colorVar: '--color-fullstack',
    patternVar: '--pattern-fullstack',
    image: 'assets/images/spec-fullstack.jpg',
    description: [
      "Full-Stack Web Dev is for people who want to see their work in front of real users, fast. You'll move across the whole stack, from interfaces and APIs to databases and deployment, shipping features people actually touch.",
      'Expect fast iteration, broad tooling, and the satisfaction of a live URL.'
    ],
    nextSteps: [
      { title: 'Strengthen your frontend', desc: 'Get confident with HTML, CSS, and vanilla JavaScript before adding frameworks.' },
      { title: 'Pick up a backend', desc: 'Learn Node.js or Python Flask, connect to a database, build an API.' },
      { title: 'Ship something live', desc: 'Deploy a project to a real URL. Nothing teaches full-stack like a live application.' }
    ],
    careers: ['Full-Stack Developer', 'Frontend Engineer', 'Backend Engineer', 'Product Engineer', 'Web Application Developer'],
    languages: ['JavaScript', 'TypeScript', 'Python', 'SQL'],
    tools: ['VS Code', 'React', 'Node.js', 'Git/GitHub'],
    laptop: "Nearly any modern laptop works here: 8-16GB RAM and an SSD is enough for a browser, an editor, and a local dev server. This track is genuinely hardware-agnostic.",
    youtube: ['Traversy Media', 'Fireship', 'The Net Ninja']
  },
  ml: {
    name: 'Machine Learning',
    colorVar: '--color-ml',
    patternVar: '--pattern-ml',
    image: 'assets/images/spec-ml.jpg',
    description: [
      "Machine Learning is for people who'd rather teach a system than instruct it line by line. You'll work with data, models, and evaluation, building things that improve as they see more examples.",
      'Expect a specialisation built on experimentation: forming a hypothesis, testing it against data, and being comfortable being wrong along the way.'
    ],
    nextSteps: [
      { title: 'Master your Python', desc: 'Get fluent with pandas, NumPy, and matplotlib before touching models.' },
      { title: 'Learn the fundamentals', desc: 'Understand regression, classification, training, and evaluation metrics.' },
      { title: 'Train a real model', desc: 'Pick a dataset, build a pipeline, evaluate results. Start small and iterate.' }
    ],
    careers: ['Machine Learning Engineer', 'Data Scientist', 'AI Research Engineer', 'MLOps Engineer', 'Applied Scientist'],
    languages: ['Python', 'R', 'SQL'],
    tools: ['NumPy/pandas', 'scikit-learn', 'PyTorch', 'Jupyter'],
    laptop: "A GPU helps for training but isn't required to start: most coursework and small projects run fine on CPU, or offload to free cloud notebooks (Colab, Kaggle) when you need more power. 16GB RAM is the more useful upgrade.",
    youtube: ['StatQuest with Josh Starmer', '3Blue1Brown', 'sentdex']
  }
};

const CATEGORY_LABELS = ['lowLevel', 'arVr', 'fullStack', 'ml'];
const CATEGORY_SHORT_LABELS = { lowLevel: 'Low-Level', arVr: 'AR/VR', fullStack: 'Full-Stack', ml: 'ML' };
const CATEGORY_VAR_SUFFIX = { lowLevel: 'lowlevel', arVr: 'arvr', fullStack: 'fullstack', ml: 'ml' };

/* --------------------------------------------------------------------------
   2. RADAR CHART — 320x320 canvas
   -------------------------------------------------------------------------- */
function drawRadar(ctx, scores, specialisationColor, progress) {
  const cx = 160, cy = 160, radius = 120;
  const maxScore = Math.max(...Object.values(scores)) || 1;
  const angles = CATEGORY_LABELS.map((_, i) => (Math.PI * 2 * i / 4) - Math.PI / 2);
  const gridColor = '#e5e5e5';

  ctx.clearRect(0, 0, 320, 320);

  // Grid lines (3 concentric levels: 33%, 66%, 100%)
  [0.33, 0.66, 1.0].forEach(level => {
    ctx.beginPath();
    angles.forEach((angle, i) => {
      const x = cx + Math.cos(angle) * radius * level;
      const y = cy + Math.sin(angle) * radius * level;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  });

  // Axes
  angles.forEach(angle => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  });

  // Score polygon — scaled by `progress` (0 to 1) for the draw-in animation
  ctx.beginPath();
  CATEGORY_LABELS.forEach((cat, i) => {
    const value = (scores[cat] / maxScore) * progress;
    const x = cx + Math.cos(angles[i]) * radius * value;
    const y = cy + Math.sin(angles[i]) * radius * value;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = specialisationColor + '33'; // ~20% opacity
  ctx.fill();
  ctx.strokeStyle = specialisationColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Data points
  CATEGORY_LABELS.forEach((cat, i) => {
    const value = (scores[cat] / maxScore) * progress;
    const x = cx + Math.cos(angles[i]) * radius * value;
    const y = cy + Math.sin(angles[i]) * radius * value;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = specialisationColor;
    ctx.fill();
  });
}

// Animates the polygon growing from the center over ~1s (requestAnimationFrame)
function animateRadarIn(ctx, scores, specialisationColor) {
  const duration = 1000;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    drawRadar(ctx, scores, specialisationColor, progress);
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Axis labels live outside the canvas as absolutely-positioned spans, placed
// with the same trig used to draw the axes so they always line up.
function placeAxisLabels(wrapEl) {
  const angles = CATEGORY_LABELS.map((_, i) => (Math.PI * 2 * i / 4) - Math.PI / 2);
  const labelRadiusPct = 46;

  CATEGORY_LABELS.forEach((cat, i) => {
    const span = document.createElement('span');
    span.className = 'radar-axis-label';
    span.textContent = CATEGORY_SHORT_LABELS[cat];

    const leftPct = 50 + Math.cos(angles[i]) * labelRadiusPct;
    const topPct = 50 + Math.sin(angles[i]) * labelRadiusPct;
    span.style.left = `${leftPct}%`;
    span.style.top = `${topPct}%`;
    span.style.transform = 'translate(-50%, -50%)';

    wrapEl.appendChild(span);
  });
}

/* --------------------------------------------------------------------------
   3. CONFETTI — contained to the chart canvas, not a full-viewport burst
   -------------------------------------------------------------------------- */
function launchConfetti(canvas, specialisationColor) {
  const size = canvas.clientWidth || 320;
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');
  const colors = [specialisationColor, '#c2410c', '#d4a574'];
  const particles = [];

  for (let i = 0; i < 35; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * (canvas.width * 0.4),
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 5,
      vy: -Math.random() * 8 - 3,
      w: 3 + Math.random() * 3,
      h: Math.random() > 0.5 ? 6 : 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      opacity: 1
    });
  }

  let frame = 0;
  const maxFrames = 150; // 2.5s at 60fps

  function animate() {
    if (frame >= maxFrames) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x += p.vx;
      p.vy += 0.25; // gravity
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.opacity = 1 - (frame / maxFrames);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    frame++;
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

/* --------------------------------------------------------------------------
   3b. RATIONALE — a plain-language sentence explaining the match, generated
   from the actual score spread rather than a fixed line per specialisation
   -------------------------------------------------------------------------- */
function buildRationale(scores, winner) {
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [, winnerScore] = ranked[0];
  const [runnerUpKey, runnerUpScore] = ranked[1];
  const winnerName = SPECIALISATIONS[winner].name;
  const runnerUpName = SPECIALISATIONS[runnerUpKey].name;

  const lead = winnerScore > 0 ? (winnerScore - runnerUpScore) / winnerScore : 0;

  if (lead > 0.4) {
    return `${winnerName} was your clear standout: your answers leaned this way far more than toward anything else, especially compared with ${runnerUpName}.`;
  }
  if (lead > 0.15) {
    return `${winnerName} came out ahead, with ${runnerUpName} as your next-strongest signal. Worth exploring both.`;
  }
  return `This one was close. ${winnerName} narrowly edged out ${runnerUpName}, so trust your gut as much as this result.`;
}

/* --------------------------------------------------------------------------
   4. PAGE BOOTSTRAP
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const raw = localStorage.getItem('driftResult');

  // No quiz result on record — send the student back to take it rather than
  // showing an empty results page.
  if (!raw) {
    window.location.href = 'quiz.html';
    return;
  }

  const result = JSON.parse(raw);
  const spec = SPECIALISATIONS[result.winner];
  const rootStyles = getComputedStyle(document.documentElement);
  const specColor = rootStyles.getPropertyValue(spec.colorVar).trim();

  // Header
  const headerBg = document.getElementById('results-header-bg');
  headerBg.src = spec.image;
  headerBg.alt = `${spec.name} workspace`;
  document.getElementById('results-title').textContent = spec.name;
  document.getElementById('results-header-pattern').style.backgroundImage = `var(${spec.patternVar})`;
  document.getElementById('results-title-dot').style.background = specColor;

  // Description
  const descSection = document.getElementById('results-description');
  spec.description.slice(0, 1).forEach(paragraph => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    descSection.appendChild(p);
  });

  // Radar chart
  const canvas = document.getElementById('radar');
  const ctx = canvas.getContext('2d');
  animateRadarIn(ctx, result.scores, specColor);
  placeAxisLabels(document.getElementById('radar-wrap'));

  // Score breakdown row: one dot + label + percentage per category
  const total = Object.values(result.scores).reduce((sum, v) => sum + v, 0) || 1;
  const breakdown = document.getElementById('score-breakdown');
  CATEGORY_LABELS.forEach(cat => {
    const pct = Math.round((result.scores[cat] / total) * 100);
    const catColor = rootStyles.getPropertyValue(`--color-${CATEGORY_VAR_SUFFIX[cat]}`).trim();

    const item = document.createElement('div');
    item.className = 'score-item';
    item.innerHTML = `
      <span class="score-dot"></span>
      <span class="score-label">${CATEGORY_SHORT_LABELS[cat]}</span>
      <span class="score-value">${pct}%</span>
    `;
    item.querySelector('.score-dot').style.background = catColor;
    breakdown.appendChild(item);
  });

  // Why this fits, and the careers it leads to
  document.getElementById('careers-rationale').textContent = buildRationale(result.scores, result.winner);
  const chipsWrap = document.getElementById('careers-chips');
  spec.careers.forEach(title => {
    const chip = document.createElement('span');
    chip.className = 'career-chip';
    chip.style.setProperty('--dot-color', specColor);
    chip.textContent = title;
    chipsWrap.appendChild(chip);
  });

  // Gear up: languages, tools, laptop guidance, YouTube channels
  const languagesWrap = document.getElementById('languages-chips');
  spec.languages.forEach(lang => {
    const chip = document.createElement('span');
    chip.className = 'career-chip';
    chip.style.setProperty('--dot-color', specColor);
    chip.textContent = lang;
    languagesWrap.appendChild(chip);
  });

  const toolsWrap = document.getElementById('tools-chips');
  spec.tools.forEach(tool => {
    const chip = document.createElement('span');
    chip.className = 'career-chip';
    chip.style.setProperty('--dot-color', specColor);
    chip.textContent = tool;
    toolsWrap.appendChild(chip);
  });

  document.getElementById('laptop-advice').textContent = spec.laptop;

  const youtubeList = document.getElementById('youtube-list');
  youtubeList.style.setProperty('--dot-color', specColor);
  spec.youtube.forEach(channel => {
    const li = document.createElement('li');
    li.textContent = channel;
    youtubeList.appendChild(li);
  });

  // Next steps — each card carries a "Step N" eyebrow
  const grid = document.getElementById('next-steps-grid');
  spec.nextSteps.forEach((step, i) => {
    const card = document.createElement('div');
    card.className = 'next-step-card';
    card.style.setProperty('--dot-color', specColor);
    card.innerHTML = `<span class="next-step-eyebrow">Step ${i + 1}</span><h3>${step.title}</h3><p>${step.desc}</p>`;
    grid.appendChild(card);
  });

  // Confetti, once, on load, contained to the chart canvas
  launchConfetti(document.getElementById('confetti'), specColor);
});
