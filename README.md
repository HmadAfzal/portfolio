# Portfolio

Personal portfolio built on [chanhdai.com](https://github.com/ncdai/chanhdai.com)
(MIT, Copyright (c) 2026 Chánh Đại), trimmed down to: header, hero, overview,
GitHub contributions, About, Blog, Stack, Experience, Education and Projects,
plus a chat widget (UI only).

## Run

```bash
pnpm install
pnpm dev
```

## Where to edit

| What                         | File                                                  |
| ---------------------------- | ----------------------------------------------------- |
| Name, bio, taglines, avatar  | `src/features/portfolio/data/user.ts`                 |
| Social links                 | `src/features/portfolio/data/social-links.ts`         |
| Stack                        | `src/features/portfolio/data/tech-stack.tsx`          |
| Experience / Education       | `src/features/portfolio/data/experiences.tsx`, `education.ts` |
| Projects                     | `src/features/portfolio/data/projects.tsx`            |
| Blog posts (MDX)             | `src/features/doc/content/blog/`                      |
| Chatbot backend              | `src/components/chat/chat-api.ts` (`sendChatMessage`) |

Search for `TODO` to find placeholders (experience bullets, a few project links).
Set `NEXT_PUBLIC_APP_URL` in production and update `SOURCE_CODE_GITHUB_REPO`
in `src/config/site.ts` once your repo exists.

## Credit

The code is MIT licensed (see `LICENSE`, keep it). The original author's name,
logo and personal assets are not covered by that license and have been replaced.
