# Not-Home Delivery Stop

_Concept project_

This concept project explores how a parcel company could deliver more parcels on the first attempt when nobody answers the door. Drivers often choose a place the handling code does not allow, or skip the call to the customer.

The project includes three solutions, combining training and non-training approaches:

- **A mobile module** where drivers practice the four key actions at a stop.
- **Job aids**: four cards for the steps, handling codes, safe places and calls.
- **Two operations changes**: stop notes on the arrival screen and a scorecard that counts neighbors and pickup points.

This repository holds the code of the module.

[Try the module](https://delivery-scenario.vercel.app/) · [See the action map](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Diagrams.html#action-map) · [The project page](https://duongngochongson.vercel.app/#portfolio/delivery-scenario)

**Audience & setting**

- City-route drivers at a parcel company.
- They use the module on a phone, outdoors, between stops.

**Contribution & deliverables**

- Action mapping, branching scenarios, visual design and AI-assisted eLearning development.
- A mobile module with a SCORM package, four job aids and two operations changes.

**Tools used**

- Claude
- Gemini
- Piper (voices)
- GitHub
- React and web technologies

## 02 · The solutions

### 2.1 · Mobile Module

[Try the module](https://delivery-scenario.vercel.app/)

#### Not-Home Delivery Stop

Not-Home Delivery Stop is a module of seven short slides, made for a phone. Drivers practice four actions: follow the steps in order, choose an allowed option, agree on an option by phone, and leave the parcel in a safe place. Slide 7 is a branching scenario with two stops. A driver passes with 80 out of 100 and no broken rule on that slide.

The module is a web app. It also runs in a learning management system (LMS) as a SCORM 1.2 package, which I tested in SCORM Cloud.

- [Slide 1: drivers put the steps in order.](https://duongngochongson.vercel.app/assets/projects/ds-sequence.webp)
- [Slide 4: drivers take a phone call with captions.](https://duongngochongson.vercel.app/assets/projects/ds-call.webp)
- [Slide 6: drivers choose the safe place.](https://duongngochongson.vercel.app/assets/projects/ds-safe-place.webp)

### 2.2 · Job Aids

Four cards help drivers with what is hard to remember: the steps, the handling codes, the safe-place rules and what to say on a call. Drivers open them on slide 2, and again from any later slide.

[The Sequence card, one of the four job aids.](https://duongngochongson.vercel.app/assets/projects/ds-job-aid.webp)

### 2.3 · Changes in Operations

Two barriers come from the work itself, so training cannot fix them. The arrival screen shows the handling code and the stop notes. The scorecard counts a neighbor or a pickup point as a first-attempt success, so drivers do not skip the call to protect their stop rate.

## 03 · Performance analysis

When nobody answers the door, the driver decides where the parcel goes: a safe place, a neighbor or a pickup point. The choice depends on the handling code, the stop note and what the customer says on the phone, so it is easy to get wrong. Fewer than half of these parcels are delivered on the first attempt. More than half go back to the depot, often without a call to the customer, and some parcels that are left can be seen from the street.

The company wants first-attempt success at these stops to rise from 45% to 65% within three months, with claims for missing parcels at 0.5% or less.

Action mapping found seven barriers behind the four actions, five for training and two for operations. Training helps with knowledge and skill. Notes that are hard to find, or a scorecard that rewards skipping the call, need a change in the work.

- **Follow the steps in order:** some drivers skip the call to protect their stop rate, and some are unsure of the order of the six steps.
- **Choose an allowed option:** drivers are unsure what SIG and AGE parcels allow, and stop notes are hard to find.
- **Agree on an option by phone:** some drivers agree to requests the rules do not allow, and their calls drift from the point.
- **Leave the parcel in a safe place:** drivers misjudge whether a spot is hidden, and their photos miss the house number.

## 04 · Instructional design

I planned the module in two steps. An action map shows the four actions drivers need and the barriers behind each one. A branching map shows where each choice on slide 7 leads. The seven slides practice the actions in order.

### Seven Slides

| # | Slide | Type | Points |
|---|---|---|---|
| 1 | **Put the steps in order** | Ordering | 10 points |
| 2 | **Open the job aids** | Cards | no points |
| 3 | **Sort the parcels** | Sorting | 20 points |
| 4 | **Take the call** | Call with voices | 20 points |
| 5 | **Write the call** | Typed call | no points |
| 6 | **Find the safe place** | Picture | 10 points |
| 7 | **Handle two stops** | Branching scenario | 40 points |
|  | **Results** | 80/100 to pass |  |

### Action Map

[View diagrams](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Diagrams.html#action-map)

[The action map of Not-Home Delivery Stop, from the goal to the four actions, with each action's barriers, practice and minimum information.](https://duongngochongson.vercel.app/assets/projects/ds-action-map.webp)

### Branching Map

[The branching map of slide 7, with its two stops and where each choice leads.](https://duongngochongson.vercel.app/assets/projects/ds-branching.webp)

## 05 · Visual design

[View style guide](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Style%20Guide.html)

### Visual Style Guide

I set the look of the module in a style guide built around one place: a phone, outdoors, between stops. Three principles guide it:

- **Readable on the street:** text of 16px or more, 7:1 contrast for body text and 44px controls.
- **One thing per screen.**
- **Meaning never by color alone.**

[The three zones of a slide: the top bar, the task zone and the action bar.](https://duongngochongson.vercel.app/work/not-home-delivery-stop/style-guide/screen-anatomy.webp)

## Documents & credits

[Try the module](https://delivery-scenario.vercel.app/) · [Diagrams](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Diagrams.html) · [Style guide](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Style%20Guide.html)

## Credits

Thank you to the people who made these open-source fonts, icons, voices and libraries free to use.

- **Fonts**: [Barlow Semi Condensed](https://github.com/jpt/barlow) by Jeremy Tribby · OFL 1.1; [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next) by Braille Institute of America · OFL 1.1
- **Icons**: [Lucide](https://lucide.dev) by the Lucide contributors · ISC
- **Voices**: [Piper voice en_US-libritts_r-medium](https://huggingface.co/rhasspy/piper-voices) by the Piper project · CC BY 4.0
- **Libraries**: [React](https://react.dev) by Meta · MIT; [XState](https://github.com/statelyai/xstate) by David Khourshid · MIT; [Zod](https://zod.dev) by Colin McDonnell · MIT

Speech generated with a Piper voice trained on LibriTTS-R: Y. Koizumi et al., “LibriTTS-R: A Restored Multi-Speaker Text-to-Speech Corpus”, Interspeech 2023 ([openslr.org/141](https://www.openslr.org/141/)), which restores LibriTTS (H. Zen et al., 2019), built from public-domain LibriVox recordings. Licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The sentences were synthesized, then trimmed, leveled and encoded to MP3.

---

<sub>This README is written from the project page on my portfolio, https://duongngochongson.vercel.app/#portfolio/delivery-scenario, and is updated when that page changes. To run, build and test the code, see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).</sub>
