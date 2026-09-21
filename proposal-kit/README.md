# UK Trade Leads proposal kit

This is the reusable proposal source for client-specific UK Trade Leads growth pages.

The quickest path is now a public prospect URL. The reusable `$uktl-client-proposal` skill researches the site, creates a draft intake, and prepares the branded page and review packet without publishing or messaging the prospect:

```bash
node /Users/jack/.codex/skills/uktl-client-proposal/scripts/start-proposal.mjs \
  --url https://prospect.example \
  --out /absolute/prospect-proposal
```

For a controlled local build, create a config from the example, fill the client-specific fields, then build the static page into its own output folder:

```bash
cp proposal-kit/configs/example.json proposal-kit/configs/client-name.json
node proposal-kit/build.mjs \
  --config proposal-kit/configs/client-name.json \
  --out client-proposal-folder
```

The renderer keeps the UK Trade Leads shell consistent and makes the client identity, priorities, evidence, pipeline, offer, ownership wording and FAQ configurable. The generated folder is static and can be deployed to Cloudflare Pages or another static host after explicit review and release validation.

Use the global `$uktl-client-proposal` skill for the URL-first intake, evidence, content validation, design QA and publication boundary. No client message is sent by the kit.

The distributable skill package is [`uktl-client-proposal.skill`](./uktl-client-proposal.skill). Install or share that file when the reusable workflow needs to move to another Codex workspace.
