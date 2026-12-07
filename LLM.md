# LLM reasoning guide

Use RxJS 7.8.2 and the canonical identifiers in [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary). Do not treat every Observable as hot or shared.

## Retrieval order

1. Identify the domain intention, types, primary/control ports, and phase (Production, Transformation, Consumption).
2. Resolve Family and Strategy IDs in `knowledge/graph.json`. Follow contains, realizes, participatesIn and hasTopology. A supports edge is evidence of a recorded candidate, not a sufficient condition.
3. Retrieve parameter facets and candidate-specific rules from `knowledge/rules.json`. Facets are editorial suggestions, not required argument lists. Explicit required/optional fields apply only to the recorded variant.
4. Run the candidate finder (see below). Treat its output as candidates requiring review. If unresolved, consult the versioned RxJS source and specify missing knowledge; do not invent an inference rule.
5. Check actual TypeScript signatures, source/inner cancellation, scheduler and timing, errors, completion, sharing and reset. Validate composition by type and behavior, not solely by topology or operator name.
6. Produce an explanation in canonical notation, a proposed code realization, and obligations/test cases. Distinguish confirmed facts, explicit defaults, assumptions and unresolved questions.

## Query

```sh
node derive.mjs '{"strategy":"CON.Latest","topology":"Dynamic Expansion","input":"first-order","parameters":{"sel":"search"}}'
```

The candidate rule finder matches exact strategy, topology and optional first/higher-order shape labels, and reports missing/unrecognized parameter keys. It does not check their actual values, TypeScript types, runtime semantics or producer teardown. Schematic expressions are not executable. Never use a missing candidate as evidence that an RxJS composition is impossible.

For count grouping, choose Buffering (arrays, emitted on close) or Windowing (live inner streams, emitted on open). For distribution, explicitly choose connector, connection ownership, retention and reset. For concurrency, distinguish latest, overlap, queue and ignore. For feedback, identify the adapter and guard the cycle.

## Verification

Run `node verify.mjs` to validate graph structure and prototype derivations. This is not an RxJS behavioral test suite. For real workflows, add RxJS TestScheduler tests and subscription assertions, typecheck the code, and verify invariants against the pinned implementation. See [contracts](CONTRACTS.md).

Credit: Hans Schenker and OpenAI ChatGPT (GPT-6.2), AI-assisted semantic modelling and documentation.
