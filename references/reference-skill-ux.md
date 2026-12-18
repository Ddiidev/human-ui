# Product-aware UX decisions

Use for new screens, flows or meaningful UX changes. Form hypotheses from evidence and validate them through observed tasks where feasible.

## Understand the job before the look

Use supplied context, existing content and behavior to establish the working brief.

- **Who.** Primary user, expertise and accessibility needs.
- **Job.** Reason for opening the interface, frequent action and desired completion.
- **Context.** Device, interruption, urgency, volume and trust.
- **Friction.** Uncertainty, error cost, missing context or unnecessary steps.

Describe audiences using evidence and label assumptions. Inspect the existing product and content before the interview. Ask about gaps that change design.

## Light alignment interview

Ask one contextual question per round and give a recommended answer with its tradeoff in product terms. Use the answer to decide what to ask next. Continue until the client has confirmed or delegated the decisions needed about the main task, audience and context, hierarchy, hard constraints, success signal and meaningful risks. Let the remaining decisions determine the number of rounds. Honor a request to proceed directly within known constraints.

Keep a compact decision record.

```text
Confirmed / assumption / open:
Primary task and completion signal:
Audience, context and constraints:
Hierarchy and content priority:
Evidence or research still needed:
Risk, recovery and owner:
```

Ask about the unresolved branch with the greatest impact, such as task priority, review before commitment, need for an overview, or fidelity to a reference. If two constraints conflict, name the concrete outcome of each option and ask which to prioritize. For scoped repairs, identify the affected task from available evidence, preserve the current system and ask only about a consequential ambiguity.

For example, a client wants a simpler mobile checkout and says orders are often interrupted.

1. “Quando a compra é interrompida, a pessoa precisa retomar do ponto em que parou? Sugiro preservar o carrinho e testar o retorno pelo celular, porque uma interrupção pode apagar o contexto da compra.”
2. If resumption is confirmed and checkout mechanics are unresolved, follow the dependency. “O estoque muda enquanto a pessoa está fora. Sugiro revisar preço e disponibilidade na retomada. Ela precisa poder editar o pedido antes de pagar?”

If the product already defines one of those behaviors, use it as evidence and ask about the next consequential decision. Treat anticipated benefits as hypotheses until measured.

### Propose motion during the interview

Once the main task is clear, bring a relevant motion recommendation to the discussion even when the client has only described the visual tone. Identify whether feedback, scroll progression or continuity between screens would help. Offer one concrete effect for the relevant region and say how it would help. If the client needs to choose intensity or scope, ask that as the next consequential question. For focused repairs, inherit the current motion unless it contributes to the issue.

- **Presentation.** “Na página de apresentação, sugiro uma entrada suave da prévia do produto quando ela aparece na rolagem. Dá destaque ao momento da demonstração. Esse movimento cabe no tom da marca ou a prévia deve aparecer de imediato?”
- **Repeated work.** “Como a lista é usada o dia todo, sugiro manter as linhas estáveis e dar um realce breve ao salvar. O principal aqui é perceber a confirmação ou acompanhar para onde o item foi?”
- **List to detail.** “Sugiro que a foto da peça acompanhe a abertura do detalhe para manter a referência visual. A pessoa costuma abrir e voltar várias vezes para comparar? Se sim, eu usaria uma transição curta.”

Use the chosen motion in the brief. Scope movement to the region and preserve the task with reduced motion. Keep this discussion available with `no_img`. See [motion decisions](dna-motion.md) and [screen and page transitions](navigation-motion.md).

When comparing visual concepts, [combine the client's feedback](image-direction.md#combine-feedback-without-restarting) in the same brief. Reopen only decisions affected by new evidence. Skip this branch entirely with `no_img`.

## Evidence, content and product boundaries

Mark decisions as observed, client-supplied, inferred or still unknown. Distinguish stakeholder preferences from what analytics, search or support data, moderated observation, and accessibility audits can show. When the work aims to change behavior, record a task hypothesis and an observable completion signal, such as locating a matching item and opening its details without losing the selection on return.

Inventory the content needed for the task. Identify its source of truth, owner, editorial state and language rules. Account for missing values, long labels, dates, numbers, currency, translated text, plural forms and right-to-left layouts when applicable. Keep units, totals, freshness and errors near the decisions they inform.

Map the trust and recovery boundaries that the task can encounter. Include role permissions, sensitive content, session expiry, interrupted requests, stale or conflicting data, drafts and destructive actions as relevant. For each applicable state record **trigger → message → available action → preserved context**. A timeout may leave a commitment in an unknown state, which can require checking status before retry. Reflect actual system capabilities in the implementation and label proposed behavior in previews.

## Principle → design decision → prompt → verification

| Principle | Apply when / concrete decision | Working prompt | Check |
| --- | --- | --- | --- |
| Recognition over recall | Comparison/repeated work: keep labels, units, selected filters and context visible | What must the person remember from another screen? Can it stay beside this decision? | Open detail and return; selection/context survives |
| Status and feedback | Saves/async tasks: distinguish waiting, saved, failed and stale | What happened, what is happening, and what can the user do now? | Trigger relevant states; no ambiguous spinner or silent failure |
| User control/recovery | Editing/commitments: back, cancel, undo or specific correction | What is the cheapest safe escape from an accidental action? | Keyboard/back/error paths preserve safe input |
| Error prevention | Consequential actions: show consequences, constraints and review | Which mistake matters, and what information prevents it before submission? | Total/target/irreversibility clear; do not confirm every harmless click |
| Progressive disclosure | Rare options: keep frequent tasks visible; label advanced details | Which choices are rarely needed, and where can they remain discoverable? | Routine task needs no hunt; uncommon task still discoverable |
| Proximity and hierarchy | Dense content: group related values, space unrelated groups | What belongs to the same decision? Can spacing express that without another card? | Scan order matches task order; labels remain attached at narrow widths |
| Consistency and real-world language | Familiar work: use audience terms and stable action placement | Would users name this action this way outside the software? | Same label/action behaves consistently across pages |
| Content-first minimalism | All products: remove unrelated information, preserve task data | What can be removed without losing context, evidence or control? | Page still answers who/what/next; not merely emptier |

Use these working prompts to test a design choice against the task and context.

## Choose the structure from the job

### Route by page purpose

For an unclear brief, start with one question: “Qual é a finalidade desta página e o que a pessoa deve conseguir fazer nela?” Offer only the likely options and give a recommendation based on the known audience and entry point. If the same site serves several goals, choose the main goal for this route and place secondary goals where they support it.

| Purpose | Design for | Evidence and success signal |
| --- | --- | --- |
| Campaign or lead generation | Match the promise and audience of the traffic source. Show the offer, proof and commitment next to the main action. Ask for the minimum information needed to follow up. | Use proof the business can substantiate. Measure completed, qualified enquiries against the campaign's goal. |
| SaaS evaluation and pricing | Show the workflow and its outcome using a real demo or clearly labeled example. Explain limits, billing unit, trial terms and next step where the buyer compares plans. | Check whether a prospective customer can explain the differences and choose a suitable next step. |
| SaaS onboarding | Identify the first useful result. Provide the necessary setup near the task, show progress when setup spans real steps and let the user return where applicable. | Observe completion and time to first useful result. Track signup separately. |
| SaaS workspace or internal tool | Prioritize frequent tasks, visible status, predictable shortcuts and recovery. Use a dashboard only if an overview supports a decision. | Observe the main task and recovery path with realistic states and permissions. |
| Catalog, editorial or service page | Choose discovery, reading or completion. Give categories and comparable fields, readable narrative, or clear eligibility and next steps as the task requires. | Observe whether people find the right item, understand the answer or complete the service. |

Record the audience, entry context, structure, primary task and what completion looks like. Ask about acquisition source, proof, billing or an activation event only if that answer changes the design. Treat performance improvements as hypotheses to validate. See [landing page relevance](https://support.google.com/google-ads/answer/6167118) and [catalog discovery](https://baymard.com/research-articles/inferring-product-catalog-from-homepage).

### Common task structures

- Repeated operations → rows, stable columns, visible status and exceptions. Use a dashboard when the overview itself supports a decision.
- Reading → readable measure, provenance and clear headings. Reserve enclosed regions for content with a distinct function.
- Comparison → comparable attributes, totals/units, selected criteria and next action.
- Finding and returning → stable task-based labels, a clear current location, reachable detail and preserved search, filter or selection context when going back. Place search and browsing controls according to how users know what to look for.
- Guided commitment → necessary fields, explicit labels, validation near the affected input and a linked error summary where useful. Preserve safe input on errors and allow corrections from a consequential review step.
- Flexible long task → use a task list for independent ordering or multiple sessions. For ordered tasks, show progress and the resumption path when available.

Distinguish first-use empty results from filters that return no matches. Explain the next step in each case, such as adding a record or clearing constraints. For a permission boundary, show only the permitted recovery route and information for the current role. Confirm a completed action and any next step.

## Accessibility is part of completion

Use semantic controls and visible labels. Plan equivalent outcomes across keyboard, pointer and touch. Keep feedback perceivable through labels, contrast and relevant announcements. WCAG 2.2 AA target size is generally at least 24 × 24 CSS pixels, subject to the criterion's exceptions, including spacing. Choose larger touch targets where the context warrants them.

## Validate the task

Run the [implementation review](implementation-review.md) against the agreed outcome and failure paths. With access to representative users, provide a realistic task without click instructions and observe completion, wrong turns and recovery. Record what was observed and the limits of the evidence.

## Source basis

- [Nielsen's usability heuristics, NN/g](https://www.nngroup.com/articles/ten-usability-heuristics/): status, control, consistency, prevention, recognition and recovery.
- [Recognition and recall, NN/g](https://www.nngroup.com/articles/recognition-and-recall/): visible decision context.
- [Progressive disclosure, NN/g](https://www.nngroup.com/articles/progressive-disclosure/): frequent choices vs rare detail.
- [Proximity, NN/g](https://www.nngroup.com/articles/gestalt-proximity/): related grouping.
- [Check answers, GOV.UK](https://design-system.service.gov.uk/patterns/check-answers/): contextual review and correction.
- [Task list, GOV.UK](https://design-system.service.gov.uk/components/task-list/): flexible order/multiple sessions, not every long process.
- [Contribution criteria, GOV.UK](https://design-system.service.gov.uk/community/contribution-criteria/): reusable patterns grounded in user needs.
- [Target size, W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) and [focus visibility, W3C](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum): concrete accessibility checks.
- [WCAG 2.2, W3C](https://www.w3.org/TR/WCAG22/): normative success criteria and conformance language.
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/): keyboard and state behavior for widgets.
- [Error summary, GOV.UK](https://design-system.service.gov.uk/components/error-summary/): error recovery and focus.
- [Moderated usability testing, GOV.UK](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing): observed task evidence.
- [HTML direction and RTL, W3C International](https://www.w3.org/International/questions/qa-html-dir): language direction.
