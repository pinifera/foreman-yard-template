---
id: doc:start
kind: tour
title: The tour
status: active
normative: true
tier: 0
long: true
related: doc:platform
---

# The tour

Three stops, read in order before acting. Everything they point at is lookup.

## What this is

This tree is your organisation's yard: the smallest set of pages Foreman reads before it can run a
board for your team. It holds what the team has decided about the product and how work on it is
done, and nothing that a test or the code can say better. Foreman finds this repository by itself,
reads it, and keeps its settings here, so a change to how the team works is a pull request to this
tree, recorded in its history like any other.

It starts nearly empty on purpose. No service is named yet: add a page under
`services/<name>/service.md` for each service the engine should know, naming the repository its
code lives in. There is one delivery phase, `launch`, and one always-on lane beside it for upkeep of
the build loop itself. Rename the phase, add more after it, and write its exit line once the team
knows what done looks like.

Three things are true of every page in this tree. Each one carries front matter naming its id, its
kind, its title, its status and whether it binds anyone. Each one is short enough to read whole in a
minute or two. And each one says something a reader needs before acting, so a page that nothing
reads is better deleted than kept.

A reader who wants more than this should not expect to find it here. The yard stays small because
the contract it proves is small, and adding pages that nothing reads would only hide which ones
matter.

**Where to look next.** `PLATFORM.md` is the index, and the next stop says how work is done.

## How work is done

Work is recorded as an item on the board. An item says three things: what is true now, the name of
one test that passes when the work is done, and optionally the paths it will touch. The form that
files an item asks exactly those questions, and an item missing the first two is not ready to build.
A question that has no test yet is research, and a choice between options is a decision; neither is
built directly.

A builder takes one item at a time, on its own branch. The builder writes the named test first and
runs it, and it must fail for the reason the item gives. Then the builder changes only the paths the
item names until the test passes, runs the local checks, and opens a pull request that says which
item it closes. The builder never merges its own work.

Someone other than the builder gives the verdict. That reader runs the named test at the head of the
branch and on a trial merge with the default branch, and reports green or red. Green merges; red goes
back to the builder with the lines that failed.

Status is never written down by hand. Whether an item is being worked on is read from its assignee
and its branch, whether it is in review from its pull request, and whether it is done from a test on
the default branch. A page that claims a status is wrong the day the work moves, so none does.

**Where to look next.** `product/phases.md` says which work comes first, and the item form under
`.github/ISSUE_TEMPLATE/` is what files an item.

## Where things live

This tree is laid out so that each question has one place to be answered. The index is
`PLATFORM.md`, at the top, and it links to every page a reader might need. This tour is `START.md`,
beside it, and it is the only reading required before acting.

The order of the work is `product/phases.md`. It lists the delivery phases in the order they are
built, names the current one, and says how many phases past it may be started early; here that
number is zero. Each phase has a section with an exit line saying when it is done. Beside the phases
sits one always-on lane, for upkeep of the build loop itself, which is never held back by the phase
window.

Each service has one page, under `services/<name>/service.md`, naming the repository its code lives in. Here there is none yet. A further service gets a directory and a page beside it, and nothing else would move.

The item form is `.github/ISSUE_TEMPLATE/item.yml`. The board reads the fields it defines, by their
labels, so renaming a label on the form renames it for every reader. The yard's own name and owner
are in `foreman.config.json`, at the top of the tree; that file is what tells the engine whose board
this is. Its `doneGate.humanLogin` is the yard's main person, the member a person gate names and
asks; `acme-human` here is the kit's placeholder. Setting up a yard asks for that person and writes
their login, refusing one who is not a member of the organisation. The yard check refuses a
`foreman.config.json` with no `humanLogin`, or one still holding the placeholder. A yard that has
neither gets one Needs-you card, "Who is this yard's main person?", and the yard owner changes the
main person later in Settings, under Main person; no one edits this file by hand for it.

A pull request merges on its closing-test verdict, the check named `verdict / verdict` that `ci.blocking` in `foreman.config.json` lists.

The done gate asks a human to apply two labels, which nothing else creates: `grant-reviewed`, a human's release of a pull request the gate refuses, and `invented-ok`, a human's acceptance of the invented values a pull request lists.

**Where to look next.** Nowhere: this is the last stop. Read `PLATFORM.md` for the index, then the
service pages.
