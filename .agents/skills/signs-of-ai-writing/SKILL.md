---
name: signs-of-ai-writing
description: |
  Check a text against Wikipedia's "Signs of AI writing" and remove the signs.
  Use on every new or rewritten blog post, after the humanizer skill. Covers the
  newer signs that humanizer lacks: 2026 vocabulary, evenly short sentences,
  hedging disclaimers and "rather than" framing.
license: CC-BY-SA-4.0
---

# Signs of AI writing

The second pass over a post, after [humanizer](../humanizer/SKILL.md). Humanizer is based on an older version of the same Wikipedia page and has before/after examples for the older signs. This skill has the full checklist in short form, with the newer signs first.

## How to do the pass

1. **Check for a newer version of the page.** This summary is based on revision 1393530099, read on 28 December 2026.

   ```sh
   curl -s -A "generic-client/1.0" "https://en.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=ids|timestamp&format=json&titles=Wikipedia:Signs_of_AI_writing"
   ```

   If the number differs, open `https://en.wikipedia.org/w/index.php?diff=cur&oldid=1393530099` and look for new or changed signs. Apply those too, and update this file with the new revision number. Anyone can edit the page, so skip additions that are jokes or have no examples. No network? Use the checklist below and say so.
2. **Read the whole post** and list each sign you find with the sentence it is in. Do not only search for words: most signs are about how a sentence is built.
3. **Fix them.** Say the same thing more plainly. Do not swap a listed word for a fancier synonym.
4. **Read the post again** from top to bottom. Fixing one sign often creates another, such as a row of short sentences.
5. **Report** what you changed and what you left on purpose.

## Do not change

- Quotes, code and text from sources.
- Facts, numbers, links, and caveats that a claim needs in order to be true.
- The author's own words, jokes and opinions. Never invent an opinion or experience to sound human.

One sign on its own proves nothing. Look for several together, and leave a sentence alone if the fix makes it worse.

## Newer signs (mid-2026 and later)

- **Vocabulary (weak sign):** challenge, clearer, dependable, echoed, foster, leverage, matters, multifaceted, practical, prioritize, quietly, steady, universally. The page has hidden this entry since late December 2026, because its source does not mention these words. Do not rewrite a sentence for one of them alone.
- **Even, short sentences:** nearly every sentence has 8 to 20 words, with only full stops and commas. This comes from the same hidden entry, so only fix it where a passage reads monotonously. Mix in longer sentences and other punctuation.
- **Hedging disclaimers:** "X should be treated as … rather than …", "this does not (by itself) establish that …", "should not be confused with". Keep a caveat only if the reader would otherwise believe something false, and say it once.
- **Correcting nobody:** "Rather than A, it does B" or "It is B rather than A", when nobody claimed A.
- **Vague links:** "associated with", "connected to", "in connection with". Say what the relation is.
- **Sources as the subject:** "Records list X as …", "The website describes X as …". State the fact and link the source.

## Content

- **Inflated importance:** stands as, is a testament to, pivotal, key role, underscores, reflects a broader, sets the stage for, turning point, evolving landscape, shaped the debate about.
- **Tacked-on analysis:** a sentence that ends in "highlighting …", "ensuring …", "reflecting …", "contributing to …".
- **Vague authorities:** experts argue, observers note, industry reports, critics say. Name the source, and do not turn one source into many.
- **Name-dropping media** to show that something matters.
- **Advertising tone:** vibrant, rich, groundbreaking, renowned, nestled, boasts, showcasing, seamless.
- **Formula endings:** "Despite these challenges …", "Future outlook", "In conclusion", or a last sentence that repeats the paragraph.
- **Gap filling:** saying that information is unavailable and then guessing it.

## Language

- **Older vocabulary, 2023 to mid-2026:** additionally, align with, bolstered, crucial, deep dive, delve, emphasizing, enduring, enhance, fostering, garner, highlight (verb), interplay, intricate, landscape (figurative), meticulous, pivotal, robust, showcase, tapestry, testament, underscore, valuable, vibrant.
- **Avoiding "is" and "has":** serves as, stands as, functions as, represents, features, offers.
- **Negative parallelism:** "not only X but also Y", "it's not X, it's Y", "no X, no Y, just Z".
- **Rule of three:** three adjectives or three short phrases where one or two would do.

## Style

- Title Case In Headings.
- Bold in the middle of prose, or lists where every item starts with a bold label.
- Em dashes. Common until September 2026; newer models avoid them, so a text without them can still be AI text.
- Emoji in headings or lists.
- Text meant for the user: "I hope this helps", "Let me know", "Would you like …", unfilled placeholders.

## What human text has more of

- Plain "is", "has" and "there is".
- Simple verbs: wrote, moved, used, tried.
- Definite claims: "the first", "the only", "one of the best".
- Qualifiers such as "very" and "perhaps", and the odd wordy phrase such as "in order to".

Do not sand these off.

## Not signs

Correct grammar, dry prose, formal words that are not on the lists, or a single "however".

## Source

Summary of [Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) by its contributors (WikiProject AI Cleanup), shortened and adapted for blog posts. Licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
