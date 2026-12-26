# Portfolio action plan

Prepared October 8, 2026, from the supplied portfolio review and the current website source.

Goal: make a reviewer quickly understand what Simon builds, what he personally contributed, and what evidence supports each result. Prioritize real outputs and clear writing before adding more projects or changing the visual design.

Work through the numbered tasks in order within each phase. Each checkbox is one work session or one concrete deliverable. Estimates are active work time, not promises; application troubleshooting, simulation runs, measurements, and research-clearance waiting can take longer. Check a task only when its completion criterion is met.

**Suggested rhythm:** three 30–60 minute sessions per week. Finish and verify one useful batch before starting another. Start research-clearance preparation early, but keep improving the public pages while waiting.

## Starting point: avoid repeating completed work

The review describes an earlier version in several places. These findings apply to the local source; the deployed website has not been checked for this plan.

| Review item | Current source | Action |
| --- | --- | --- |
| CFD PDF placeholder | Already absent | Verify the deployed page during release checks; do not recreate it. |
| Claim that open windows cost more than AC | Already corrected: 1.57 kW is additional simulated aerodynamic power | Preserve that distinction. An AC comparison is optional future work. |
| Reported average Cd values | Already withheld because source calculations disagree | Reconcile calculations before publishing coefficients again. |
| DIW intensity statistic called physical roughness | Page explains the distinction; UI/source README still use roughness language | Align the displayed module name and documentation with what is computed. |
| Research flagship | Prior update notes describe private drafts outside the repository | Locate and reuse drafts rather than begin a duplicate. Publication clearance is still an open question. |
| Hero, misleading button, shared page title, footer contact, sparse skills | Still present | Complete Phase 1. |
| Real DIW screenshots, measured accuracy, documented time savings | Still missing from the case study | Complete Phases 2 and 4. |

## Phase 1 — Make the existing site clearer

**Milestone:** a visitor can identify the research focus and tools, navigate reliably, and understand the strongest two projects.

- [ ] **01. Write a new hero hook — 15 minutes.** In `_config.yml`, draft: “Mechanical engineering student building tools and experiments for printed wearable sensors.” Add one short supporting sentence mentioning DIW research, Python microscopy tools, and CFD. Confirm the current degree/year details before retaining them. **Done:** the first screen explains what you build without requiring a scroll.
- [ ] **02. Fix the homepage button — 10 minutes.** Change “More About Me” in `index.html` to “Explore My Projects,” retaining its existing `#projects` destination. **Done:** the label accurately describes where the link goes.
- [ ] **03. Add a short About section — 30–45 minutes.** Put two or three sentences after the skills section: research focus, University of St. Thomas, and Nicaragua/UWC background. Move the longer background story out of the hero. **Done:** the background is visible without crowding the technical introduction.
- [ ] **04. Give each page a distinct browser title — 20–30 minutes.** Update `_layouts/wrapper.html` to use the page title plus your name, with a homepage fallback; give `projects.html` an explicit title. **Done:** the home, listing, and project tabs have descriptive, different titles.
- [ ] **05. Personalize the footer — 20–30 minutes.** Replace the template help email with your contact information. The footer attribution and repository `LICENSE` currently show different licenses: record and resolve the source of the applicable notice before changing attribution. **Done:** contact links belong to you and any retained template credit is compact and accurate.
- [ ] **06. Build a skills-to-evidence list — 20 minutes.** Match each proposed skill to a project and a specific action: for example, Python → microscopy exports; OpenCV → edge detection; Blender → vehicle geometry edits. Add DOE/statistics only when a public project supports it. **Done:** every featured skill has an evidence destination.
- [ ] **07. Rewrite Skills from that list — 30 minutes.** Group into programming/image analysis, simulation/analysis, and evidenced fabrication/research. Prefer context such as “used in line-width analysis” over unverified proficiency ratings. Move unsupported Arduino/Pi, breadboarding, or CAD claims out of the featured list until supported. **Done:** the homepage skills match the case studies.
- [ ] **08. Add a resume summary — 20–30 minutes.** Add three short, verified highlights and keep the PDF link beside them. Check that the linked PDF and site agree on education and role dates. **Done:** a visitor gets useful resume context before downloading.
- [ ] **09. Add one-line project takeaways — 30 minutes.** Lead DIW and CFD summaries with the implemented output or supported finding. For CFD, the existing 30-run comparison is usable; do not restore disputed Cd averages. **Done:** each summary says what was achieved without inventing performance numbers.
- [ ] **10. Stop featuring the desk project for now — 20–30 minutes.** Add a featured flag and filter `_includes/projects.html` so the desk entry can remain accessible by its existing URL while leaving the main grid. **Done:** the homepage and Projects grid lead with DIW software and CFD; no existing project URL breaks.

**Release checkpoint:** build the site, run the existing link/image validator, and visually check the changed homepage and project listing before publishing this batch. Use the verification procedure below.

## Phase 2 — Replace DIW illustrations with real outputs

**Milestone:** the DIW page shows the actual application, a real toolpath, and an inspectable image-analysis result.

- [ ] **11. Make a private publication checklist — 20 minutes; Simon.** List the screenshots, microscopy images, code, figures, and research descriptions you want to use. Mark what is already cleared and what needs a decision; use the prior source audit as the starting point. **Done:** each proposed public asset has an identified clearance status.
- [ ] **12. Prepare a concise clearance request — 20–30 minutes; Simon.** Bundle the proposed assets and wording for the PI/lab reviewer, including microscopy, research results, and source-code links. **Done:** the reviewer has a concrete packet to approve, revise, or exclude. This task prepares the request; sending it is a separate action for Simon.
- [ ] **13. Record who built each module — 20–30 minutes; Simon.** Write a small private table: module, your contribution, collaborator contribution, and supporting record. Resolve the line-width co-development credit with your partner. **Done:** there is agreed wording for your role, without guessing ownership.
- [ ] **14. Run the suite from the available source — 30–60 minutes initially.** Launch the application and try one permitted input in each module. If setup fails, record the exact failure and make that fix the next small task. **Done:** the modules needed for screenshots run; packaged-executable compatibility remains a separate claim unless checked.
- [ ] **15. Capture the real launcher and toolpath view — 20–30 minutes; after 14.** Use a shareable G-code sample, showing an actual rendered path. A purpose-made demonstration input is acceptable if its caption identifies it as such. **Done:** screenshots are captured from the running application, with readable text and no private paths visible.
- [ ] **16. Export an edge overlay — 30–45 minutes; after 11 and 14.** Use one cleared microscopy image, show its calibration and detected boundaries, and retain the exported measurements privately. If microscopy is not cleared, use a clearly labeled synthetic image temporarily and keep the real-image task pending. **Done:** the visual provenance and scale are explicit; synthetic output is not presented as experimental validation.
- [ ] **17. Rename the displayed intensity module — 30–60 minutes.** Use “Image-Intensity Uniformity Analysis” or equivalent in the launcher, GUI, README, and portfolio prose. Internal filenames can remain stable initially. Check that the same module still launches. **Done:** visible wording describes grayscale intensity statistics rather than calibrated surface roughness.
- [ ] **18. Replace the DIW page images — 30–45 minutes; after 15–17.** Update `_projects/diw-lab-suite/index.md` and its overview image. Give each visual alt text and a caption explaining input, output, and whether it is experimental or demonstration data. **Done:** the case study leads with real application outputs.
- [ ] **19. Rewrite DIW contribution and outcome paragraphs — 30 minutes; after 13 and 18.** State exactly what you wrote, what was shared, and which outputs work. Explain the previous manual workflow using verified information; keep a short limitations section at the end. **Done:** readers can identify both your ownership and the tool's practical purpose.
- [ ] **20. Clean the linked source README — 30–45 minutes.** Align direct ink writing terminology, feature descriptions, intensity-analysis language, and setup instructions with the actual source. Remove unsupported novelty or performance claims. **Done:** following a source link does not contradict the case study.

**Release checkpoint:** publish the improved DIW story once its included materials are cleared and the site checks pass. Quantitative benchmarking can follow as a separate update.

## Phase 3 — Bring the flagship research into view

**Milestone:** one cleared research case study shows the question, experimental method, your role, and available evidence.

- [ ] **21. Locate the existing private research draft — 20–30 minutes.** Use `docs/engineering-projects-update.md` to identify the print-optimization draft and its source records. Keep uncleared drafts outside the public repository. **Done:** the working draft and authoritative sources are identified.
- [ ] **22. Outline the case study privately — 30 minutes.** Use: question → your role → parameters varied → experimental design → measurement approach → supported outcome → limitations. Keep distinct sensor/material studies separate. **Done:** each heading has a short source-grounded note.
- [ ] **23. Choose one allowed figure or build photo — 20–30 minutes; Simon.** Prefer a clear experimental setup, printed specimen, or approved results figure. State whether you designed, adapted, fabricated, or used the equipment shown. **Done:** the figure demonstrates physical work and has correct credit.
- [ ] **24. Apply the research-clearance decision — 30–45 minutes; after 12.** Revise the private draft to the approved scope. If results are restricted, publish methods and permitted qualitative outcomes only when those are cleared. **Done:** every proposed public claim and asset falls within the agreed scope; unresolved items stay private.
- [ ] **25. Create and feature the cleared research page — 45–60 minutes; after 22–24.** Add it under `_projects/`, include a concise result/method summary, and place it ahead of the supporting software. **Done:** the homepage shows the core research alongside the software and CFD work.

**If clearance is delayed:** continue Phases 4–6 using allowed material. Do not treat a wait as a reason to stop the homepage and software improvements.

## Phase 4 — Give the DIW suite a measured result

**Milestone:** the page reports a reproducible comparison against manual reference measurements and a separately measured workflow time.

- [ ] **26. Define a small benchmark protocol — 30–45 minutes.** Start with about 10 permitted images spanning clean and difficult boundaries. Decide scale calibration, fixed measurement locations, reference procedure, error metric, and failure reporting before running the comparison. Hand measurements are a reference with their own uncertainty. **Done:** a written protocol makes matching automated/manual measurements possible.
- [ ] **27. Create the reference-measurement sheet — 30–60 minutes.** Measure the predefined positions manually and repeat a subset to estimate reference repeatability. Work in small batches if needed. **Done:** each reference measurement has an image ID, position, units, and calibration record.
- [ ] **28. Run the automated analysis — 30–45 minutes plus runtime.** Use the same images and positions; save settings and failed detections alongside the outputs. **Done:** comparisons are matched and failures are counted rather than removed silently.
- [ ] **29. Calculate and inspect the errors — 30–60 minutes; after 27–28.** Report sample size, mean absolute error in micrometres, signed bias, and an error plot. Explain that multiple positions in one image are not independent images. Inspect poor cases before interpreting the summary. **Done:** the calculation can be traced to the saved measurements.
- [ ] **30. Measure task time separately — 30–60 minutes.** Time the same end-to-end task manually and with the tool over several comparable samples, including setup, calibration, review, and export. **Done:** any time-saving statement gives the task, sample count, and measured times.
- [ ] **31. Publish a compact benchmark result — 30–45 minutes; after 29–30 and clearance.** Add one table or plot, the protocol summary, failures, and the limits of the small sample. Use the actual result even if it reveals improvements needed. **Done:** the DIW page has a defensible quantitative outcome rather than a promised future verification.

## Phase 5 — Strengthen the CFD story in manageable steps

**Milestone:** the page distinguishes the existing simulation finding from convergence, mesh sensitivity, validation, and any future AC comparison.

- [ ] **32. Reconcile the original drag calculations — 45–60 minutes initially.** Work from the retained Physics IA report and available raw outputs. Recalculate per-speed Cd with consistent force, density, speed, and reference area; identify the source of conflicting summaries. **Done:** a calculation table reconciles the reported values or explicitly records which values cannot be recovered.
- [ ] **33. Clarify what the current uncertainty represents — 30–45 minutes; after 32.** Describe iteration sensitivity separately from mesh/model uncertainty. Explain the bounding-rectangle reference area and state that Reynolds/blockage sensitivity was not evaluated if that remains true. **Done:** uncertainty wording matches the checks actually performed.
- [ ] **34. Plan one mesh-sensitivity study — 30–45 minutes.** Choose one speed and both window states, define three mesh levels, common convergence criteria, and the drag outputs to compare. Check that the original setup can be rerun first. **Done:** there is a feasible six-case plan with consistent geometry and settings.
- [ ] **35. Run the mesh cases in batches — 30–60 minutes of setup per batch; solver time separate.** Start coarse, then medium, then fine; retain mesh counts, residual histories, force histories, and settings. **Done:** all planned cases have usable outputs or documented failures.
- [ ] **36. Summarize mesh sensitivity — 30–45 minutes; after 35.** Compare each configuration's drag and their difference across meshes. If changes remain material, report unresolved sensitivity and schedule refinement instead of claiming independence. **Done:** the page can state precisely how sensitive the result is to mesh choice.
- [ ] **37. Select a reference validation case — 30–45 minutes.** Choose a geometry with accessible reference measurements and conditions you can match. Prepare its source, setup, and comparison target; a different vehicle's Cd is not interchangeable with this model. **Done:** a feasible validation case is defined. Running it is a later batch sized to the solver effort.
- [ ] **38. Run and compare the reference case — separate setup, run, and analysis sessions.** Record settings and discrepancy against the chosen reference. **Done:** the result supports a bounded discussion of the modeling approach, without implying the Santa Fe geometry itself has been experimentally validated.
- [ ] **39. Update the CFD result and uncertainty discussion — 30–45 minutes; after available checks.** Separate iteration, mesh, inputs/reference-area, and model/validation limitations. Do not invent a numerical model uncertainty from a single reference comparison. **Done:** completed checks and remaining uncertainties are easy to distinguish.

**Optional extension, after the above:** define an AC-power comparison only if it serves your portfolio goals. It needs compatible operating conditions, a documented power estimate, and a consistent energy-system boundary. The existing drag-only conclusion is already useful and does not require this extension.

## Phase 6 — Show hands-on engineering, then decide on the desk project

**Milestone:** the portfolio contains physical design/build/test evidence, either within the research page or in one small standalone project.

- [ ] **40. Audit existing build evidence — 30 minutes; Simon.** Look for an allowed research fixture, CAD model, printed part, sensor test setup, or electronics build. Check personal ownership and any adapted design credit. **Done:** select one candidate with a photo/model, a clear purpose, and a testable requirement.
- [ ] **41. Choose one test and success criterion — 30 minutes.** Examples: fixture repeatability, fit tolerance, deflection under load, or sensor readout stability. Define what will be measured before testing. **Done:** one small experiment can demonstrate whether the design meets its requirement.
- [ ] **42. Capture the design and physical build — 30–60 minutes if already built.** Save a CAD view, build photo, and short design-decision note. If a new build is needed, split modeling, fabrication, and assembly into separate sessions. **Done:** readers can see both the intended design and actual hardware.
- [ ] **43. Run the test and record the outcome — 30–60 minutes.** Keep raw observations, units, and repeat measurements where appropriate. Record what changed after testing. **Done:** there is an actual result, including a failed requirement if that is what occurred.
- [ ] **44. Add the hands-on evidence to the site — 45–60 minutes.** Extend the research page if this belongs to the same work; create a separate case study only for a distinct engineering problem. **Done:** CAD/fabrication/testing skills have visible evidence without duplicating a project.
- [ ] **45. Make a final desk-project decision — 20 minutes.** Give recovery one bounded search session for the original report and data. If found, schedule a separate rebuild with the lamp geometry, sensor-angle response, calibration, and measured-vs-predicted comparison checked. If not found, leave it unfeatured; another project does not need to replace it immediately. **Done:** the featured grid contains only entries with useful, defensible evidence.

## Phase 7 — Make the work easy to inspect

- [ ] **46. Improve one public project README at a time — 30–45 minutes each.** Include purpose, a real screenshot, verified setup/use, one example output, your contribution, credits, and known limits. Only use cleared code/data. **Done:** a visitor can understand the repository without reading all the source.
- [ ] **47. Link the correct repositories from the case studies — 20–30 minutes.** Use actual project repository URLs and descriptive labels. If a research repo is private, retain permitted source links or state code availability accurately; do not link to an inaccessible placeholder. **Done:** each available code link leads to the relevant inspectable work.
- [ ] **48. Review each featured page from a hiring perspective — 30 minutes.** In its opening screen, check for the problem, your role, one takeaway, and a useful visual. Move repeated caveats into a short limitations section while keeping necessary qualifications beside the claims they affect. **Done:** the achievement is clear and remains accurate.
- [ ] **49. Complete the release verification — 30–45 minutes per changed batch.** Follow the procedure below and record actual outcomes. **Done:** the generated pages, changed layouts, links, and evidence captions pass the relevant checks.
- [ ] **50. Check the deployed site after an authorized release — 15–20 minutes.** Confirm the updated titles, cards, resume, images, and source links are live on desktop and mobile. Ask one person to identify your strongest project and contribution after a quick read. **Done:** the deployed site reflects the reviewed changes; unclear wording becomes a specific follow-up task.

## Verification procedure for each release batch

Use the existing workflow documented in `docs/verification.md`:

1. Run `bundle exec jekyll build` in an environment with the project's Ruby/Bundler dependencies installed.
2. Run `python scripts/check_project_site.py` against the generated `_site` directory. If prerequisites are missing, resolve setup or record the unverified check; do not assume an old passing result covers new changes.
3. Inspect affected pages at approximately 390 px and 1440 px. Include a narrow-width check when changing grids, tables, or navigation. Check text legibility, image captions, overflow, and keyboard focus.
4. Click changed internal links, resume downloads, and external repo links; the existing validator does not verify every external URL.
5. Check browser titles and ensure changed pages contain no placeholders or illustration captions attached to real data.
6. Inspect generated output for private drafts/raw research. Keep uncleared material outside the public repository; `docs/` is already excluded by `_config.yml`.
7. Record the batch's actual checks in `docs/verification.md`, then review the diff before release.

## First three sessions

| Session | Work | Deliverable |
| --- | --- | --- |
| 1, about 45 minutes | Tasks 01, 02, and 04 | Specific hero, accurate project link, distinct page titles |
| 2, about 45–60 minutes | Tasks 05 and 06; start 11 | Personal footer, skills evidence list, initial clearance inventory |
| 3, about 60 minutes | Tasks 07 and 09; verify the changed pages | Skills supported by projects and clearer project takeaways |

Then complete the remaining Phase 1 tasks and prioritize the real DIW screenshots. The fastest meaningful improvement is a clearer homepage plus real software evidence; mesh refinement and an additional build can follow in later sessions.

## Inputs Simon can prepare while implementation proceeds

- Exact module ownership and collaborator credit.
- Cleared microscopy/example files and the PI/lab publication decision.
- A description of the manual analysis workflow, including what steps were actually performed.
- Available original CFD files and calculation records.
- One existing physical build with clear personal contribution and test evidence.

These inputs unblock factual claims. Website copy, layout, metadata, and navigation tasks can proceed independently.
