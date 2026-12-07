# Semantic graph model v0.1

Node kinds: Topology, Family, Strategy, Parameterization, Implementation, SupplementalRealization. IDs are stable within the versioned snapshot. Family and strategy IDs use the canonical succinct vocabulary. A parameter ID identifies a category, not a concrete value.

| Edge | Domain | Range | Evidence |
| --- | --- | --- | --- |
| contains | Family | Strategy | Canonical strategy catalogue |
| hasFacet | Strategy | Parameterization | Proposed parameter crosswalk |
| realizes | Implementation / SupplementalRealization | Strategy | Primary or supplemental catalogue mapping |
| participatesIn | Implementation | Strategy | Secondary responsibility and rationale |
| hasTopology | Implementation | Topology | Imported teaching profile or selected API boundary |
| supports | Topology | Strategy | Derived from primary or selected supplemental implementation links |

The graph's imported 114 pipeable profiles preserve the Strategy Atlas inventory; selected static APIs, sources, sinks and connector types supplement it. Some legacy aliases remain for teaching, not recommendation. A supplemental realization can be a configuration or default protocol. A topology tag is not a full type signature; runtime distribution is not multiple Observable return values. Parameter facets are not disjoint, exhaustive or guaranteed API parameters.

The rule set separately records 17 curated realization variants (with shape and parameter-key requirements) and five starter composition constraints. Required keys are requirements of the specific design variant, not claims that the API itself lacks defaults. The rule finder intentionally reports unresolved cases. It is not a full inference engine, type checker, semantic verifier or code generator.

Provenance is stored in the graph. Changes should be reconciled with the canonical vocabulary and Strategy Atlas. Graph validation checks node uniqueness, edge endpoints and domain/range, vocabulary counts, one primary strategy per imported profile, family membership, participating links and variant references.

Future relationship types include requires, accepts, specializes, composesWith and constrains; the prototype keeps candidate-specific and composition constraints in rules.json rather than materializing every relationship as a graph edge.
