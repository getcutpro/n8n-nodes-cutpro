# Changelog

## 0.2.0 (2026-12-31)

- Added operations for most of the Cut.Pro API, over 200 routes in all, so you can clip videos and lives, publish to social networks, transcribe, edit, render and manage workspaces and credits from n8n.
- Added file uploads from an input binary field.
- List operations now return one item per result, and you can turn off **One Item per Result** to get the full response, including the page count.

## 0.1.4 (2026-12-16)

- No changes to node behavior, options or output in this release. Existing workflows keep working as they are.

## 0.1.3 (2026-11-16)

- Errors from the node now show the plain Cut.Pro error code as the message (for example `SAFETY_BLOCKED`) instead of a sentence, so you can match on it in error workflows.
- A generation that is still processing when the wait runs out now fails with `WAIT_TIMEOUT`. The generation ID and how to read it later are in the error description.
- A failed generation now fails with its error code, or `GENERATION_FAILED` when none is returned.
- The credential now sends the node's `User-Agent` itself, so Cut.Pro can tell the node's requests apart from the HTTP Request node, including the credential test.

## 0.1.2 (2026-11-07)

- Identifies itself to the API as `n8n-nodes-cutpro/<version>`.

## 0.1.1 (2026-11-06)

- Published from GitHub Actions with npm provenance.

## 0.1.0 (2026-11-06)

- First release: one Cut.Pro node with Generation (Generate, Get, Quote) and Model (Get Many) operations, and the Cut.Pro API credential.
- Generate quotes the request, agrees to the quoted total and can wait for the file, returning its link in `url`.
- Model and voice pickers load from the live catalog.
