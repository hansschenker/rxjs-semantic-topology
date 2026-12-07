# RxJS Semantic Topology (RST)

### Connected, composable and verifiable knowledge for humans and LLMs

**Created by Hans Schenker with the help of OpenAI ChatGPT (GPT-6.2).** ChatGPT contributed the synthesis of the four vocabularies into a semantic knowledge architecture, the relationship model, inference rules, composition constraints and verification design.

**Version 0.1.0 · RxJS 7.8.2 · 7 December 2026**

## Mission

Transform our distilled RxJS knowledge into connected, composable, machine-readable and verifiable knowledge, enabling humans and LLMs to reason about reactive computations from First Principles.

The four canonical vocabularies are maintained in [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary). RST connects them rather than replacing them.

| Vocabulary | Meaning | Count |
| --- | --- | ---: |
| I. Topology | Structure | 10 |
| II. Family | Responsibility | 11 |
| III. Strategy | Behavior | 55 |
| IV. Parameterization | Specialization | 15 |

```mermaid
flowchart TD
  V["Four canonical vocabularies"] --> R["Typed semantic relationships"]
  R --> C["Compatibility constraints"]
  C --> G["Compositional grammar"]
  G --> S["Behavioral contracts"]
  S --> I["Inference: derive candidates"]
  I --> X["Verification: test obligations"]
  X --> W["Verified workflow (within tested scope)"]
```

## 1. Three phases and transformation dimensions

**Production → Transformation → Consumption**

| Phase | Basic topology | Responsibility |
| --- | --- | --- |
| Production | 0 → 1 | Establish a source description |
| Transformation | 1 → 1 (with structural extensions) | Shape the computation |
| Consumption | 1 → 0 | Connect to a sink and use notifications |

Combination, distribution, expansion, flattening, buffering, windowing and feedback extend the middle phase. These are teaching perspectives, not an assertion that each operator exclusively belongs to one phase.

Phase II has three complementary dimensions: **Value** (what flows), **Shape** (how the flow is structured), and **Behavior** (the policies governing movement, time and execution). Connection and teardown establish and delimit execution. Distinguish description topology from runtime connections, and primary flow from control ports.

## 2. Semantic relationships

| Relation | Domain → range | Meaning |
| --- | --- | --- |
| contains | Family → Strategy | Family membership |
| supports | Topology → Strategy | A recorded realization uses this topology; not a sufficiency claim |
| requires / accepts | Strategy or realization → Parameterization | Mandatory or supported specialization, when explicitly specified |
| specializes | Parameter instance → Strategy instance | Binds a concrete parameter value |
| realizes | Implementation → Strategy | Primary or supplemental realization |
| participatesIn | Implementation → Strategy | Additional behavioral responsibility |
| hasTopology | Implementation → Topology | Recorded structural pattern |
| composesWith | Implementation or typed pattern → Implementation or typed pattern | Conditional composition; never an unconditional equivalence |
| constrains | Rule → concept or realization | Compatibility or lifecycle restriction |

Relations are directional. A strategy may have several realizations; one implementation may have participating strategies. The same external cardinality does not imply the same type or behavior.

## 3. Reasoning contract

```text
⟨ Topology, Family, Strategy, Parameterization ⟩ ⇒ candidate implementations
```

1. Extract business intention and domain types.
2. Identify topology, then family and strategy using the canonical identifiers.
3. Select parameter roles and values; distinguish explicit decisions from API defaults.
4. Retrieve compatible candidate realizations and their caveats.
5. Check types, port roles, connection ownership, cancellation, timing, error and completion.
6. Compose the workflow and produce an explainable derivation.
7. Verify the obligations with source inspection, traces, tests and invariants.

The arrow denotes a constrained derivation, not a unique mathematical function. Missing knowledge must be reported, not filled in as fact. A graph match is not proof of RxJS behavior.

## 4. Repository structure

The initial architecture is deliberately small. The canonical catalogues and imported relationships are versioned separately from the rules. See the repository files for the machine-readable graph, rule definitions and verification tooling as they are added. [LLM guidance](LLM.md) explains how to consume the model.

## 5. Scope and related projects

- [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary) — canonical identifiers and four vocabularies.
- [rxjs-55-strategies](https://github.com/hansschenker/rxjs-55-strategies) — strategy contracts, operator profiles and participating policies.
- [rxjs-tdt](https://github.com/hansschenker/rxjs-tdt) — typed dataflow topology and visual grammar.
- [rxjs-type-notation](https://github.com/hansschenker/rxjs-type-notation) — Cω type language.
- [rxjs-topology-policy](https://github.com/hansschenker/rxjs-topology-policy) — policy atlas and crosswalk.
- [rxjs-operator-behavior-set-notation](https://github.com/hansschenker/rxjs-operator-behavior-set-notation) — state transitions and action policies.
- [rxjs-operator-mealy-tuples](https://github.com/hansschenker/rxjs-operator-mealy-tuples) — Mealy-based operator formalization.
- [rxjs-ltl](https://github.com/hansschenker/rxjs-ltl) — temporal obligations.
- [rxjs-from-first-principles](https://github.com/hansschenker/rxjs-from-first-principles) — conceptual foundations.

This is a project-specific semantic model pinned to RxJS 7.8.2, not an official RxJS standard, a complete formal ontology or a proof of all operator semantics. A model consuming the repository via retrieval or tools still needs to check the specific RxJS API version and execution evidence.

## 6. Contributors

- **Hans Schenker** — First Principles direction, architectural intuition, iterative refinement and adoption of the common vocabulary.
- **OpenAI ChatGPT (GPT-6.2)** — AI-assisted knowledge synthesis, semantic relationship design, machine-readable representation, inference and verification framework, documentation.

Project-level attribution records the collaboration; it does not imply an AI GitHub account.

---

**Vocabulary gives us the concepts.  
Topology connects the concepts.  
Semantics gives them meaning.  
Grammar composes them.  
Inference reasons with them.  
Verification checks the reasoning.**
