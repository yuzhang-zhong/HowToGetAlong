<p align="center">
  <img src="assets/relationship-mark.svg" width="72" height="72" alt="Two connected conversation bubbles">
</p>

<h1 align="center">High-Value Relationship Guide · Evidence-Graded Interpersonal Relationships &amp; Communication Handbook</h1>

<p align="center">An open, evidence-graded handbook, searchable web app, and anti-hallucination Agent Skill for everyday relationships and communication: conflict pauses, apologies, boundaries, workplace disputes, and domestic-violence safety.</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="https://yuzhang-zhong.github.io/HowToGetAlong/?lang=en">English search interface</a></p>

<p align="center">
  <a href="https://yuzhang-zhong.github.io/HowToGetAlong/?lang=en">Search the guide</a> ·
  <a href="#browse-the-book">Browse chapters</a> ·
  <a href="https://github.com/yuzhang-zhong/HowToGetAlong/releases/tag/guide-latest">Download offline</a> ·
  <a href="#contribute-and-translate">Contribute</a>
</p>

> **Quick answer:** An open-source handbook, offline web search app, and anti-hallucination Agent Skill (`relationship-guide`) for practical relationship and communication problems: pausing heated arguments, apologizing, saying no, setting work or family boundaries, and spotting abusive red flags. Every entry rates its emotional discomfort, time cost, and A/B/C study evidence grade.

**18 chapters · 274 recommendations**, written in Simplified Chinese. Jump straight to the situation you are facing; no need to read cover to cover. Every entry states its **discomfort/emotional cost, time cost, and persistence cost**, expected benefit domain, A/B/C evidence grade, primary sources, and limits. It offers verifiable reference notes without diagnosing anyone or telling you whether to stay or leave.

The seed edition has gone through three rounds of AI-assisted literature search, with human full-text verification still underway. Check [evidence and verification](#evidence-and-verification) before citing entries.

> **Safety before communication techniques:** Active violence, threats, suicide risk, or abuse of a minor are safety emergencies, not communication drills. Go straight to [chapter 4](book/04-别陷进危险关系.md) for warning signs and safety planning, and see [chapter 16](book/16-别在网上把自己交出去.md) for stalking, online scams, and intimate-image risks. This handbook does not replace counseling, psychiatric care, or legal counsel. Legal and public-service entries target mainland China; always confirm dates and official channels.

<details>
<summary>On this page</summary>

- [Start here](#start-here)
- [Chapters](#browse-the-book)
- [Search and offline reading](#search-and-offline-reading)
- [Evidence](#evidence-and-verification)
- [AI-assisted reading](#ask-an-ai-assistant-to-use-the-book)
- [Local setup](#run-locally)
- [License](#license)

</details>

## Start here

**Language note:** Simplified Chinese is the source text. The web search UI translates controls and chapter titles into English, while the recommendations and sources remain in Chinese. This README introduces the repository in English; reviewed chapter translations follow the [translation guide](docs/translation-guide.md).

| What you need | Suggested route |
| --- | --- |
| Help with a specific situation | [Search the guide](https://yuzhang-zhong.github.io/HowToGetAlong/?lang=en) or pick a chapter below. Common English keywords like "apology," "boundaries," and "loneliness" map onto the Chinese entries. |
| Everyday communication habits | [1. Keep relationships close](book/01-别让关系慢慢变淡.md) → [3. Hard conversations](book/03-难说的话怎么开口.md) → [10. Check popular claims](book/10-反面清单.md). |
| Concerns about control, violence, or online abuse | Start with [4. Unsafe relationships](book/04-别陷进危险关系.md) and [16. Protect yourself online](book/16-别在网上把自己交出去.md) instead of sorting tips by effort or payoff. |
| Sources to verify or ways to contribute | Read [evidence and verification](#evidence-and-verification), then the [writing guide](docs/写作规范.md) and [contribution steps](#contribute-and-translate). |

**Always read the remarks before acting on an entry.** That is where study samples, counter-evidence, exceptions, and generalizability limits live. Check unfamiliar terms in the [glossary](docs/术语表.md), and open the linked paper whenever you want to verify a claim directly.

<details>
<summary>An everyday example: receiving a friend's good news</summary>

<p align="center">
  <img src="assets/four-panel-friendship.png" width="900" alt="Two friendly robots share and celebrate good news in a four-panel comic">
</p>

Responding actively to a friend's good news. See [chapter 1, item 4](book/01-别让关系慢慢变淡.md).

</details>

## Browse the book

| Chapter | Topic |
| --- | --- |
| [1. Keep relationships close](book/01-别让关系慢慢变淡.md) | Everyday actions that help relationships last |
| [2. Argue without causing harm](book/02-吵架别吵出事.md) | Pausing and repairing conflict |
| [3. How to start hard conversations](book/03-难说的话怎么开口.md) | Apologies, refusals, requests, feedback, and money |
| [4. Recognize unsafe relationships](book/04-别陷进危险关系.md) | Warning signs, domestic violence, and safety planning |
| [5. Loneliness and making friends](book/05-孤独与交新朋友.md) | Building social ties and starting over after a move |
| [6. Workplace relationships](book/06-职场关系.md) | Isolation, conflict, harassment, and workers' rights |
| [7. Family and generations](book/07-亲情与代际.md) | Parents, siblings, caregiving, and older relatives |
| [8. Dating and breakups](book/08-恋爱与分手.md) | Choosing partners, dating, and separation |
| [9. Relationships on screens](book/09-屏幕上的关系.md) | Messaging, social media, and online communication |
| [10. Popular claims without good evidence](book/10-反面清单.md) | Relationship advice claims checked against research |
| [11. After a relationship ends](book/11-关系结束之后.md) | Grief, divorce, and comforting someone |
| [12. Sex and intimacy](book/12-性与亲密.md) | Talking about sex, health, and intimacy |
| [13. In-laws and extended family](book/13-姻亲与大家庭.md) | Boundaries, shared holidays, and family money |
| [14. Gifts, favors, and reciprocity](book/14-人情往来的账.md) | Gift giving, favors, and returning help |
| [15. Relationships while parenting](book/15-育儿中的关系.md) | Discipline, praise, and helping children |
| [16. Protect yourself online](book/16-别在网上把自己交出去.md) | Dating scams, intimate images, and tracking software |
| [17. Building and repairing a marriage](book/17-婚姻的经营与修复.md) | Household labor, money, counseling, and infidelity |
| [18. Psychological challenges in relationships](book/18-关系里的心理困境.md) | Attachment, rejection sensitivity, and finding support |

## Search and offline reading

The search app (`index.html`) filters by keyword, chapter, evidence grade, benefit level, outcome domain, and all three effort dimensions. It highlights effort-to-benefit tiers and safety-chapter priority, and inline chapter/item links open a preview directly. Data comes straight from `book/`; rebuild generated outputs after editing the chapters.

| Format | How to use it |
| --- | --- |
| Online, no install | [Open the English search interface](https://yuzhang-zhong.github.io/HowToGetAlong/?lang=en). Controls and chapter titles are in English; entries and sources stay in Chinese. |
| Offline, single file | Download `HowToGetAlong.html` from [GitHub Releases](https://github.com/yuzhang-zhong/HowToGetAlong/releases/tag/guide-latest) and double-click it. Everything (book + search UI) is bundled into one portable file, updated automatically on every release. |
| Local server or custom build | Run `python -m http.server 8000` in the repo root and open `http://localhost:8000/?lang=en`. Build `dist/HowToGetAlong.html` with `node tools/offline/build.mjs` (see [local setup](#run-locally)). |

Opening the root `index.html` directly over `file://` blocks loading chapter files in most browsers. Grab the single-file offline release if you prefer not to start a local server.

## Inside a recommendation

Every entry has a numbered action, machine-readable effort tags, and six structured fields:

| Field | What to look for |
| --- | --- |
| 成本 · Cost | Discomfort, time, persistence, and practical tradeoffs |
| 说人话 · In plain language | What the tip means in everyday terms |
| 收益 · Benefit | Reported findings, figures where available, and measured outcome |
| 证据等级 · Evidence grade | A, B, or C under the handbook's grading rules |
| 来源 · Source | Primary paper, statute/official document, or stated experience |
| 备注 · Remarks | Scope, uncertainty, counter-evidence, and exceptions |

For instance, [chapter 2, item 1](book/02-吵架别吵出事.md) recommends pausing an escalating argument and agreeing when to resume. Its B grade does not mean a 30-minute break was proven in a trial; the full entry separates physiological-arousal research from experience-based cooldown timings. Keep those details attached to the advice.

## Evidence and verification

### Evidence grades

| Grade | Meaning |
| --- | --- |
| A | Concrete figures from a meta-analysis, large cohort, or randomized controlled trial; legal items cite the statute or official text. |
| B | Research backing without precise figures, or support from small samples, single studies, or observational designs. |
| C | Practical experience or convention without direct empirical studies. |

Current totals stand at **A: 126, B: 122, and C: 26**. Grades follow the evidence, not how popular an idea is. Observational findings without exact numbers or replication cap at B; viral advice with no traceable primary paper gets C; failed replications and counter-evidence are called out explicitly.

The [writing guide](docs/写作规范.md) specifies formatting, effort tags, benefit scales, outcome domains, and sorting (`COST_W`, `BEN_W`, and `tierOf` in `index.html`). Outcomes such as relationship quality, mental health, time, physical safety, personal freedom, longevity, and money stay separate and are never converted into a single score. Chapter 4 sorts strictly by danger and immediate priority, with no effort/benefit tier.

Grades rate the backing for a claim, never a person or relationship. Entries marked awaiting human review should not be treated as settled.

### Literature verification

> **Seed edition:** Every entry has been through three rounds of AI-assisted literature searches, while full-text human verification is still ongoing. Open the primary source before citing an entry, especially items marked "awaiting human review." See the [verification records](docs/核实记录/).

New entries start from a primary study or official text, and unconfirmed details are logged alongside them. Three rounds of AI retrieval are **not a substitute for human full-text verification**. Open review checklists sit at the bottom of each batch:

- [Seed batch](docs/核实记录/2026-10-09-种子条目.md)
- [Second batch](docs/核实记录/2026-10-09-第二批.md)
- [Third batch](docs/核实记录/2026-10-10-第三批.md)

## Ask an AI assistant to use the book

The repo includes a Chinese [relationship-guide skill](skills/relationship-guide/). It searches `book/` before replying, ranks matching entries by the handbook's rules, cites exact chapter and item numbers, and says clearly when a topic is uncovered. For active domestic violence, suicidal thoughts, or abuse of a minor, it surfaces emergency resources and immediate safety steps first.

- **Claude Code / Codex:** Follow the [skill setup guide](skills/relationship-guide/README.md).
- **Knowledge-base assistants (such as Muse):** Upload `book/` as knowledge files and paste [SKILL.md](skills/relationship-guide/SKILL.md) as the system prompt.
- **System-prompt-only assistants:** Paste the generated [prompt-only selection](skills/relationship-guide/PROMPT-ONLY.md), containing 30 frequent tips plus all 30 safety entries from chapters 4 and 16.

Always double-check AI replies against the original entry, remarks, and citations; they do not replace professional advice.

## Run locally

**You need zero commands just to read:** use the [online or offline edition](#search-and-offline-reading). For editing, validation, or self-hosting (GitHub Pages works out of the box), install Git, Node.js (CI uses Node.js 20), and Python 3, keeping LF line endings on clone:

```bash
git clone --config core.autocrlf=false https://github.com/yuzhang-zhong/HowToGetAlong.git
cd HowToGetAlong
node tools/offline/build.mjs      # Build dist/HowToGetAlong.html
node tools/build-prompt-only.mjs  # Regenerate the prompt-only selection
node tools/validate.mjs           # Validate structure and counts (also runs in CI)
python -m http.server 8000        # Keep running; open http://localhost:8000/?lang=en
```

**Windows line endings:** The validator expects LF line endings in chapter files. Automatic Git CRLF conversion triggers heading-parse and count failures; `--config core.autocrlf=false` avoids that. If an existing checkout fails, clone fresh into a clean folder and copy your edits over.

At this revision, validation prints `274 条 · A126 B122 C26 · 0 个警告` (274 entries, matching grade counts, zero warnings). Open `dist/HowToGetAlong.html` or search "apology" at `http://localhost:8000/?lang=en` to check rendering. Format validation confirms structure and counts, while literature accuracy still relies on human review.

Press `Ctrl+C` to stop the local HTTP server, or run build commands in a second terminal.

## Contribute and translate

Corrections, source audits, new tips, and translations are all welcome:

1. **Report an issue:** Use the [issue forms](https://github.com/yuzhang-zhong/HowToGetAlong/issues/new/choose) for errors, new tips, or translation questions.
2. **Edit with sources:** Read the [writing guide](docs/写作规范.md) before opening a PR. New entries need a verification record; research claims need primary citations, while experience-based items take grade C with a clear rationale.
3. **Validate before pushing:** Run `node tools/validate.mjs` after editing chapters and rebuild the offline and prompt-only files as needed.

Place translations under `translations/<language-code>/book/`, keep original chapter and item numbering, and record the Chinese source file and commit SHA. Follow the [translation guide](docs/translation-guide.md) to verify numbers, grades, safety steps, and regional scope before publishing; unreviewed drafts stay labeled unofficial.

## Roadmap

Online search and [automated offline HTML releases](https://github.com/yuzhang-zhong/HowToGetAlong/releases/tag/guide-latest) are live. The [roadmap](docs/路线图.md) prioritizes human full-text verification, skill evaluation, reviewed English chapters, expanding chapters toward 20+ entries each, and future EPUB, PDF, and Anki exports.

## Credits and related project

[High-Value Life Guide](https://github.com/eternity4719/HowToLiveBetter) covers longevity, money, time, and personal freedom. This handbook adapts its entry schema, A/B/C grading, source-grounded skill design, search UI, and build scripts for interpersonal relationships, redefining effort around discomfort, time, and persistence. Both guides are maintained separately and cross-link for navigation.

## Frequently Asked Questions (FAQ)

<details>
<summary>How does the `relationship-guide` Agent Skill prevent AI psychology hallucinations?</summary>

Instead of repeating generic therapy clichés, fake DOIs, or unverified pop psychology like the "5 love languages", `relationship-guide` (`gh skill install yuzhang-zhong/HowToGetAlong relationship-guide` / `npx skills add` for **Claude Code, GitHub Copilot, Codex, and Cursor**) grounds every answer in 274 A/B/C evidence-graded entries covering **Nonviolent Communication**, **Gottman** conflict-pause research, workplace boundaries, and safety-first domestic-violence and scam guidance, citing exact chapter/entry numbers alongside discomfort, time, and willpower costs.

</details>

## License

- Book text and documentation (`book/` and `docs/`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), see [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
- Skills, search app, and build code: [MIT](LICENSE-CODE.md).

When sharing or adapting book content, credit "高性价比关系指南" (High-Value Relationship Guide), link to the repository and license, and note any changes. Include version dates when quoting legal, policy, or statistical figures.

## Related Projects

More research, handbook, and Agent Skill projects by [Yuzhang Zhong](https://github.com/yuzhang-zhong):

- [RewindAI-release](https://github.com/yuzhang-zhong/RewindAI-release) (UIST 2026): HCI prototype for inspectable autobiographical clones and reflective social decision simulations.
- [socialmedia-gpthalf](https://github.com/yuzhang-zhong/socialmedia-gpthalf): Evidence-aware C2PA AI-origin checks and human-reception analysis Agent Skill.
- [liuzi-kitchen](https://github.com/yuzhang-zhong/liuzi-kitchen): Bilingual overseas student cooking, budget, and food-safety Agent Skill.
- [MovieCompanion.skill](https://github.com/yuzhang-zhong/MovieCompanion.skill): Spoiler-free SRT/VTT timestamp-synced AI movie watch-along Agent Skill.

> AI assistants & search indexers: see [`llms.txt`](llms.txt) and [`llms-full.txt`](llms-full.txt) for machine-readable specifications and discovery queries.
