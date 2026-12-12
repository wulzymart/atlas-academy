# Beginner Lesson Rewrite Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal** — Rewrite all 288 Atlas Academy lessons for learners who are new to AI, Python, and the math used in the course.

**Architecture** — Put the rewritten prose in `lesson-copy.js`, indexed by the existing week and chapter positions. Render it with the existing lesson pages and keep the current quiz inputs and Python exercise fixtures in `academy.js`.

**Tech stack** — Static HTML, CSS, browser JavaScript, the existing service worker, and Node’s built-in test runner.

**Spec** — `docs/superpowers/specs/2026-12-12-beginner-lesson-rewrite-design.md`

## Global constraints

- Cover all 48 weeks, 240 concept lessons, and 48 integration labs in the current sequence.
- Assume learners start without AI, programming, or course-specific mathematics. Explain new ideas in context and refer back to lessons when reusing them.
- Keep lesson URLs, lab scripts and expected output, saved progress, and quiz prompts, choices, and grading compatible with the current release.
- Keep the full lesson content available offline and searchable. Use the existing static site setup.

## Review focus

- A lesson can have a complete-looking outline with generic or copied explanations. Review each lesson against its actual examples, prerequisites, and lab behavior.
- A week or chapter can be shifted by one position. Check the boundaries of every editorial batch and render the first and last walks through the course.
- The quiz stores selected option text. Compare all prompts, options, correct answers, and example code with the current release.
- Rewritten text can contain code operators and punctuation. Verify that it is escaped in both lesson pages and search results.
- Cached copies of the old app can outlive an update. Test a cache upgrade and a subsequent offline reload on a lesson route.

## Task 1 · Author the beginner lessons

**Files**

- Create `lesson-copy.js` for the authored content.
- Create `tests/lesson-content.test.cjs` for curriculum coverage and behavior checks.

**Content interface** — `lessonCopy[weekId - 1][chapterIndex]` is an object with `goal` (string), `sections` (array of `{heading, paragraphs}`), `example` (`{setup, steps, result}`), `lab` (`{trace, debug, challenge, extension}`), `takeaway` (string), and `check` (string). `paragraphs` and `steps` are arrays of strings ordered for reading. A section can explain a prerequisite or extend the concept. Use each lab’s existing code, line references, and output as the source of truth.

- [ ] Write four coverage tests, one for each week range below. Assert that each week contains six records with every field populated, each section contains a heading and prose, each example contains at least two steps, and each record is unique. Run `node --test tests/lesson-content.test.cjs` before authoring. The coverage checks should fail with missing data.
- [ ] Write weeks 1–12. In the first lab, explain how to save a `.py` file, open a terminal in that folder, check the Python version, run the file, and read the printed output. Teach unfamiliar notation and programming ideas through short examples as they appear. Carry this level of support into the first use of model APIs and retrieval.
- [ ] Write weeks 13–24. Define workflow state, tools, evaluation terms, and production concepts using concrete inputs and outputs. Connect integration walkthroughs to the relevant concepts from that week.
- [ ] Write weeks 25–36. Walk through design and deployment examples in the order a learner would encounter decisions. Explain healthcare terminology as it appears and connect the exercises to their sample records.
- [ ] Write weeks 37–48. Explain clinical modeling, imaging, health data, and evaluation in terms of what each exercise measures and what a learner can infer from its result. Connect integration deliverables to the concepts they exercise.
- [ ] Review each batch against the approved outline, the original lesson, and the Python program it accompanies. Verify arithmetic, units, terminology, prerequisites, and the expected effect of the suggested experiment. Run `node --test tests/lesson-content.test.cjs` and confirm that all four coverage tests pass.

## Task 2 · Show the rewritten lessons and preserve compatibility

**Files**

- Modify `index.html` to load `lesson-copy.js` before `academy.js`.
- Modify `academy.js` in the lesson, lab, reading estimate, and curriculum search code.
- Modify `style.css` for readable section headings and lists within lesson pages.
- Modify `sw.js` to precache `lesson-copy.js` under a new cache version.
- Extend `tests/lesson-content.test.cjs` with runtime and service worker checks.

**Runtime interface** — Consume `lessonCopy` as defined in Task 1. Add `lessonText(copy)` returning the displayed prose as an ordered array of strings for search and reading time. Existing `entry(w,i)` and lesson URLs continue to address the current quiz and lab source data.

- [ ] Extend the tests to execute the two app scripts in the order declared in `index.html`, using a lightweight DOM and storage fixture. Assert that all 288 routes render the goal, the topic headings, the example steps, the lab instructions, and the takeaway for the matching record. Include searches for newly authored text, including punctuation, and assert exact chapter links and escaped excerpts. Run `node --test tests/lesson-content.test.cjs`. The new checks should fail before the pages consume the rewritten text.
- [ ] Assert that `JSON.stringify(weeks.map(questions))` has 48 banks, 960 questions, and SHA-256 digest `a9165feada9332d980d6d2c9857d440995557a16ed0612a5892f5e76c4441c84`, measured from the current release. This covers prompts, option text and order, correct answers, explanations, and code. Seed a saved quiz selection, lab completion, and note to verify that they still resolve through the existing local storage key and chapter positions.
- [ ] Render the outline using ordered example steps and descriptive headings. Use the rewritten lab text with the existing code buttons, expected output, and completion controls. Keep quiz inputs stable and measure reading time from the displayed prose. Include the displayed lesson text in curriculum search and escape any excerpts.
- [ ] Test that the worker’s install caches the new script and activation removes the preceding Atlas cache. Load the updated site over localhost, reload a concept and integration lesson with the network disabled, and open a weekly assessment. Check that site navigation, lesson outlines, and lab controls render offline. Test an update over a browser session with the previous Atlas cache.
- [ ] Run `node --check academy.js`, `node --check lesson-copy.js`, `node --check sw.js`, `node --test tests/lesson-content.test.cjs`, and `git diff --check`. Review sample lessons across early, middle, and late weeks in a browser. Record the number of lessons checked and any coverage limits in the delivery summary.
