# THE OBSERVER

**[Run the interactive demo ↗](https://myriamlmiii.github.io/myriamlmiii/#observer)** · [Experiment index](https://github.com/myriamlmiii/myriamlmiii/blob/main/PROJECTS.md)

When does a particle swarm become harder to predict? Replay deterministic initial conditions using the project’s physics step. The entropy score describes the spread of final speeds across 24 bins. It is normalized by the maximum possible bin entropy.

> Science begins when reality becomes compressible.
>
> [Open the simulation](https://the-observer.pages.dev/observe) · [Read the method](https://the-observer.pages.dev/method) · [Explore the physics](lib/physics.js)

A cinematic computational science project where a synthetic observer attempts to rediscover the laws of reality through entropy analysis, causal inference, prediction dynamics, and symbolic structure inside simulated universes.

---

## Check the physics

Run `node --test test/simulation.test.mjs` with Node.js 22.12 or newer. The [six tests](test/simulation.test.mjs) cover entropy bounds, replay, attraction, immutability, wall reflection and coincident bodies. They use the simulation modules directly.

## Overview

The Observer explores a speculative question at the intersection of artificial intelligence, computational physics, information theory, and philosophy of science:

**Can an intelligent system infer the existence of scientific laws purely from observation?**

Inside synthetic universes, an artificial observer has no prior equations, no symbolic physics, and no predefined understanding of reality.

It only perceives:

* motion
* trajectories
* entropy
* causality
* energy transfer
* prediction error
* emergent structure

From observation alone, it attempts to determine:

* whether reality is predictable
* whether stable laws can emerge
* whether science itself is possible
* whether intelligence requires compressible universes

---

## Core Concepts

### Entropy

The observer estimates uncertainty inside the universe and measures how rapidly prediction collapses.

```math
H(X) = -\sum p(x) \log_2 p(x)
```

---

### Compressibility

The system estimates whether reality can be reduced into reusable symbolic structure.

```math
K(x) << |x|
```

---

### Prediction Horizon

The observer continuously predicts future trajectories and measures divergence.

```math
\delta x(t) \approx e^{\lambda t}
```

---

### Emergent Law Discovery

The observer attempts to infer:

* invariants
* causal structures
* bounded dynamical regimes
* symmetry candidates
* compressible patterns

without being explicitly programmed with physics.

---

## Features

### Cinematic Observation Field

* Real-time synthetic universe simulation
* Dynamic particle interactions
* Orbit trails
* Entropy heatmaps
* Prediction vectors
* Spacetime deformation overlays
* Interactive perturbations
* Black hole singularities
* Observer scan pulses

---

### Observer Cognition Engine

The observer continuously generates evolving hypotheses about reality:

* causal coherence estimation
* prediction collapse detection
* symbolic law candidates
* entropy threshold warnings
* confidence estimation

---

### Symbolic Law Discovery

The system dynamically surfaces inferred law candidates such as:

* Low entropy invariant
* Compressible dynamics
* Chaotic amplification
* Horizon collapse
* Bounded velocity regimes
* Emergent causal topology

---

### Interactive Research Sandbox

Users can manipulate:

* gravity
* entropy
* perturbation strength
* singularities
* prediction systems
* observer scanning
* causal visualization

and observe how scientific discoverability changes.

---

## Tech Stack

### Frontend

* Next.js
* React
* TailwindCSS
* Framer Motion
* SVG-based scientific visualization

### Scientific Systems

* custom physics simulation engine
* entropy estimation
* prediction error analysis
* symbolic law inference
* causal topology estimation
* observer cognition streams

---

## Project Structure

```bash
app/
  page.tsx
  observe/page.tsx
  method/page.tsx
  theories/page.tsx
  lab/page.tsx
  about/page.tsx

components/
  ObservationField.jsx
  SimulationCanvas.jsx
  ObserverCognition.jsx
  LawDiscovery.jsx
  LatentSpace.jsx
  CausalGraph.jsx
  ScientificHUD.jsx

lib/
  physics.js
  analysis.js
  entropy.js
  discovery.js
  universes.js
```

---

## Run locally

```bash
git clone https://github.com/myriamlmiii/the-observer.git
cd the-observer
npm ci
npm run dev
```

Open [the simulation](http://localhost:3000/observe) or [the method notes](http://localhost:3000/method).

## Contributing

Read the [project guidance](./AGENTS.md) before changing the Next.js app. The simulation starts with [initial conditions](./lib/universes.js), updates particle positions in [the physics step](./lib/physics.js), and calculates metrics in [the analysis module](./lib/analysis.js).

Before submitting a change, run `npm run lint` and `npm run build`. For changes to the simulation, compare the same initial conditions before and after the change.

---

## Philosophical Motivation

The Observer is inspired by questions from:

* information theory
* computational neuroscience
* chaos theory
* philosophy of science
* artificial intelligence
* emergent systems
* mathematical physics

The project explores the possibility that:

> intelligence may only emerge inside realities stable enough to preserve prediction, memory, and symbolic compression.

In this framing:

* scientific laws become compression artifacts
* chaos becomes the destruction of discoverability
* intelligence becomes a process of symbolic inference over reality

---

## Future Directions

Planned expansions include:

* neural observers
* differentiable universes
* symbolic regression systems
* graph neural causal inference
* latent universe embeddings
* multi-observer environments
* emergent communication systems
* WebGL volumetric rendering
* quantum-inspired dynamics

---

## Inspiration

This project was visually and conceptually inspired by:

* DeepMind research interfaces
* CERN instrumentation systems
* Interstellar
* speculative computational cosmology
* scientific visualization systems
* philosophy of science

---

## Author

Meriem Lmoubariki

Computer Science • AI & Big Data

Research interests:

* artificial intelligence
* computational physics
* entropy and information systems
* consciousness and cognition
* emergent scientific structure
* symbolic reasoning
* predictive systems

---

## Final Thought

> The observer is not learning a universe.
>
> It is testing whether knowledge itself can exist inside it.
