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

[A slide of the module with its four parts numbered: the top bar, the scenario and instructions, the practice activity and the action bar](https://duongngochongson.vercel.app/assets/projects/ds-sequence.webp)

1. Progress bar and job aid link
2. Scenario and instructions
3. Practice activity
4. Action bar

### Four job aid cards

[The four job aids: Sequence, Handling codes, Safe place and Call moves.](https://duongngochongson.vercel.app/assets/projects/ds-job-aids-all.webp)

### Two operational changes

[The two changes in operations, from the action map: count neighbor and pickup-point handovers as first-attempt successes on the driver scorecard, and show the handling code and stop notes on the arrival screen.](https://duongngochongson.vercel.app/assets/projects/ds-operations.webp)

## Analysis & design

1. **Set a goal**
2. **Find what drivers must do**
3. **Find what gets in the way**
4. **Design solutions**

I started by setting one clear goal and listing the four key things drivers need to do when nobody answers the door. I then looked at what gets in the way of each one and found seven barriers: five that training can fix and two that need changes in how the work is done. From there, I designed a short practice module for drivers' phones, four job aid cards for the things that are hard to remember, and two changes to how deliveries are run.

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
