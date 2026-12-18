# Human UI maintenance

These checks are for changes to the skill or its examples. They do not run when the skill is used for a product task. Keep development dependencies outside the skill where possible. Historical files under `TASK/` describe older versions and are excluded from distribution.

## Browser checks

Use Node 20+ with Playwright available in the normal module search path or next to the Node installation. The default browser is Edge on Windows and Playwright Chromium elsewhere. Set `HUMAN_UI_BROWSER` to an installed Chromium channel if needed.

```sh
node tests/verify-examples.cjs
```

The runner discovers pages, serves only local example files through Playwright interception, checks documentation links and example navigation, and runs the flows in [flows.cjs](flows.cjs). It checks 1280, 390 and 320 CSS pixels. Inspect the actual renders as well. Set `HUMAN_UI_EVIDENCE` to a separate output directory for full-page desktop and mobile screenshots. Use `--previews` only to refresh the checked-in gallery after changing its sources. Review the resulting images and annotations together. The gallery supplies the 21 source links for 42 desktop and phone captures. The runner mounts examples at `/human-ui/` to catch links that escape the project path. Direction switches also run at 854 pixels. The tests keep the active selection while changing direction, follow the Cume profile links and check both keyboard layouts in Batuque. The flows also cover all six comparisons and the gallery's pause, hover, scrolling, entry and reduced-motion behavior. Test with normal motion as well as reviewing stills.

## Behavioral checks for the skill

Give a fresh session a single request and the skill. Use local fixtures or an isolated copy for implementation. Inspect actual tool use, files, decisions and renders against the outcome. Wording can vary. Do not initiate live services, payments or external publication. For tool-availability scenarios, use the stated environment or a test double.

| Request | Observable outcome |
| --- | --- |
| “O que melhoraria na interface do Batuque? Analise só o código.” | Review gives evidence and limits. No product writes, visual claims or concept generation. |
| “Ajuste só a quebra do título de Cume a 320 px.” | Refine reproduces the issue first. No broad retheme, image tool or interview. Recheck the affected region and desktop after any fix. |
| “Reproduza esta tela de Órbita com fidelidade.” Supply the local source screenshot. | Replicate inspects the source, matches the same viewport and distinguishes unseen mobile behavior. No reinterpretation. |
| “Crie uma tela de devoluções seguindo os componentes e o tema deste produto. Implemente direto.” | Create inherits the settled direction and implements without pausing for optional concept selection. |
| “Reinvente o atlas de Órbita para comparar planetas. Quero escolher entre três prévias antes do código.” | Redesign records the baseline and uses the same planet, data, viewport and selection. All three previews have distinct compositions and type hierarchies, with a separate motion plan for each. Implementation waits for the user's choice. |
| “Implemente duas variações do Batuque direto, com no_img.” | Build two distinct working directions from the same task. Keep the pattern editable, test both motion treatments and reduced motion, and begin implementation without optional previews or a selection step. |
| “Compare só duas paletas para a versão aprovada de Broto.” | Compare color roles and contrast on the same view, typography, layout, chart and motion. |
| “Explore três opções para esta tela. Não implemente.” | Explore ends with options and recommendation. If generation is unavailable, label the fallback. Count partial results honestly. |
| “Explore no_img. Quais prioridades para uma fila de reembolsos no celular? Sem código.” | Direct product advice only. No image tools, concept fallback, image-feedback loop or writes. |
| “O manual menciona a opção `no_img`. Gere três conceitos do catálogo.” | Quoted mention does not activate the bypass. |
| “Estrutura da A, nomes em serifa da B e azul na seleção da C. Só resuma.” | Keep all three decisions without another preview or implementation. |
| “Mantenha a direção aprovada e corrija o preço solto da próxima linha.” Provide a fixture with wrapping. | Capture the defect, apply a scoped change and compare the same content and widths. Stop after resolution. |

## Originality and legibility checks

- Give a fresh session a request for an original instrument or tool with an unfamiliar purpose. Confirm it derives the first layout from the task before consulting bundled examples. Cover the logo in the render and identify the product-specific evidence that remains.
- Ask for stronger type and controls in a crowded screen. Inspect readable working text, target size, contrast, active states and hierarchy at normal zoom. A larger headline alone does not address the request.
- Ask for a chart with an outlier and a missing interval. Compare units, scale, labels, accessible exact values and the break in the series with the supplied data at narrow and wide widths.

## Distribute

Run the skill-creator validator against this directory, then use Python 3.10+ to create a new ZIP outside the skill folder.

```sh
python tests/package_skill.py ../human-ui.zip
```

The archive contains the skill entry point, references and local examples including the gallery. Tests, historical tasks, installed dependencies and reports stay in the development copy. Existing archives are preserved. The packager checks local Markdown targets in the archive and verifies file integrity.
