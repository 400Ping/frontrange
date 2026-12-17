<!--
  Licensed to the Apache Software Foundation (ASF) under one
  or more contributor license agreements.  See the NOTICE file
  distributed with this work for additional information
  regarding copyright ownership.  The ASF licenses this file
  to you under the Apache License, Version 2.0 (the
  "License"); you may not use this file except in compliance
  with the License.  You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

  Unless required by applicable law or agreed to in writing,
  software distributed under the License is distributed on an
  "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
  KIND, either express or implied.  See the License for the
  specific language governing permissions and limitations
  under the License.
-->

# Project website

Docusaurus reads [../docs](../docs/) directly. Edit those Markdown files, not a
copy. Keep relative `.md` links and GitHub-compatible Mermaid fences. For files
outside `docs/`, `repoLinks.ts` checks the target and links to the corresponding
GitHub file or directory on `main`. Add new top-level guides to `sidebars.ts`;
implementation and roadmap entries are generated from their directories.

## Preview from a clean checkout

From the repository root, using Node as pinned in `.node-version`:

```sh
cd website
fnm install
fnm use
npm ci
npm start
```

Run `npm run typecheck && npm run build` before submitting. The build checks
links and anchors and generates the local search index. Run `npm run serve`
for the production preview, including search. No Python setup or search account
is needed. Restart after changing configuration.

## Identity

`site.ts` holds the brand (name, colors, logo and hero art), the ASF links and
legal notice the footer must carry, and an optional announcement banner. The
logo and hero art live in `static/img/frontrange/`: replace `logo.svg` (square,
also used for the favicon) and `hero.svg` (4:3) without renaming them, and
include provenance for any replacement art.

The footer and the "Apache" menu carry the links every ASF project site needs
(Foundation, License, Events, Security, Sponsorship, Thanks, Privacy) and the
trademark notice. Keep them when changing the layout; whimsy.apache.org/site
checks for them.

## Publishing

The **Website** workflow here only checks that the site builds. The live site
is published by [apache/frontrange-site](https://github.com/apache/frontrange-site):
an hourly workflow there builds this repository's `main` and commits the output
to its `asf-site` branch, which ASF serves at `https://frontrange.apache.org/`.
Run its **Publish site** workflow by hand to publish right away. Don't edit
anything in frontrange-site; send docs changes here.

To move hosts, change `deployment.url` (origin), `baseUrl` (path with leading
and trailing slashes) and `repository` in `site.ts`.
