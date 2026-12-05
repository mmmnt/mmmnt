# @mmmnt/sync

## 0.17.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.17.0

## 0.16.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.16.0

## 0.15.0

### Patch Changes

- Updated dependencies [[`8600af1`](https://github.com/mmmnt/mmmnt/commit/8600af17174e0b48c8f8b853a874f7a64d0768a0)]:
  - @mmmnt/emit-ts@0.15.0

## 0.14.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.14.0

## 0.13.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.13.0

## 0.12.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.12.0

## 0.11.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.11.0

## 0.10.1

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.10.1

## 0.10.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.10.0

## 0.9.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.9.0

## 0.8.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.8.0

## 0.7.2

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.7.2

## 0.7.1

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [`550a2b6`]:
  - @mmmnt/emit-ts@0.7.0

## 0.6.2

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.6.2

## 0.6.1

### Patch Changes

- [#191](https://github.com/mmmnt/mmmnt/pull/191) [`f2741d5`](https://github.com/mmmnt/mmmnt/commit/f2741d5858721c2bed74b6d99db0d80af1cebd9d) Thanks [@listenrightmeow](https://github.com/listenrightmeow)! - Refresh dependencies within their existing ranges. `@mmmnt/cli` picks up `ws` 8.22, which clears its high-severity advisory.

- Updated dependencies []:
  - @mmmnt/emit-ts@0.6.1

## 0.6.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.6.0

## 0.5.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.5.0

## 0.4.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.4.0

## 0.3.1

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.3.1

## 0.3.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/emit-ts@0.3.0

## 0.2.0

### Patch Changes

- @mmmnt/emit-ts@0.2.0

## 0.1.1

### Patch Changes

- [`699fc0d`](https://github.com/mmmnt/mmmnt/commit/699fc0d7e68a96a9aefce704710cd4369be0919f) Thanks [@claude](https://github.com/claude)! - Updated package metadata: license field (FSL-1.1-Apache-2.0), author, exports, sideEffects, keywords, descriptions, and comprehensive READMEs for all packages.

- Updated dependencies [[`699fc0d`](https://github.com/mmmnt/mmmnt/commit/699fc0d7e68a96a9aefce704710cd4369be0919f)]:
  - @mmmnt/emit-ts@0.1.1

## 0.1.0

### Minor Changes

- [#100](https://github.com/mmmnt/mmmnt/pull/100) [`0f65b38`](https://github.com/mmmnt/mmmnt/commit/0f65b3815f666315aa47caee045c26932708d60d) Thanks [@listenrightmeow](https://github.com/listenrightmeow)! - ## 0.1.0 — M6 Application Layer + Release

  First public pre-GA release of the Moment domain specification language and implementation toolchain.

  ### Highlights
  - **Moment DSL** — Langium-based grammar for domain specifications with contexts, aggregates, commands, events, value objects, invariants, policies, sagas, and flows
  - **Field deprecation** — `[deprecated "reason" -> "replacement"]` modifier with downstream integration across all generators
  - **16 CLI commands** — init, parse, watch, derive, generate, emit-ts, test, viz, simulate, sync (status/propose/accept), schema (status), lint, import, reconcile, status
  - **MCP server** — 7 AI agent tools (validate, status, viz, get-events, import, emit-ts, reconcile) via stdio transport
  - **Simulation engine** — Multi-scenario generation with saga state transitions and negative scenarios
  - **TypeScript generation** — Types, aggregate roots with JSDoc, event union types, test scaffolds
  - **Gherkin generation** — BDD scenarios with Rules, Background blocks, saga + terminal branches
  - **Specification documents** — Mermaid context map + sequence diagrams, domain narrative, data glossary
  - **AsyncAPI contracts** — 3.0 YAML from crossing contracts
  - **Event catalog** — Producer/consumer/temporal tracing for all domain events
  - **Impact analysis** — Dependency graph across commands, events, policies, sagas
  - **Schema governance** — 4-phase lifecycle (Active/Deprecated/EndOfLife/Removed) with codex rules
  - **Implementation sync** — AST diffing, drift detection, cascade reconciliation (Category 1/2/3)
  - **Sift integration** — JSONL event stream import from `.domain/` per ADR-028
  - **Visualization** — Context maps, flow timelines, VizDataEnvelope

### Patch Changes

- Updated dependencies [[`0f65b38`](https://github.com/mmmnt/mmmnt/commit/0f65b3815f666315aa47caee045c26932708d60d)]:
  - @mmmnt/emit-ts@0.1.0
