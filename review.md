# Portfolio Content Review

Review of the About Me, Skills, and project sections. The goal is a site that a recruiter, technical sound manager, or audio lead can scan quickly and still understand what you built, what you owned, and what you are about.

No content edits were made here. This is a decision document.

## Applied so far

- About Me: removed the fourth paragraph, changed Junior to Senior, changed “Bari Sax” to “baritone sax,” and made the Audio Programmer / Technical Sound Designer identity the lead.
- Skills: added Core Strengths, fixed Neovim, added the missing colon, moved audio topics into Game Audio & Middleware, moved engine/pipeline work into Graphics & Systems, and kept DAWs under Audio Engineering.
- Featured Projects: added Cretaceous Clash and removed the featured-section subheading.
- Projects: added summaries and a compact untitled metadata card beside the primary media, with body text below it and code below; each of the text, media, image, and code blocks has its own rounded/shadowed panel. Also cleaned up duplicate body openings, fixed spelling/grammar, updated link labels, added status lines, reduced Cretaceous Clash to the two strongest code samples, updated Hyperfist to the full Steam release link with Wwise, and moved the Cretaceous Clash release window to Winter 2027.
- Media: rounded iframes, project-body images, and example images to match the channel/card styling.

## Executive summary

The portfolio already has a strong foundation:

- The project set is varied and relevant: game audio, DSP, tools, engine/graphics work, music, and sound design.
- Project tags make the two portfolios easy to scan.
- Most projects already have a clear media item, a cover, and a contributions list.
- The About section shows personality and real team experience, not just a list of classes.
- The Skills section covers the right technical range.

The biggest gaps are consistency and first-screen clarity:

1. Project pages do not show your **role**, **team size**, **timeline**, or **status**. The `role` and `summary` data already exists in each project JSON but is not rendered on the detail page.
2. Some projects have external proof links and some do not. That is fine, but every project should still stand alone with enough on-page context.
3. Several project descriptions have small spelling, grammar, or naming issues.
4. The About section is longer than it needs to be for a quick scan.
5. Skills are grouped, but the order and a few labels could be tightened.

## Priority recommendations

### P0 — do these first

- Add a compact project meta line under each project title: **Role · Team · Timeline · Status · Tech**.
- Show the project summary on the detail page, not only on the tile.
- Add a real cover image for Hyperfist.
- Fix GitHub / Pokémon / Neovim spelling and the most visible grammar issues.
- Make every project's first screen answer: what is it, what did you do, and where can I see it?

### P1 — next pass

- Standardize project page structure so every project has the same sections.
- Give projects without external links a clear status and more on-page evidence.
- Add a track list with timestamps to the Music and Sound Design Reel.
- Tighten About Me to 3–4 short paragraphs plus a clear objective.
- Reorder and simplify Skills so the strongest, most relevant items appear first.

### P2 — polish

- En dash for date ranges.
- Consistent capitalization of headings and feature names.
- Reduce exclamation marks in body copy.
- Add a few more screenshots or GIFs where a single still or video is not enough.
- Consider an audio before/after demo for the DSP and reverb projects.

## About Me

### What works

- It immediately identifies both sides of your profile: Audio Programmer and Technical Sound Designer.
- It gives concrete evidence: three completed titles, a fourth title in progress, C/C++ systems and tools.
- The music and live-sound paragraph makes you memorable and shows range.
- The tone is friendly and personal.

### Issues

- It is six paragraphs, which is long for the first screen. The key message is spread across paragraphs 2–4.
- Paragraph 4 starts with “Currently working…”, which is a sentence fragment.
- “as the team's Audio Programmer” implies one team; you worked on multiple titles.
- “utilized” is more formal than needed; “used” reads faster.
- “projects and game titles below” is redundant, and the home page only shows featured projects.
- There is no explicit statement of what you are looking for. A recruiter should not have to infer it.
- “Bari Sax” should be “baritone sax” in formal copy.
- “into audio and technology” is good, but “bridging the gap” is a common phrase; a more specific sentence would be stronger.

### Suggested direction

Aim for four short paragraphs:

1. Who you are and what you focus on.
2. Education and shipped/team experience.
3. Current work and what you own.
4. Music/live sound + what you are looking for + a call to action.

Draft to react to:

> Hello, I'm Manoel V. McCadden, an Audio Programmer and Technical Sound Designer focused on interactive audio, DSP, and game audio systems.
>
> I'm a junior at DigiPen Institute of Technology studying Computer Science and Digital Audio. At DigiPen, I've worked as an Audio Programmer on three game titles, building custom systems, engines, and tools in C and C++. I'm currently the Technical Sound Designer on a fourth title, where I develop integration systems and original audio assets for cinematics.
>
> Outside of programming, I play baritone sax with the DigiPen Jazz Dragons and Big Band, support live events, and work in the campus recording studio.
>
> I'm interested in internship/new-grad opportunities in audio programming and technical sound design. Explore my featured projects below or get in touch.

Replace the last sentence with whatever is accurate for your current search.

## Skills

### Issues

- **NeoVim** should be **Neovim**.
- “Game & Audio Software” is missing the colon used by every other category.
- “C++ Custom Engine” is not a tool; it is experience. Same for “Art & Audio Pipeline Development”.
- DAWs are mixed into “Audio Engineering”. FL Studio, Ableton, and Reaper are production tools, not engineering skills.
- “Ableton” should be “Ableton Live” if you mean the DAW.
- “Live Event & Studio Setup/Teardown” is a mouthful and uses an ampersand inconsistently.
- “Development Practices” is generic and currently sits above more relevant audio/game categories.
- The list is long enough that a quick scan loses the strongest items. The first categories should be the ones a technical sound manager cares about most.

### Suggested structure

Put the highest-signal categories first:

1. **Core strengths**: C/C++ audio programming, real-time DSP, game audio integration (FMOD/Wwise/Unreal), custom engine/tool development, music and sound design.
2. **Languages**: C/C++, Python; familiar with Assembly, GLSL, R, C#, Java, Lua.
3. **Audio & middleware**: Wwise, FMOD, Unreal Engine 5, custom C++ audio engine, real-time synthesis, interactive audio systems.
4. **Graphics & systems**: OpenGL, GLFW, GLM, Dear ImGui, custom engine development, memory management, multithreading.
5. **Tools & practices**: Git, Perforce, Visual Studio, Neovim, Make, Doxygen; code review, testing, debugging, profiling, technical writing.
6. **DAWs & production**: FL Studio, Ableton Live, Reaper, mixing, recording, live sound.
7. **Familiar with**: Assembly, GLSL, R, C#, Java, Lua, Vulkan.

Keep the bracketed “Familiar with” items if you want, but a muted separate line reads cleaner than brackets.

## Projects

### The link question

Do not try to give every project the same number of links or pictures. Give every project the same **structure**, then add proof where proof exists.

Answer directly:

- **Projects with a GitHub/Steam/live link** should still have a cover, a one-sentence pitch, your role, 3–6 contribution bullets, and one media item on your site. The external link is proof, not a replacement for context. A hiring manager should understand your contribution without leaving the page.
- **Projects without an external link** need more on-page evidence: status (“unreleased,” “course project,” “code available on request”), 2–3 screenshots or a GIF, and a clear contribution list. Do not invent a link.
- **Projects with a strong external link** can keep the on-page copy shorter, but still need enough that the project is scannable in the portfolio grid and understandable on the detail page.

Recommended rule: every project gets a cover, one primary media item, a role/team/timeline/status line, and 3–6 contribution bullets. External links are optional but should be labeled clearly.

### Coverage table

| Project | External link | Media | Cover | Code | Notes |
|---|---|---|---|---|---|
| Hyperfist | Steam demo | Google Drive iframe | Missing (fallback) | None | Add cover art; prefer YouTube/self-hosted video over Drive |
| ARMS | GitHub | Image | Yes | 1 sample | Add 2–3 more screenshots or a GIF of the ray visualization |
| Cretaceous Clash | None | YouTube | Yes | 4 samples | Add “Steam page coming 2026” status; 4 code samples may be too many |
| Driftveil City | MuseScore | YouTube | Yes | None | Add performance/ensemble details and a clearer arrangement summary |
| Fight For Asran | MuseScore | YouTube | Yes | None | Same as Driftveil; add performance date and suite structure |
| Nomentum | None | YouTube | Yes | None | Add status and 2–3 screenshots or a GIF |
| Rogue Waters | None | YouTube | Yes | None | Add status and 2–3 screenshots or a GIF |
| JUCE Moore Reverb | GitHub | YouTube | Yes | 1 sample | Link label should say “View source on GitHub”; add an audio demo |
| WebSynth | Live demo | YouTube | Yes | 1 sample | Strong already; note that it is best in a desktop browser |
| Music and Sound Design Reel | None | YouTube | Yes | None | Add a track list with timestamps; the reel is the proof |

### Cross-project content notes

- The `role` and `summary` fields exist in every project JSON but are not shown on the detail page. This is the highest-impact fix for hiring readability.
- Several summaries are repeated almost verbatim as the first body paragraph (ARMS is the clearest example). If the summary becomes visible on the detail page, remove the duplicate from the body.
- Cretaceous Clash has four code disclosures. That is a lot for a quick scan. Keep the two strongest, or label the section “Technical deep dive.”
- Code is collapsed, which is good. Keep it below the overview and media so it does not dominate the page.
- Exclamation marks are inconsistent. A few are fine, but body copy should stay calm and confident.
- Use en dashes for date ranges: “September 2024–April 2025,” not “September 2024 - April 2025.”
- Use consistent naming: GitHub, Pokémon, Neovim, roguelike, JSON for Modern C++, Wwise, FMOD, Unreal Engine 5.

### Per-project notes

#### Hyperfist

- Fix: “Try out the Demo on Steam!” → “Try the demo on Steam.”
- Fix: add a real cover image; the fallback tile undersells your flagship project.
- Consider replacing the Google Drive iframe with YouTube or a self-hosted MP4 with a poster image.
- Add status: “Demo available on Steam.”
- Add team size and timeline.
- Make the role/contribution line more explicit: “Technical Sound Designer · Audio implementation, interactive systems, audio feedback, gameplay support.”
- “Custom time-dilation system for enhanced player experience” is vague. Say what it does or why it matters.

#### ARMS

- Fix: “Github” → “GitHub” in the summary, body, and link label.
- Fix: link label “Check it out on Github!” → “View the source on GitHub.”
- Add 2–3 more screenshots or a short GIF of the room/ray visualization. One still does not show the system working.
- Consider a short audio before/after example.
- The body repeats the summary; remove the duplicate if the summary becomes visible on the page.
- “Schroeder (Sabine Formula)” is fine, but “Sabine formula” is the more conventional capitalization.

#### Cretaceous Clash

- Fix: “September 2024 - April 2025” → “September 2024–April 2025.”
- Fix: “JSON For Modern C++” → “JSON for Modern C++.”
- Fix: “providing a high overview” → “providing a high-level overview.”
- Fix: “Lowpass filtering system on focus loss or menu activation” → “Low-pass filtering when the window loses focus or a menu opens.”
- Add status: “Planned Steam release, Summer 2026” and a Steam link when it exists.
- Consider reducing four code samples to the two most impressive.
- This project demonstrates the widest range (engine, graphics, audio, music, sound design, production). Make that range obvious in the first two lines.

#### Driftveil City

- Fix: “Pokemon” → “Pokémon” in the summary and body.
- Fix: “deep groovy bassline” → “deep, groovy bassline”; “some perfect jazzy chords” → “jazzy chord voicings.”
- Fix: “brought to DigiPen's Jazz Dragons in September of the same year, where we performed it for the first time that December” → “I brought it to the Jazz Dragons in September 2024, and we premiered it that December.”
- Add ensemble/instrumentation details and the performance date.
- The MuseScore link is good proof. Label it “View sheet music on MuseScore.”

#### Fight For Asran

- Fix: “First debuted” is redundant. Use “It premiered in April 2025.”
- Fix: “All music transcribed and arranged was composed by Manami Matsumae and helps to convey…” → “All transcribed and arranged music was composed by Manami Matsumae. The suite is meant to convey…”
- Fix: “late April of the same year” → “April 2025” for clarity.
- Add a short description of the suite structure and custom transitions.
- The MuseScore link is good proof. Label it clearly.

#### Nomentum

- Fix: “October - December 2023” → “October–December 2023.”
- Fix: “A timer system for keeping track of the length of each session to encourage replayability” → “Session timer to encourage replayability.”
- Fix: “Final boss level map, gameplay, and boss behavior” → “Designed the final boss level, gameplay, and behavior.”
- Fix: “SFX and music design and implementation” → “Designed and implemented SFX and music.”
- Add status: “Course project, no public build.”
- Add 2–3 screenshots or a GIF; the video is good, but stills make the page faster to scan.

#### Rogue Waters

- Fix: “rogue-like” → “roguelike” (or “rogue-lite” if that is more accurate).
- Fix: “January - May 2024” → “January–May 2024.”
- Fix: “our own custom engine” → “a custom engine.”
- Fix: “Health system that gave player health back based on if all enemies were killed” → “Health system that restored health when all enemies were defeated.”
- Fix: “UI to indicate health and level time remaining” → “HUD showing health and remaining level time.”
- Fix: “SFX and music design and implementation” → “Designed and implemented SFX and music.”
- Add status: “Course project, no public build.”
- Add 2–3 screenshots or a GIF.

#### JUCE Moore Reverb

- Fix: link label “Check out the application for yourself!” → “View the source on GitHub.” The link goes to source, not a downloadable app.
- Fix: “Impulse Response Graph” → “Impulse response graph” unless it is a named feature.
- Add an audio before/after demo. For a reverb project, hearing it matters more than reading the feature list.
- Add a screenshot of the UI and graph.
- Explain what “Moore Reverb” is in one sentence for readers who do not know the algorithm.

#### WebSynth

- Fix: “4 selectable waveforms” → “Four selectable waveforms” for consistency.
- Fix: “lack of granular control given through the p5 framework” → “the p5 framework's limited granular control.”
- Fix: “learned valuable information in synthesis visualization” → “learned a great deal about synthesis visualization.”
- Fix: “re-implementing” → “reimplementing.”
- Add a note that the live demo is best in a desktop browser.
- This page is already strong: live demo, video, code, and a clear technical challenge. It can serve as the template for other projects.

#### Music and Sound Design Reel

- Fix: “music and sound design works” → “music and sound design work” or “pieces.”
- Fix: “last 3 years” → “past three years.”
- Fix: “composed and done sound design for” → “composed music and designed sound for.”
- Add a track list with timestamps. This is the single most useful change for a sound manager.
- Add credits: what you composed, what you designed, and what was a trailer redesign.
- Add a short “Listen for…” list if you want to guide the reviewer.

### Recommended project page template

Use the same structure everywhere:

```text
[Project title]
[Tags]

Role: ... · Team: ... · Timeline: ... · Status: ...
One-sentence pitch: what it is and what you owned.

[Primary media: video, image, or audio]

## What I did
- 4–6 action-oriented bullets

## Technical highlights
- 2–3 bullets, only if relevant

## Links
- Play demo / View source / View sheet music / Listen

## Code
- Optional, collapsed, only the strongest samples
```

This gives every project a consistent first screen, even when the amount of external proof varies.

## Suggested next steps

1. Decide on the project meta fields you want: role, team size, timeline, status, tech.
2. Decide how much of About Me to keep and whether to add an explicit objective/availability line.
3. Approve the Skills reorder and the spelling fixes.
4. Approve the per-project copy fixes.
5. Decide which projects need extra screenshots, GIFs, or audio demos.
6. Add the Music Reel track list.
7. Add the Hyperfist cover and replace the Drive embed if possible.

The fastest high-impact change is the project meta line plus showing the summary on detail pages. That alone will make the portfolio feel much more scannable.
