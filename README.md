# Connect 4
(React + TypeScript + Vite) <br/> <br/>

> This project  was created to play connect four against another human or various AI difficulties [WIP] <br/>
> [Live - Connect 4](https://connect-4.ryan-brock.com/)

![preview](/screenshots/main.png)

---

## Table of Contents

- [What's My Purpose?](#whats-my-purpose)
- [How to Use](#how-to-use)
- [Technologies](#technologies)
- [Getting Started (Local Setup)](#getting-started-local-setup)
  - [Run Locally](#run-locally)
  - [Test](#test)
  - [GitHub Actions](#github-actions)
  - [Build](#build)
  - [Deploy](#deploy)
- [How to Contribute](#how-to-contribute)

---

## What's My Purpose?

This is a client side single-page react frontend created to play Connect 4 against another human or various AI difficulties [WIP]. I've enjoyed Connect 4 since high school, where a particular teacher (and football coach) was very good and I had to rise to the occasion as competition. I created this application in the Summer of 2025 when I was unemployed (laid off).  

---

## How to Use

- `Select Color` - Yellow is selected by default
- `Select Player 2`
  - Human
  - AI - Easy -> 20% chance to block threat (win), 80% random (of available moves)
  - AI - Medium -> First look for winning move. Then 80% chance to block threat (win). Last is to find a strategic move and if that doesn't work the fallback is a random move
  - AI - Hard -> First look for winning move. Then block all threats (wins). Find safe moves (that don't give Player 1 a chance to win). Find harder strategic moves from that set and if all fail, fallback to a random move
  - AI - Iterative -> This version learns as you play. It tracks recent game outcomes and winning patterns (saved in your browser's local storage), gradually tuning its move weights toward AI - Hard-level play.
- `Place Piece` - Select column to lay piece

<br/><br/>
Other Actions
  - `Clear Board` - Can only be done after a game is started and is used to reset or restart a Connect 4 game

Screenshots:
![game started](/screenshots/game-started.png)
![game ended](/screenshots/game-over.png)

---

## Technologies

- Framework: `React 19`
- Language: `TypeScript 6`
- Build: `Vite 8`
- Styles: `Tailwind CSS 4`
- Testing: `Vitest 5`
- Runtime: `Node 24`
- Deployment: `GitHub Pages`

---

## Getting Started (Local Setup)

- Install [Node](https://nodejs.org/en) 24 (the version CI uses)
- Clone the [repo](https://github.com/rbrock44/connect-4)

### Run Locally

```
npm install
npm run dev
```

Opens at `http://localhost:5173`.

### Test

```
npm test
```

Unit tests run with Vitest.

### GitHub Actions

- `deploy.yml`
    - Trigger: push to `master`
    - Steps: installs dependencies, runs unit tests (`npm test`), builds with `npm run deploy`, adds the `CNAME`, publishes `dist` to GitHub Pages

### Build

```
npm run build
```

Output goes to `dist/`.

### Deploy

Pushing to `master` deploys through GitHub Actions. `npm run prod` builds and publishes from your machine with `gh-pages`, but CI is the normal path.

---

## How to Contribute

Found a typo or a small, obvious fix? Open a PR directly.
Want to change behavior or add something bigger? Open an issue first so we can talk it through before you put in the work.
