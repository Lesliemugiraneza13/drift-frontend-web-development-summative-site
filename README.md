# Drift — BSE Specialisation Advisor

An interactive web application that helps incoming BSc Software Engineering students figure out which specialisation — Low-Level Programming, AR/VR, Full-Stack Web Development, or Machine Learning — actually fits how they think and work. Built for the Frontend Web Development module at ALCHE.

## Live site

https://lesliemugiraneza13.github.io/drift-frontend-web-development-summative-site/

## Video walkthrough

- [Site walkthrough](https://drive.google.com/file/d/1b-2hmLd7vl2__RS95b13iaaQyxllOelW/view?usp=sharing) — feature demo of all four pages
- [Code walkthrough](https://drive.google.com/file/d/1p9Tz1dV3j8P9-2E99045XiAvOFL1JYPV/view?usp=sharing) — validation logic, DOM updates, canvas rendering, timer implementation

## Features

- Landing page with a real-time validated account creation modal
- 10-question interactive quiz: standard multiple-choice, an image hotspot question, and an audio question (a real NASA Apollo 13 mission-control recording) with custom play/pause/replay controls
- Countdown timer with warning and critical visual states, and full timeout handling
- Multi-category scoring engine with speed and streak multipliers
- Results page with a hand-drawn Canvas radar chart and a confetti animation, both built directly on the 2D context — no charting library
- Contact page with an inline-validated feedback form
- Dark/light theme and English/French translation, both persisted across visits
- Quiz progress survives a page reload and resumes on the same question, timer included

## Built with

Vanilla HTML5, CSS3, and JavaScript (ES6+). No frameworks, no external libraries, no build step.

## Running locally

```
python3 -m http.server 8743
```

Then open `http://localhost:8743`.

## Author

Leslie Mugiraneza — BSc Software Engineering, African Leadership College of Higher Education
