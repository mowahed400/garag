# Prompt 5: Add Garage Wizard

```
Read docs/masteradmin-brief.md (all sections, especially H–M) and docs/masteradmin-checklist.md.

Build the إضافة كراج wizard (3 frames) and wire تعديل الكراج to it.

Frames:
- إضافة كراج (step 1 · البيانات والتشغيل) 23:1522 → /garages/create (garages.create, currently a placeholder)
- إضافة كراج · اختيار الاشتراك (step 2 · الاشتراك) 25:2176 → /garages/create/plan (garages.create.plan)
- إضافة كراج · مراجعة البيانات (step 3 · المراجعة) 25:2361 → /garages/create/review (garages.create.review)
Breadcrumb in the design: الإدارة المركزية / إضافة كراج.

Design source (the Figma MCP call limit is exhausted; do not depend on Figma calls):
- docs/figma/masteradmin-page-16-665.xml has every layer (texts, sizes, node ids). Dump each frame's content in reading
  order (rows are left-to-right in Figma: reverse horizontal children once, never twice) and use the Arabic copy exactly.
- If design/ contains PNG exports of these frames, compare against them. If it does not, tell me which frames you
  need exported before guessing colors or emphasis.
- Try one Figma call only if useful; if it returns the Starter-plan limit error, continue without it.

Behaviour:
- Stepper (existing Stepper component): ١. البيانات والتشغيل → ٢. الاشتراك → ٣. المراجعة. Steps are not clickable.
- Prototype links: step 1 "متابعة إلى الاشتراك" → step 2; step 2 "رجوع إلى البيانات" → step 1 and
  "متابعة إلى المراجعة" → step 3; step 3 "رجوع إلى الاشتراك" → step 2. "حفظ مسودة" and the final submit on step 3
  have no screen: keep them visible, show a short success toast (vue-sonner is installed) and do nothing else.
- Frontend-only wizard state shared across the three routes (a composable or reactive store kept in sessionStorage so a
  refresh keeps the data). No DB, no API.
- Client-side validation for required (*) fields on step 1 before moving on; errors under the field, in both languages.
- Step 1 fields as in the design: owner (select), name, the other field pairs, plus the three cards in
  "تصنيف الموقع وتجهيزاته" (عقد الكراج، التجهيزات والخدمات، نوع الموقع *). Use FormField/FormInput/FormSelect; add
  checkbox/radio-card components if the design needs them.
- Step 2: plans أساسي / احترافي / مؤسسي as selectable cards (reuse planLabel from mocks/companies) with the
  details/billing shown in the frame.
- Step 3: read-only summary of steps 1–2 built from the wizard state.
- تعديل الكراج on تفاصيل الكراج and the four garage profiles is currently `inactive`: make it open step 1 prefilled
  with that garage's mock data (mansour, karrada, jadriya, shatt, nahr), with the title/breadcrumb switched to
  تعديل الكراج. Keep it simple: same three steps, same routes with a `?garage=<slug>` query.

Rules (from the brief):
- All copy through resources/js/i18n (ar exact from Figma, en written by you). Locale digits via n()/money()/date().
- Responsive: check ~390, ~768 and 1440px in ar and en; form field pairs `grid gap-3 md:grid-cols-2`; no horizontal
  page overflow.
- Reuse shared components; new shared pieces go in resources/js/components/admin and get listed in the brief.

Finish:
- Screenshot every step at 1440 (ar), 390 (ar) and 1440 (en); fix differences against the design.
- Click through the whole flow in headless Chrome (demo login): create → plan → review → back links, validation
  errors, edit-garage prefill.
- Add feature tests for the new routes, run npm run check, types:check, pint, build.
- Tick the 3 frames in the checklist, add a section N to the brief (decisions, inferred colors, inactive items),
  commit, and give me a short summary in Arabic: screens done, components added, differences from the design,
  anything inactive or inferred.
```
