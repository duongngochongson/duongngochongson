# Not-Home Delivery Stop

_Concept project_

This concept project explores how a parcel company could increase **first-attempt delivery success** when nobody answers the door.

It proposes **three solutions** to help drivers follow handling codes and choose suitable delivery alternatives:

- Drivers need practice with the four key actions at a not-home stop. → **Mobile training module**
- The steps, handling codes, safe-place rules and call moves are hard to remember. → **Four job aid cards**
- Stop notes are hard to find, and the scorecard rewards skipping the call. → **Two operational changes**

This repository holds the code of the module.

[The project page](https://duongngochongson.vercel.app/#portfolio/delivery-scenario)

## The solutions

### Mobile training module

[Try the module](https://delivery-scenario.vercel.app/)

- [Slide 1: drivers put the steps in order.](https://duongngochongson.vercel.app/assets/projects/ds-sequence.webp)
- [Slide 4: drivers take a phone call with captions.](https://duongngochongson.vercel.app/assets/projects/ds-call.webp)
- [Slide 6: drivers choose the safe place.](https://duongngochongson.vercel.app/assets/projects/ds-safe-place.webp)

### Four job aid cards

[The four job aids: Sequence, Handling codes, Safe place and Call moves.](https://duongngochongson.vercel.app/assets/projects/ds-job-aids-all.webp)

### Two operational changes

[Two changes in operations, from the action map.](https://duongngochongson.vercel.app/assets/projects/ds-operations.webp)

## Analysis & design

- **Analysis**: Goal, Four key actions, Seven barriers
- **Solution Design**
  - **Training**: Action Map → Branching Map → Mobile training module
  - **Non-training**: Identify workplace barriers → Design performance support → Job aid cards & operational changes
- **Assessment**: Pass: 80 out of 100, No broken rule

I used action mapping to set a goal, find the four key actions drivers need and sort the seven barriers behind them. Five barriers called for training and two for changes in operations. I then designed a seven-slide mobile module for practice, four job aid cards for what is hard to remember, and two operational changes for barriers in the work itself.

[Action map](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Diagrams.html#action-map) · [Branching map](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Diagrams.html#branching)

## More info

### Visual Design

[View](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Style%20Guide.html)

I set the look of the module in a style guide built around one place: a phone, outdoors, between stops. Three principles guide it:

- **Readable on the street:** text of 16px or more, 7:1 contrast for body text and 44px controls.
- **One thing per screen.**
- **Meaning never by color alone.**

[The three zones of a slide: the top bar, the task zone and the action bar.](https://duongngochongson.vercel.app/work/not-home-delivery-stop/style-guide/screen-anatomy.webp)

### Documents & Credits

[Diagrams](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Diagrams.html) · [Style guide](https://duongngochongson.vercel.app/work/not-home-delivery-stop/Style%20Guide.html)

## Credits

Thank you to the people who made these open-source fonts, icons, voices and libraries free to use.

- **Fonts**: [Barlow Semi Condensed](https://github.com/jpt/barlow) by Jeremy Tribby · OFL 1.1; [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next) by Braille Institute of America · OFL 1.1
- **Icons**: [Lucide](https://lucide.dev) by the Lucide contributors · ISC
- **Voices**: [Piper voice en_US-libritts_r-medium](https://huggingface.co/rhasspy/piper-voices) by the Piper project · CC BY 4.0
- **Libraries**: [React](https://react.dev) by Meta · MIT; [XState](https://github.com/statelyai/xstate) by David Khourshid · MIT; [Zod](https://zod.dev) by Colin McDonnell · MIT

Speech generated with a Piper voice trained on LibriTTS-R: Y. Koizumi et al., “LibriTTS-R: A Restored Multi-Speaker Text-to-Speech Corpus”, Interspeech 2023 ([openslr.org/141](https://www.openslr.org/141/)), which restores LibriTTS (H. Zen et al., 2019), built from public-domain LibriVox recordings. Licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The sentences were synthesized, then trimmed, leveled and encoded to MP3.

---

<sub>This README is written from the project page on my portfolio, https://duongngochongson.vercel.app/#portfolio/delivery-scenario, and is updated when that page changes. To run, build and test the code, see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).</sub>
