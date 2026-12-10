# Why Members Are Unhappy

_Concept project_

Cozy, a coworking business, is facing **low member satisfaction**.

This project addresses **three root causes** through **three tailored solutions**:

- Staff handle complaints ineffectively. → **Scenario-based e-learning course**
- Staff respond inconsistently to Wi-Fi outages. → **Staff job aids**
- Customers do not always follow shared-space rules. → **Customer guides**

This repository holds the code of Hear Them Out, the course this project led to.

[The project page](https://duongngochongson.vercel.app/#portfolio/why-members-are-unhappy)

## The solutions

### E-learning product: Hear Them Out

[Try the course](https://hear-them-out.vercel.app/)

The course **closely mirrors** the staff's overall workflow for handling a complaint case: from **talking on the phone with an upset customer** to **noting down the case in the CRM system**.

**Part 1 · Phone call scenario**

[Part 1 of Hear Them Out: the whole screen of the simulated phone call, with its parts numbered](https://duongngochongson.vercel.app/assets/projects/wmu-call.webp)

1. Navigation bar
2. Simulated phone screen
3. Customer Sofia's complaints
4. Course guide NPC
5. Branching choices

**Part 2 · Software simulation**

[Part 2 of Hear Them Out: the Cozy Desk log, where the learner records the complaint, with its parts numbered](https://duongngochongson.vercel.app/assets/projects/wmu-log.webp)

1. Customer name search
2. Your note from Part 1's call
3. Complaint entry section

### Job Aids

#### Wi-Fi Outage Checklist

[Wi-Fi Outage Checklist](https://duongngochongson.vercel.app/assets/projects/wmu-wifi-card.webp)

#### Follow-up Checklist

[Follow-up Checklist](https://duongngochongson.vercel.app/assets/projects/wmu-log-card.webp)

[View](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Job%20Aids.dc.html)

### Customer Guides

#### Shared-Space Signs & Labels

Signs, zone tape and kitchen labels posted in easy-to-see places

[Shared-space signs and labels](https://duongngochongson.vercel.app/assets/projects/wmu-signs.webp)

#### Cozy in 60 Seconds

[View](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Cozy%20in%2060%20Seconds.dc.html)

First-day overview of the space for new customers (touch to use)

## Design process

- **Performance Analysis**: Collect customer feedback, Review past issue logs, Analyze causes using the Behavior Engineering Model
- **Solution Design**
  - **Training**: Create an Action Map → Create a storyboard and interface mockups on a digital canvas → Prepare design documents using Google Workspace → Deploy the e-learning product via GitHub and hosting platforms\*
  - **Non-training**: Identify workplace barriers → Design performance support resources → Create job aids & customer guides
- **Testing & Refinement**: Test functionality and usability, Identify areas for improvement, Refine the final products
- **Evaluation Plan**: Plan evaluation using Kirkpatrick's model

I started by gathering and organizing data to identify the three main causes of member dissatisfaction. Then I looked at each cause to design suitable training and non-training solutions. From there, I developed prototypes, tested them, and refined the designs for a better learner experience.

[Case study](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Case%20Study.dc.html) · [Design document](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Design%20Document.dc.html)

\* GitHub is a platform used to store, manage, and share source code.

This portfolio is deployed on Google Sites (and Vercel for the course).

## More info

### Lessons Learned

- **Plan slow, build fast.** Planning every line and screen before building felt slow at first, but it saved a lot of time later, when I had to change things.
- **Plan for the unplanned.** However carefully I planned, small issues still came up that I only found after building the prototype, so I now leave buffer time to fix them.
- **Go beyond drag and drop.** Artificial intelligence is a great assistant. With it, I could build a voiced phone call and an open practice call, things that traditional drag-and-drop authoring tools make hard.

### Project Snapshot

**Audience & setting**

- Front-desk staff and coworking members.
- Shift-based work; learning time is short and interruptible.

**Contribution & deliverables**

- Needs analysis, action mapping, storyboarding, and AI-assisted eLearning development.
- Scenario-based eLearning, job aids, signage and a member onboarding guide.

**Tools used**

- Gemini
- Claude
- GitHub
- React and web technologies

### Visual Design

[View](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Style%20Guide.dc.html)

[Visual Style Guide](https://duongngochongson.vercel.app/assets/projects/wmu-style-guide.webp)

### Documents & Credits

[Case study](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Case%20Study.dc.html) · [Storyboard](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Storyboard.dc.html) · [Design document](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Design%20Document.dc.html) · [Style guide](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Style%20Guide.dc.html) · [Diagrams](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Diagrams.html) · [Job aids](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Job%20Aids.dc.html) · [First-day guide](https://duongngochongson.vercel.app/work/why-members-are-unhappy/Cozy%20in%2060%20Seconds.dc.html)

## Credits

Thank you to the people who made these open-source fonts, faces and libraries free to use.

- **Fonts**: [Archivo](https://github.com/Omnibus-Type/Archivo) by Omnibus-Type · OFL 1.1; [IBM Plex Sans and Mono](https://github.com/IBM/plex) by IBM · OFL 1.1
- **Faces**: [Open Peeps](https://www.openpeeps.com/) by Pablo Stanley · CC0; [DiceBear](https://www.dicebear.com/) by Florian Körner · MIT
- **Libraries**: [React](https://react.dev) by Meta · MIT; [Motion](https://motion.dev) by Motion B.V. · MIT; [XState](https://github.com/statelyai/xstate) by David Khourshid · MIT; [Zod](https://zod.dev) by Colin McDonnell · MIT

---

<sub>This README is written from the project page on my portfolio, https://duongngochongson.vercel.app/#portfolio/why-members-are-unhappy, and is updated when that page changes. To run, build and test the code, see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).</sub>
