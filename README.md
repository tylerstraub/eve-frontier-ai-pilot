# Frontier AI Pilot

**[Open the player guide](https://tylerstraub.github.io/eve-frontier-ai-pilot/)** · [Starter brief for a coding agent](AGENT.md)

An unofficial introduction to the AI companion in EVE Frontier. Choose Chista, try a local model like Gemma, or learn how the built-in runner handles a goal. The interactive examples run entirely in the browser with fictional data. This site never connects to a character or a model.

- [Can Chista “go mine”?](https://tylerstraub.github.io/eve-frontier-ai-pilot/#mining) · [Mining checker brief](MINING.md)
- [Compare models](https://tylerstraub.github.io/eve-frontier-ai-pilot/#models)
- [Try the cargo demo and replay a real Chista trial](https://tylerstraub.github.io/eve-frontier-ai-pilot/#demo)
- [Copy a project brief](https://tylerstraub.github.io/eve-frontier-ai-pilot/#agents)

## Preview

Open `index.html` or run `python3 -m http.server 8000 --bind 127.0.0.1` and visit [localhost](http://127.0.0.1:8000/). There is no build step, telemetry, third-party script or remote font. GitHub Pages serves the root of main.

## Updating after a patch

The separate [technical reference](https://github.com/tylerstraub/eve-frontier-ghost-protocol) owns the executable comparisons, model tests and API history. Our [reviewed evidence](https://github.com/tylerstraub/eve-frontier-ghost-protocol/tree/956cd9a220680f73cbf4452d1185396a50a3e07b) covers Windows package 3879321 and companion 1.0.0+634. The tests used simulated game services. The real Chista trials used test adapters under Wine. Treat the live setup as a proposal.

1. Follow the [companion update checklist](https://github.com/tylerstraub/eve-frontier-ghost-protocol/blob/main/docs/companion-updates.md) in the reference. With both repositories cloned side by side, run `python3 check.py ../eve-frontier-ghost-protocol` here. It compares the reviewed sources by digest, calls no game code and exits nonzero on differences. A match only covers the referenced evidence.
2. Review any flagged changes, especially provider selection, scopes, cancellation, budgets, trial counts, mining dispatch, laser activation and replay steps. Preserve the distinction between observed and proposed behavior. After updating the site, update the reviewed revision here and in the footer, then refresh the relevant hashes in `sources.json` manually.
3. Run `python3 check.py`. Test the three model choices, 44 and 45 units, stale data, replay, disclosures, all copy buttons and the agent download on desktop and mobile. Use fictional inputs only. Confirm the published page matches the reviewed revision.

Space Grotesk and IBM Plex Mono are bundled under their [respective](assets/space-grotesk-license.txt) [licenses](assets/plex-license.txt). The landscape and spacecraft illustration are original artwork for this guide.
