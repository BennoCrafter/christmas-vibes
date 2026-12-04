# christmas-vibes

A Claude Code skill that adds a Christmas look to any project: falling snow, a reindeer sleigh flying past now and then, and a snowman who does tricks when tapped and throws a snow explosion when held.

## Install

```sh
git clone https://github.com/BennoCrafter/christmas-vibes
ln -s . ~/.claude/skills/christmas-vibes
```

## Use

In a project, run `/christmas-vibes` or ask Claude to make it festive. It looks through the project, asks when the look should be active, where the snowman stands and how to check the result, then adds it.

## Preview

```sh
cd references/web && python3 -m http.server
```

Open <http://localhost:8000/example.html?date=2026-12-24>.

## Files

- `SKILL.md`: the skill itself.
- `references/web/`: the plain JS + CSS sample Claude ports into projects (`christmas.js`, `christmas.css`, `example.html`).
