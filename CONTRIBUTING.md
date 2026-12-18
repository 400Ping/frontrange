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

# Contributing to Front Range

Start with the [project overview](README.md) and [technical documentation](docs/README.md).
A bug fix does not require a proposal. A new experiment should start with a
question, not a training run.

Front Range is developed at the Apache Software Foundation. Decisions are made
in public on the mailing list, and contributions are accepted under the
[Apache License 2.0](LICENSE). Substantial contributions need an
[Individual Contributor License Agreement](https://www.apache.org/licenses/contributor-agreements.html).

## Where work belongs

| Need | Place |
|---|---|
| Propose a design, challenge a claim, share a paper or describe a use case | [dev@frontrange.apache.org](https://lists.apache.org/list.html?dev@frontrange.apache.org) (subscribe: dev-subscribe@frontrange.apache.org) |
| Track agreed work and bugs | [Issues](https://github.com/apache/frontrange/issues) |
| Explain the implementation and planned engineering | [Technical docs](docs/README.md) and [software roadmap](docs/roadmap/README.md) |
| Report a security vulnerability | Privately, following the [ASF security process](https://www.apache.org/security/); not in a public issue |
| Find earlier reasoning and research history | The [Trashpanda wiki](https://github.com/AtA-Systems/trashpanda/wiki) and [Trashpanda Research](https://github.com/AtA-Systems/trashpanda-research) |

Open software PRs here. The software must never require a checkout of a
research repository.

## Website

Edit Markdown directly in `docs/` for both GitHub and the website. For local
preview, navigation and branding, see [website/README.md](website/README.md).

## Engineering changes

Check the issue for the intended base branch. Use a short-lived branch and a
focused pull request. Explain the change, its impact on existing users and
any migration. Include a regression test for a bug fix and update the relevant
technical docs. Never include credentials, private data, personal infrastructure
or unreviewed model files.

Run the [CPU checks](docs/testing.md) from the repository root, plus tests for
any affected workflows. Report exact commands, outcomes, skips and limitations.
After review and merge, link the evidence in the issue and close only the work
actually completed. Delete merged topic branches, not shared integration branches.

## Research changes

1. **Find the question.** Read the relevant hypothesis, journal and roadmap,
   including the history in the Trashpanda wiki.
   Search deferred and previously rejected alternatives, not just open issues.
   What did earlier work establish? What would this investigation add?
2. **Discuss the design** on dev@frontrange.apache.org. Link the question ID, alternatives and observations
   that would distinguish them. Use the [research issue template](.github/ISSUE_TEMPLATE/research.md)
   when there is actionable work. A proposal does not authorize compute.
3. **Before execution**, agree on scope, data rights, budget and stopping rules.
   Version the protocol under `docs/experiments/` in `trashpanda-research`. Freeze the inputs, split
   identities, baselines, controls, metrics, seeds, selection rules and analysis
   before training. Do not tune on a held-out result.
4. **Publish evidence**, including negative outcomes, deviations and failed
   controls. Provide commands, source and artifact identities, environment,
   measured costs and uncertainty. State what cannot be reproduced and why.
5. **Publish findings** to dev@frontrange.apache.org, linking the exact evidence
   revision, and update the roadmap and question register together.
   Record why each alternative was set aside and what would reopen it. At each
   milestone transition revisit those questions. Correct prior conclusions in
   a linked follow-up rather than silently rewriting history.

For example, the [modular cognition](https://github.com/AtA-Systems/trashpanda/wiki/Cognition)
history uses `COG-RQ-006` for a question, `COG-J-008` for a decision, `COG-EXP-012` for
an experiment and `COG-MS-002` for a milestone. Keep IDs stable across changes
of priority. Completing an issue does not require a positive scientific outcome.
