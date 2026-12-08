# Not-Home Delivery Stop

_Concept project_

A parcel company is facing **low first-attempt delivery success** when nobody answers the door.

This project addresses **three main barriers** through **three tailored solutions**:

- Drivers need practice with the key actions. → **Mobile training module**
- Drivers cannot easily recall the codes and rules. → **Four job aid cards**
- Stop notes and the scorecard work against drivers. → **Two operational changes**

This repository holds the code of the module.

[The project page](https://duongngochongson.vercel.app/#portfolio/delivery-scenario)

## The solutions

### Mobile training module

[Try the module](https://delivery-scenario.vercel.app/)

**Slide structure**

[A slide of the module on a phone, with its five parts numbered: the progress bar, the job aids button, the question, the choices, and the answer with the Continue button](https://duongngochongson.vercel.app/assets/projects/ds-module-phone.webp)

1. Progress bar
2. Quick access to job aids
3. Question
4. Choices
5. Answer and Continue button

### Four job aid cards

[The Sequence job aid card: the six steps of a not-home stop.](https://duongngochongson.vercel.app/assets/projects/ds-card-sequence.webp)

[The Handling codes job aid card: STD, SIG and AGE, and what each one allows.](https://duongngochongson.vercel.app/assets/projects/ds-card-handling-codes.webp)

[The Safe place job aid card: the four rules a safe place meets.](https://duongngochongson.vercel.app/assets/projects/ds-card-safe-place.webp)

[The Call moves job aid card: the three things to do on the call.](https://duongngochongson.vercel.app/assets/projects/ds-card-call-moves.webp)

### Two operational changes

[The two changes in operations, from the action map: count neighbor and pickup-point handovers as first-attempt successes on the driver scorecard, and show the handling code and stop notes on the arrival screen.](https://duongngochongson.vercel.app/assets/projects/ds-operations.webp)

## Analysis & design

1. **Define the goal**
2. **Describe the expected behavior**
3. **Design solutions**

I first set a clear goal and explained what drivers should do when no one answers the door. Then, I looked at what might prevent them from doing it and matched each of them with a tailored fix: a practice module, job aid cards, and a change in how the work is run.

## Documents & credits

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
