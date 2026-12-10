# Portfolio decisions

The durable record of agreed decisions and evidence. [LEARNING.md](LEARNING.md) holds the short record of my explanations and the help I received. The career reflection is private in Canvas and is not stored here.

## Current stage

- Stage: Build done — two layouts published for comparison. Expedited at the owner's request: the owner answered all decisions up front; the AI drafted and built.
- Next small decision: a classmate reviews both layouts without coaching; the owner chooses the layout.

## RESEARCH — owner's work, done before this repository

| Item              | Agreement or evidence                                                                                                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Role cards        | Burlington Stores, Business Analyst Intern – Store Operations (Job ID R105138) and Insmed, Summer Intern – Support Engineer (Job ID R3941); checked December 10, 2026; deadline "not stated" where missing. Shown on `research.html` |
| Source links      | The owner's cards cite the official careers postings; the exact posting URLs are not on the page yet — **to add**                                                                                                                    |
| Career reflection | Written by the owner; private in Canvas, not in this site or repository                                                                                                                                                              |

## PLAN

| Item                                  | Agreement or evidence                                                                                                                                                                                                                              |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Target role (owner)                   | Business Analyst first; IT support (Insmed) second                                                                                                                                                                                                 |
| Reader and goal                       | A recruiter or hiring manager, often on a phone, who should find the role, both case studies and my part, the résumé, both profiles and all three repositories quickly                                                                             |
| Two layouts (owner kept the AI draft) | A: one scrolling page. B: short home page + separate case-study and résumé pages. Both plain HTML and CSS                                                                                                                                          |
| Look (owner)                          | "Professional with personality": warm white, dark ink, serif headings, one burnt-orange accent (#b3401a), BO monogram                                                                                                                              |
| Résumé (owner)                        | Based on the owner's PDF: no Rclips, no email, no Roommate Expense Manager; Projects = The Forever Tee and Just Sneaks                                                                                                                             |
| My part, Just Sneaks (owner's words)  | "I conducted the research, conceptualization, design, and development of Just Sneaks…" (full text on the case study). The AI noted that the project records show the AI wrote most of the code; the owner's statement says AI assisted with coding |
| My part, The Forever Tee              | AI draft from the project records, for the owner's review                                                                                                                                                                                          |
| User stories                          | 1 target role in the first screen; 2 both case studies with "My part"; 3 open the code on a phone; 4 résumé in one tap, no email or phone; 5 profiles and all three repositories linked. Steps and checks on `plan.html`                           |
| Keyboard, phone, privacy              | Tab/Enter reach everything; no sideways scroll at 375px; no email, phone, street address, reflection or analytics published                                                                                                                        |
| Measure (owner approved)              | Visitors who open the résumé or GitHub links, with Fathom Analytics events. Planned only                                                                                                                                                           |

## BUILD

| Item                                                     | Agreement or evidence                                                                                                                                                                                                                                                                                     |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Files                                                    | `public/index.html` (A), `b.html`, `work-forever-tee.html`, `work-just-sneaks.html`, `resume.html` (B), `research.html`, `plan.html`, `styles.css`, `assets/monogram.svg`; tests in `tests/browser/portfolio.spec.js` and `site.spec.js`                                                                  |
| AI checks, 2026-12-10                                    | Lint and server tests passed. In a real browser: all 7 pages load, no broken internal links, no axe WCAG A/AA issues, no sideways scroll at 375px, the role is in the first phone screen in both layouts, and no email or Rclips appears. `npm run check` with Playwright: pending on the owner's machine |
| Classmate review (both layouts, no coaching; swap roles) | Not done yet                                                                                                                                                                                                                                                                                              |
| Layout to use and why                                    | Not chosen yet                                                                                                                                                                                                                                                                                            |

## IMPROVE

Not started: one meaningful change from the review, the classmate repeats the task, then check every link, the layout, and the accuracy of dates and claims.
