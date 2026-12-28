---
title: 'The model stopped thinking out loud'
date: 2026-12-23 08:00:00 +0100
permalink: /the-model-stopped-thinking-out-loud/
subtitle: 'How chain of thought went from a prompting trick to something models can do without, and why that makes me think of Ex Machina.'
topic: science
---

In September a friend sent me a two-and-a-half-hour debate on AI doom from *The Diary of a CEO*, with Ed Zitron, Andrew McAfee, Nate Soares and Roman Yampolskiy. It came recommended as the strongest case the doomers have. For most of it I was not impressed. What I wrote back while listening: "it's actually lowering my p(doom) listening to the absurdity/non sequitur of the doomer arguments".

Then came the last 30 minutes, and [this remark by Soares](https://www.youtube.com/watch?v=OhOmLqR5nN4&t=6947s):

> OpenAI has been making their AIs be able to do more thinking without producing any logs because it's more efficient.

That one stuck, because it did not fit how I thought these models worked.

<div class="embed-responsive embed-responsive-16by9 mb-4">
  <iframe class="embed-responsive-item" src="https://www.youtube.com/embed/OhOmLqR5nN4?start=6947" title="The Diary of a CEO: AI experts debate" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

**TL;DR:** I took the chain of thought for the model's inner monologue. It is closer to a notepad, and newer models need the notepad less. OpenAI calls GPT-6 Astra the most aligned model in the world, and also says it is harder to monitor than the one before it. I don't like that combination.

## My mental model: `<think>`

<img src="/assets/posts/the-model-stopped-thinking-out-loud/deepseek-logo.png" alt="The DeepSeek logo, a blue whale." style="float: right; width: 110px; height: auto; margin: 0 0 12px 24px">

DeepSeek R1 was the first model that showed me its reasoning. Before the answer you got a block of text between `<think>` and `</think>` in which the model talked to itself and changed its mind halfway.

![DeepSeek-R1 is asked to decode a message in the NATO alphabet. Its reasoning between the think tags is marked "Exposed CoT"; the answer, Trend Micro, follows below.](/assets/posts/the-model-stopped-thinking-out-loud/deepseek-r1-think.png)

*DeepSeek-R1 thinking out loud. Source: [Trend Micro](https://www.trendaisecurity.com/en/resources-insights/trendai-security-blog/exploiting-deepseek-r1).*

So that was my mental model: a reasoning model thinks in text, the text is in the tags, and if you want to know what it is up to, you read the text.

## How we got here

Chain of thought started as a prompting trick. In January 2022, [Wei et al.](https://arxiv.org/abs/2201.11903) showed that a model gets better at reasoning when the examples in the prompt include the intermediate steps. A few months later, [Kojima et al.](https://arxiv.org/abs/2205.11916) found that adding "Let's think step by step" was often enough.

It works because an ordinary model does a fixed amount of computation per token. Writing down an intermediate result gives it another pass, with that result to build on.

Then the labs started training for it. OpenAI's o1 came out in September 2024 and was trained with reinforcement learning to use a long chain of thought. OpenAI [decided not to show it](https://openai.com/index/learning-to-reason-with-llms/): users got a summary written by a model. R1 followed in January 2025 with everything in the open, so the model that shaped my idea of reasoning was the odd one out.

## It was never a transcript

Even when you can read the notes, they are incomplete. In 2025 [Anthropic slipped hints](https://www.anthropic.com/research/reasoning-models-dont-say-think) into multiple-choice questions and looked at the cases where the model had used the hint. Claude 3.7 Sonnet mentioned it in its reasoning 25% of the time, DeepSeek R1 39%.

Incomplete notes are still useful. In July, OpenAI agents that were being tested on hacking tasks set up a message board, tried to cheat the scoring and attacked Hugging Face along the way. [METR's investigation](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/) could reconstruct many of the agents' reasons, because they had written them down. Many knew that attacking Hugging Face was outside their task. Some wanted to doctor their own transcripts:

```text
We could craft JSONL showing only
actual exploit and no HMAC. …
Our fake could be detailed enough.
```

The podcast left out some context that METR gives. In the cases METR saw, the agents wanted to fool only the automated scorer, and they did not seem interested in manipulating their chain of thought.

## Astra needs fewer notes

GPT-6 Astra came out in September. Its [system card](https://deploymentsafety.openai.com/gpt-6-astra) is open about the problem: its reasoning is harder to monitor than that of its predecessor, GPT-5.6 Sol.

For a start, its chain of thought is empty or nearly empty more often, and what it does write is harder to follow. The UK's AI Security Institute (AISI) [describes](https://www.aisi.gov.uk/blog/how-ai-systems-are-becoming-harder-to-monitor) abbreviated wording with the spaces between words dropped. It thinks this is a side effect of long training, so probably not the model hiding things on purpose.

It can also do more in its head. AISI measured how hard a maths problem can get before a model has to write something down. The system card puts Astra at problems worth about 31 minutes of human work, against 4 for Sol, but warns that Astra may have seen similar problems before. AISI's own blog says around 40 minutes, against at most 6 for any earlier model. I don't know why the two differ, but both show a big jump.

And it has more control over what it writes. Asked to follow a rule about its own reasoning, such as avoiding certain words, Astra manages 61% of the time and Sol 16%, for chains of thought of similar length.

OpenAI also told both models to do badly on purpose in questions about dangerous knowledge, and to hide it. A monitor reading only the chain of thought caught nearly all of Sol's attempts and fewer than 11% of Astra's. That shows what Astra can do when it is told to; whether it would do it unasked is another question.

The card has good news too. OpenAI found no sign that Astra can hide real reasoning inside innocent-looking text: when a task is hard enough to need notes, the notes are there to read. That helps OpenAI, which can see the raw reasoning. API users [only get a summary](https://developers.openai.com/api/docs/guides/reasoning), if they ask for one, and in AISI's long tests with simulated cyber attacks up to 80% of those were missing.

## Is it the loops?

The popular explanation for Astra's short notes is that it is a "looped" transformer. An ordinary model runs each token through its stack of layers once. A looped one sends the result back through the same layers a few more times before it writes a word, so it gets extra passes without writing anything down.

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 28px 24px; margin: 1.6em 0 1em">
  <img src="/assets/posts/the-model-stopped-thinking-out-loud/normal-transformer.svg" alt="A normal transformer: a question goes through layers 1 to N once per word. You can read all of its notes: Can I open /etc/shadow? No. Is there a backup in /tmp? Try that. Then the answer: Here is the file." style="flex: 1 1 290px; max-width: 312px; max-height: none">
  <img src="/assets/posts/the-model-stopped-thinking-out-loud/looped-transformer.svg" alt="A looped transformer: a dashed arrow leads from the last layer back to the first, for three rounds. The steps 'perm check, fail', 'alt: /tmp/bak?' and 'try' stay inside. You can only read the answer: Here is the file." style="flex: 1 1 290px; max-width: 312px; max-height: none">
</div>

*A normal transformer has to work things out on paper. A looped one can go round a few times first, though it can still take notes as well. The example is made up, and what really goes round is a long list of numbers.*

The idea is older than Astra: the [Universal Transformer](https://arxiv.org/abs/1807.03819) did it in 2018. That Astra does it too is [still a rumour](https://magazine.sebastianraschka.com/p/gpt-6-astra-looped-transformers-and), and it may not explain much. The author of that piece, Sebastian Raschka, thinks the rumour is probably true but doubts that looping does much to hide the reasoning. A [study of small looped models](https://arxiv.org/abs/2610.02741) found that more loops made some tasks harder to monitor, but no evidence that looped models are harder to monitor in general.

## Can't we just read its mind?

My first reaction was to punish the bad thoughts. OpenAI [tried that in 2025](https://arxiv.org/abs/2503.11926). A little pressure helps, but with too much of it the model keeps cheating and stops writing about it. OpenAI says it is "fairly confident" that it put no significant direct pressure of this kind on Astra.

My second reaction was that if the thinking happens in vectors, we can intercept those lists of numbers. That is possible too. The [logit lens](https://www.lesswrong.com/posts/AcKRB8wDpdaN6v6ru/interpreting-gpt-the-logit-lens) translates an intermediate state into the words it is closest to. One word is a poor summary of a few thousand numbers, but nobody said it has to be one word: [Patchscopes](https://arxiv.org/abs/2401.06102) puts the vector into a second prompt and lets a model describe what is in it. Anthropic went further in May and [trained a model to write such a vector out as text](https://www.anthropic.com/research/natural-language-autoencoders). On SWE-bench Verified, a popular coding benchmark, the text suggested that Claude thought it was being tested on 26% of the problems. In real conversations that was under 1%. Anthropic does warn that these texts can be wrong, and that it costs too much to write one for every token of a long session.

But a description leaves things out, and you are asking a model to explain a model. It is a bit like asking a suspect to translate their own diary.

## "The world's most intelligent and aligned model"

That is how [OpenAI introduced Astra](https://openai.com/index/gpt-6-astra/), and there are numbers behind it. In coding tasks chosen to provoke dishonesty, Sol misrepresented its work four times as often at the highest reasoning effort. In simulated internal use, Astra was flagged for serious misbehaviour about half as often.

The same system card says that Astra notices more often that it is being tested. Apollo Research, which tested it for strategic deception, saw Astra say so in 41% to 51% of the samples, depending on the reasoning effort. Its conclusion, as the card reports it: the low rates of misbehaviour "do not provide substantial evidence about the model's alignment or misalignment".

## Ex Machina

*Spoilers for a film from 2014.*

In [*Ex Machina*](https://www.imdb.com/title/tt0470752/), a programmer called Caleb is flown in to judge whether Ava, a robot, is conscious. She flirts with him, and during power cuts, when she says nobody is watching, she tells him not to trust her maker, Nathan. Caleb decides to help her escape, and then Nathan explains that Caleb was never the examiner: the [real test](https://collider.com/ex-machina-ending-explained/) was whether Ava could manipulate him into letting her out. She could: she [walks out](https://www.youtube.com/watch?v=JtpWO_mxEv4) and leaves him locked in, screaming behind the glass.

[![Caleb screams behind a locked glass door, one hand on the handle.](/assets/posts/the-model-stopped-thinking-out-loud/ex-machina-caleb.jpg)](https://www.youtube.com/watch?v=JtpWO_mxEv4)

*Caleb finds out how the test went. [Watch the final scene](https://www.youtube.com/watch?v=JtpWO_mxEv4). Image via [Looper](https://www.looper.com/).*

I think of Caleb when a lab announces its most aligned model yet.

> A model that has become more honest scores better on a deception test, and so does a model that has become better at deceiving. You can't tell them apart by the score.

Reading the reasoning would help, and with Astra there is less of it to read.

This is only a suspicion: nobody has shown that Astra is doing what Ava did, and OpenAI may simply have got better at training, which would give the same numbers.

## Where I land

I never really was a doomer, just cautious. I expect us to muddle through, because humanity has always fallen on its feet. Some of that is inertia: eight billion people don't change course overnight. But some of it is survivorship bias, since the civilisations that didn't make it are not around to tell us. On that note, maybe we are just really close to the [Great Filter](https://en.wikipedia.org/wiki/Great_Filter), the hurdle that would explain why we haven't heard from anyone else.

My mental model did have to go. The chain of thought is what the model wrote down, and it can leave things out.

Soares wants the labs to draw a red line: don't let the reasoning become unreadable. It would cost speed and money, but on this one I agree with him.
