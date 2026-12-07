# Behavioral contracts and composition constraints

These obligations are selected starting points for RxJS 7.8.2. They are not a complete formal specification. Related projects: [ROB-SN](https://github.com/hansschenker/rxjs-operator-behavior-set-notation), [Mealy tuples](https://github.com/hansschenker/rxjs-operator-mealy-tuples), [temporal logic](https://github.com/hansschenker/rxjs-ltl).

## Contract template

- Input events: next(value), error(error), complete(), connection, unsubscription, timer/control and inner notifications as applicable.
- State: active connections, retained values, buffers, timers, queue, termination state.
- Transition: current state + event -> next state + actions.
- Obligations: emission cardinality/order, timing, cancellation, sharing, termination.
- Evidence: versioned source, test trace, subscription trace, unresolved assumptions.

## Worked obligations

| Strategy / realization | State and trigger | Invariant / obligation |
| --- | --- | --- |
| CON.Latest / switchMap | active inner; source next replaces it | At most one active inner; cancelled connection stops forwarding; outer completion waits for active inner. |
| CON.Overlap / mergeMap | active count + queue; source next | Active count bounded by concurrency; queued projections may be deferred; completion drains. |
| CON.Queue / concatMap | active inner + FIFO queue | One active inner; next queued work after completion; not guaranteed progress if inner never completes. |
| CON.Ignore / exhaustMap | active inner; source next while busy | Reject without calling projection; resume admission after inner completion. |
| BND.Count / bufferCount | active arrays, count | Groups close at size; nonempty partial groups may emit on completion. |
| BND.Count / windowCount | active windows, count | Inner description emitted at opening; late subscriptions may miss values. |
| SHR.Replay / shareReplay | replay buffer, shared connection | Replay retained values without re-executing solely for replay; specify count/time bounds, refCount and reset. |
| LIF.Terminate / takeUntil | source + notifier connections | Notifier next completes output; notifier completion alone does not terminate source. |

Unhandled errors terminate the relevant workflow unless an error-handling strategy changes this behavior. Unsubscription requests teardown; actual external cancellation requires producer cooperation. Sources and schedulers provide time. Operators manage time-dependent behavior.

## Composition

The graph describes topology and policy participation, not automatic substitutability. `knowledge/rules.json` records five starter composition rules. For a valid concrete pipeline, verify input/output types, port roles, control signals, effect ownership, subscription ordering, reentrancy, termination and memory bounds. A cyclic workflow requires an explicit feedback adapter and guard.

## Test obligations for future implementation

- Switch: a late emission from the replaced inner is not forwarded; assert subscription intervals.
- Queue: overlapping requests execute in arrival order; include non-completing inner case.
- Replay: two concurrent consumers share one execution; late consumer receives retained history; verify behavior after last consumer disconnects, completion and error.
- Buffer versus window: same count parameter, different output shape and connection times.
- Teardown: source and owned resources are released when the last relevant connection closes.

The structural verifier currently checks the graph, references, and curated candidate lookup. It does not run these RxJS execution tests. Use TestScheduler and executable producer teardown tests to discharge them.
