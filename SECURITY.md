# Security Policy

## Reporting a problem

Please open an issue at https://github.com/yuzhang-zhong/HowToGetAlong/issues.
If the details should not be public, open an issue that only asks for a private way to reach me and leave the details out. I'll reply there.

Fixes go to the `main` branch; only the latest version there is supported.

## What the plugin does on your machine

The relationship-guide skill is Markdown only: it has no scripts of its own.

- **Reads:** the book chapters in `book/` and the chapter table in `README.zh-CN.md`, from the plugin folder or a copy you already have.
- **Network:** only when no local copy of the book is found. Then the skill asks your coding agent to run `git clone --depth 1 https://github.com/yuzhang-zhong/HowToGetAlong.git` into your temp folder, or to download single chapters from `raw.githubusercontent.com`. Nothing is sent to that server except the request for the file.
- **Writes:** nothing, apart from that temporary copy of the book.

The website, offline build and tools elsewhere in this repository are not part of the plugin and are not run by the skill.

## What you share

Relationship questions are personal. What you tell your coding agent goes wherever the agent sends its context, for example to the model provider you use. The plugin itself stores nothing.

## Safety situations

The skill is a handbook, not a crisis service. When someone is in danger, at risk of self-harm, or a child is being harmed, it gives emergency resources first. Those resources are for mainland China (110, 12356); outside China, use your local emergency number.
