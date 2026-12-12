# Atlas Academy lesson rewrite

## Goal

Rewrite the full 48-week curriculum for people who are new to AI, programming, and the math used in the course. The existing lessons move quickly from definitions to formulas and edge cases. Give learners enough context to follow the reasoning on their first read and enough practice to explain it in their own words.

Cover all 288 lesson pages, including 240 concept lessons and 48 integration labs. Keep the current curriculum sequence and learning objectives. Advanced topics should build on earlier lessons and point back to the specific concepts they use. The work is focused on lesson text and the page structure needed to read it. The assessment questions, project listings, and navigation are outside the editorial scope.

## Approaches considered

- **Rewrite each lesson using a shared outline.** Learners can predict where to find explanations, examples, and exercises. Each lesson still needs an example and instructions suited to its topic. This is the proposed approach because it improves the material on the pages learners already use.
- **Expand the existing prose and add a glossary.** Learners get more definitions, while the explanations still rely on them to connect multiple ideas within a paragraph.
- **Create a separate beginner track.** Learners get another entry point, with the cost of maintaining two sets of lesson material and deciding which path to follow.

## Lesson outline

1. **What you’ll learn.** State a concrete goal and show where the idea comes up. Name any essential background and use a short refresher or an earlier lesson link when needed.
2. **How it works.** Introduce the ideas in the order the learner will use them. Give each major idea a descriptive heading and explain new terms, symbols, units, and code concepts on first use. Introduce the intuition before the formula and explain what each part of the formula does.
3. **Worked example.** Name the inputs and expected result, then show the intermediate steps and explain what the result means. Use small numbers or a short realistic scenario that fits the lesson.
4. **Try it.** Explain the lab goal, what the code receives and produces, and what the assertions check. Give the learner one clear change to make, a way to predict or check the result, and a concrete troubleshooting clue. Explain how to save and run a Python file in the first lab and point back to that setup when needed.
5. **Takeaways.** Recap the central idea and pose one short question the learner can answer by explaining a result or predicting what changes. Keep existing deeper examples where they add something and place them after the main explanation.

Integration lessons use the same sequence. The opening explains the problem and what a successful run demonstrates. The walkthrough connects each step to the relevant concept from the week. The closing gives the learner a concrete result to show or explain.

## Sample opening and worked example

### Vectors

#### What you’ll learn

A monitoring dashboard records three numbers for each system. To compare two systems, we need to know which number measures the same thing in both records. You’ll learn to keep those measurements in a fixed order and turn the differences into a single distance.

#### How a vector stores measurements

A vector is an ordered list of numbers. Say we record load, delay, and error rate in that order. The second number always describes delay. That rule lets us compare the second number from one system with the second number from another.

#### Worked example

Suppose the three measurements are already on comparable scales. System A has the vector `(0, 0, 0)` and system B has `(3, 4, 0)`.

1. Subtract the matching measurements. The differences are `3`, `4`, and `0`.
2. Square each difference and add them. The sum is `9 + 16 + 0 = 25`.
3. Take the square root of `25`. The distance is `5` on the scale used for these measurements.

The third measurement contributes zero because it is the same in both records. Before comparing real systems, check the units. Recording delay in milliseconds gives it a much larger numerical contribution than recording it in seconds, even though the underlying delay is the same.

## Application and review

- Use semantic headings and lists where they convey the outline. Keep the content available through the existing lesson URLs, curriculum search, and offline app. Keep the existing Python labs, expected outputs, and learner progress connected to their lesson pages.
- Keep assessment prompts, choices, grading, and saved answer values stable. The quiz stores the text of each selected choice and also reuses some lesson text in its explanations. Keep a stable source for the quiz and verify that each explanation still supports the corresponding answer. Update the lesson reading estimate to reflect the prose learners see.
- Check every page for a topic-specific goal, explanation, worked example, lab guidance, and recap. Check the worked calculations against the supplied examples and outputs. Review early lessons for first-use explanations and later lessons for usable references back to their prerequisites.
- Verify that all 288 lesson routes render, all 48 assessments still load, and the updated lesson content works offline. The implementation plan can choose how to store the new text and group the editorial work for review.
