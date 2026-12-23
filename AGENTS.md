# Notes for agents

How to run the site and add a post is in [README.md](README.md). This file explains how to edit a post's text and how to choose its `topic`.

## Writing

Before you show a new or rewritten post, always do two passes over the text, in this order:

1. The [humanizer](.agents/skills/humanizer/SKILL.md) skill.
2. Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). Read the live page: it changes, and the skill is based on an older version. Remove the signs you find, but skip what only applies to Wikipedia articles.

Leave quotes as they are.

## Topics

Every post has exactly one `topic` in its front matter. The keys and labels are in `src/lib/site.ts`; the build fails on any other value.

**A topic says what a post is about, not what form it has.** There is no topic for books, talks or podcasts: a review goes where its subject goes. *The Manager's Path* is about careers, so it is in `people`; *Humankind* is about human nature, so it is in `science`.

| Key | Label | A post belongs here when it is about |
| --- | --- | --- |
| `net` | .NET & C# | The language, its libraries, or keeping a solution tidy. It would interest a .NET developer whatever they host on. |
| `azure` | Azure & operations | What happens once it runs: hosting, data stores, logging, performance. |
| `architecture` | Architecture | Decisions that shape a system: styles, quality attributes, technology choices, patterns. |
| `people` | People & organisations | Leading, coaching, feedback, careers, and how work gets organised between people, teams and companies. |
| `projects` | Projects | Building something, where the building is the story: what was tried, what failed, what was learned. |
| `science` | Science & society | The world outside software: knowledge, behaviour, history, economics, philosophy. |

### When two topics fit

Ask what the reader takes away, and pick the topic of that. Earlier decisions:

- **When You Outsource the Work** is in `people`, not `architecture`: it is about knowledge, contracts and bargaining power.
- **The Ackoff Lectures** are in `people`, not `science`: systems thinking is applied to management and organisations.
- **Classic Problems Have Classic Solutions** is in `architecture`, not `science`: it applies TRIZ to CAP, CQRS and sagas.
- **Exploring options for building REST APIs** is in `azure`, not `net`: the opening question is where to host them.
- **Modern .NET Configuration Practices** is in `net`, not `azure`: it is about the configuration API, wherever the app runs.
- **The Cold War, visualized** and **The Landscape of Consciousness** are in `science`, not `projects`: the visualisation is a way into the subject, not the subject.

### Changing the topics

- Prefer an existing topic. Add one when about five posts share a subject that no topic covers well. The likely next one is building software with AI: the two Arius posts in `projects` are the start of it.
- Split a topic when its posts no longer interest the same reader. That is why Azure is separate from architecture.
- Keep labels short: the filter on `/posts/` has to fit on a phone.
- A key is part of a shareable address (`/posts/?topic=people`). Change the label freely, but leave the key alone.
- Update this file and `src/lib/site.ts` together.
