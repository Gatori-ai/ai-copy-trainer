# Anti-AI writing rules

<!-- anti-ai-lint: off. This file quotes the banned words and patterns as its subject. -->

Readers recognize machine writing by a small set of habits. These rules remove them. They apply to everything a reader will see: posts, emails, pages, captions, scripts, proposals. Load them together with the voice rules in `voice/VOICE.md`.

The voice rules win any conflict. A habit listed under "Allowed exceptions" in `VOICE.md` is allowed for that person, because they use it in their own writing.

The punctuation, words and phrases below also live in `anti-ai-writing.json` for the mechanical check (`node bin/trainer.mjs check <file>`). The sentence shapes take a reader.

## Punctuation

- Em dashes. This is the single strongest tell. Use a period for a pivot, a comma or parentheses for an aside, a colon before a list.
- Ellipses used for drama ("It's just... different"). A trailing thought in quoted speech is fine.
- Exclamation marks, in headlines, buttons, posts and emails alike.
- Curly quotes. Use straight quotes. The mechanical check converts them.

## Words

These turn up far more often in machine text than in anything a person writes:

delve, tapestry, landscape, realm, crucial, pivotal, nuanced, multifaceted, intricate, paradigm, leverage, robust, comprehensive, seamless, frictionless, foster, facilitate, underscore, encompass, embark, unlock, unleash, game-changing, game-changer, fast-paced, revolutionary, transform, empower, elevate, supercharge, resonate, moreover, furthermore, indeed, notably, AI-powered, 10x

"Navigate" used as a metaphor ("navigate change") belongs on the list too. Navigating a road is fine.

"Real" used to add weight ("real results", "make it real") is a tell. Keep it only where a fake version exists to point at: a real farm, next to the demo one.

"Actually" and "just" used to sound candid ("it actually works", "just honest advice") go the same way.

## Phrases

"at its core", "in essence", "the heart of", "speaks to", "it's worth noting", "it's important to note", "in conclusion", "in today's world", "that said", "here's what I learned", "here's the thing", "let's dive in", "I couldn't help but notice", "there's something about"

## Sentence shapes

A string match cannot find these. Read every sentence against the list.

- **Binary contrast.** "Not X. Not Y. Just Z." Say what the thing is and move on.
- **Defining by negation.** "Not arrogance, but calm." "It's not a course, it's a system." "No fluff. No theory. No guesswork." Lead with what the thing is. After drafting, search for "not", "isn't", "rather than" and "instead of"; each one is a candidate for deletion. One exception: a comparison between two named things the reader already knows are different.
- **Three-beat lists.** "Faster. Cleaner. Yours." With three items, put one inside a longer sentence or cut one.
- **Mirrored pairs.** "Same tool. Same time. Different futures." People rarely write this cleanly.
- **The answered question.** A rhetorical question followed by its answer in the next sentence. Leave the question open, or answer it much later.
- **Framing the lesson.** "Here's what I know", "What I've learned is". Say the thing.
- **Observe, then reflect.** Every observation packaged with a neat conclusion. Leave some observations alone.
- **Naming the feeling.** Telling the reader what to feel ("It's heartbreaking"). Give the detail that makes them feel it.
- **The landing.** An ending built to land: "And that changes everything." "That's the whole point." A piece can stop on its last fact.
- **The setup opening.** "In a world where", "I'm reaching out because", "We are excited to". Get to the point in the first three words.
- **Even rhythm.** Every sentence the same length. Follow a long sentence with a five-word one. Use a fragment. Then a longer one again.

## Clear over clever

When the reader does not know the writer yet (a cold email, an ad, a landing page, an introduction), clarity beats style:

- Read each line as a stranger with no context. If it only works for someone who already knows the writer, rewrite it as the literal thing.
- Headlines describe what happens, in order, with nouns a person can picture.
- Name the thing itself: the dashboard, the checklist, the call. Avoid abstract nouns like "solutions", "resources" or "content".

## What reads as a person

- **Odd, specific detail.** "The bench by the fountain that squeaks", where a machine writes "a park".
- **A thought left partly open.** Not everything ties up.
- **Uneven rhythm.** Long and winding, then short.
- **A word choice that is correct and slightly unexpected.**
- **One idea per paragraph.**

## The check, every draft

1. Mechanical pass: the punctuation, words and phrases above, plus "Words I never use" in `VOICE.md`. Run `node bin/trainer.mjs check <file>`, or search by hand.
2. Reading pass: every sentence against the sentence shapes. A clean mechanical pass says nothing about this one.
3. Before you hand it over:
   - [ ] no em dashes, no exclamation marks, no dramatic ellipses
   - [ ] no banned words or phrases
   - [ ] no binary contrasts, negation definitions, three-beat lists or mirrored pairs
   - [ ] no question answered in the next sentence
   - [ ] the first sentence says something; the last one does not try to land
   - [ ] sentence lengths vary
   - [ ] each paragraph holds one idea
