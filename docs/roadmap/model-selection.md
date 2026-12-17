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

# Roadmap: select supported models through the CLI

**Status: partially implemented.** The CLI supports three explicit scratch
architectures: `--model llama`, `--model gpt2`, and `--model qwen3`. Llama and
Qwen3 support `tiny`, `cognitive-core`, and the GPU recipes; GPT-2 currently
supports `tiny` only. All three use the shared training, checkpoint,
provenance, evaluation, sampling, export, and offline CPU contracts.

[Roadmap](README.md) · [Comparisons](../comparisons.md)

## Outcome

An organization selects a supported model recipe without rewriting the training
workflow. Dataset approval, provenance, checkpoint recovery, evaluation, and
artifact inspection remain consistent across supported models.

## Proposed implementation

- Extend the explicit allowlist of model adapters/recipes. Each adapter
  declares architecture, initialization mode, tokenizer/encoding contract, context,
  parameter count, resource requirements, licensing references, and export format.
- Keep data preparation, training orchestration, provenance, and recovery boundaries
  independent of a particular architecture. Reuse upstream model implementations
  rather than building another tensor framework.
- Separate model identity from execution settings. Resolve the selection before data
  preparation and store immutable model/tokenizer identity in run and artifact records.
- Treat scratch initialization and continuation from existing weights as distinct
  modes. Record parent-weight hashes and upstream lineage for the latter. Training
  on approved data cannot retroactively certify unknown parent data.
- Reject unsupported adapters and incompatible prepared data/checkpoints rather than
  silently switching architectures, tokenizers, or precision.

OLMo is a candidate to investigate, not a committed first addition. Selection must
account for upstream maintenance, tokenizer rights, resource needs, export support,
and the [provenance contract](provenance.md).

## Decisions still needed

Choose and implement the next model family from [the supported-models page](../models.md).
Keep the adapter contract and permitted configuration overrides explicit; there
is no arbitrary remote-code/plugin execution planned.

## Acceptance evidence

For each additional explicitly supported architecture: prepare compatible inputs,
train a bounded run, interrupt/reload, perform a real resumed update, export, and
load offline in a fresh environment. Verify recorded model/tokenizer identity and
reject cross-model or incompatible-data resume. Existing tiny CLI behavior must
remain documented and tested.
