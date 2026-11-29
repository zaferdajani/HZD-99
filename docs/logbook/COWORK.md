# Firing the logbook on the owner's Higgsfield pack

Higgsfield gives its unlimited-image packs only to Claude chat, Claude Cowork and ChatGPT — never to
Claude Code (refused 2026-11-29: "You are using Higgsfield from Claude Code, where unlimited
generations are not available"). So the pictures are made like this:

1. **Claude Code** writes the prompts (`node tools/logbook.cjs`) and the batch files
   (`node tools/logbook.cjs --batches <stage>`), imports every reference picture into Higgsfield
   (`media_import_url` on the repo's raw URL → `docs/logbook/media.json`), and pushes to `main`.
2. **The owner** opens Claude Cowork (or a Claude chat) with the Higgsfield connector on, and pastes
   the message below, with the stage name filled in.
3. **Claude Code** reads the finished pictures from the Higgsfield history (`show_generations`,
   matched to the job by its exact prompt), archives them (`tools/logbook-take.cjs`) and posts them to
   the approval page. Approvals land in `docs/logbook/approved.json` and open the next stage.

## The message to paste — first round: every approval picture, and the hero in her gear (140 pictures)

```
Fire my CLAWBYTE logbook pictures on my Higgsfield unlimited image pack. Do not change any prompt.

There are two folders of batch files:
  A) https://raw.githubusercontent.com/zaferdajani/HZD-99/main/docs/logbook/batches/approve/
  B) https://raw.githubusercontent.com/zaferdajani/HZD-99/main/docs/logbook/batches/gear/
Each folder has an index.json whose "files" lists its batch files (01.json, 02.json, ...).
Do folder A first, then folder B.

For each batch file, in order:
1. With sandbox_exec run:  mkdir -p ~/logbook && curl -sSfL -o ~/logbook/<folder>_<NN>.json <folder URL><NN>.json
2. Call generate_image_batch with requests = {"ref": "sandbox:~/logbook/<folder>_<NN>.json#/requests"}.
   Every request already has use_unlim: true. Never spend credits: if Higgsfield refuses the
   unlimited pack, stop and tell me why.
3. Wait for that batch with jobs_wait until every job is finished, then go to the next file.

Keep going without asking me between batches. When all files are done, tell me how many pictures
finished and which batch files and indices failed. Do not show the gallery for every batch.
```

Later rounds (after the approvals): the same message with the folders `turn/`, `parts/`, `pose/`, `vfx/`.
