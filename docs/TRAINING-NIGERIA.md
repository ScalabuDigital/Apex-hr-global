# Training pages for Nigeria (Wave 1)

Corporate training and professional exam preparation for Nigeria on
www.apexhrllc.com. The page list was approved on 30 November 2026, and the
pages were switched on the same day (`TRAINING_READY_TO_INDEX = true`): they
are indexable, in the sitemap and linked from `/ng/` and the Nigerian city
pages. The copy is still an AI first draft; the checklist below is still
outstanding and should be worked through with Apex HR.

## Decisions

| Decision | Rule |
| --- | --- |
| Site | www.apexhrllc.com only, under `/ng/training/`. The UK site is unchanged. |
| Certifications | Exam preparation only. Apex HR is not an approved centre, learning partner or awarding body. |
| Fees and payment | Enquiry only. No prices or online payment until fees and a payment account are confirmed. |
| CIPD, NEBOSH, IOSH | On hold. These normally require registration through an approved centre or partner; check each body's current rules before any page is written. |

## Pages

| Page | URL |
| --- | --- |
| Training hub | `/ng/training/` |
| Corporate training | `/ng/training/corporate/` |
| Leadership & Management Training | `/ng/training/corporate/leadership-and-management/` |
| HR Management Training for Managers | `/ng/training/corporate/hr-management/` |
| Project Management Training for Teams | `/ng/training/corporate/project-management/` |
| Excel & Power BI Training for Teams | `/ng/training/corporate/excel-and-power-bi/` |
| Exam preparation | `/ng/training/professional/` |
| SHRM Certification Exam Preparation | `/ng/training/professional/shrm-exam-preparation/` |
| ACCA Exam Preparation | `/ng/training/professional/acca-exam-preparation/` |
| CIMA Exam Preparation | `/ng/training/professional/cima-exam-preparation/` |
| PMP Exam Preparation | `/ng/training/professional/pmp-exam-preparation/` |
| PRINCE2 Exam Preparation | `/ng/training/professional/prince2-exam-preparation/` |

## Where things live

- Page list and the publish switch: `src/config/training.ts` (`TRAINING_READY_TO_INDEX`)
- Copy: `src/content/training-data.ts` (AI first draft, needs Apex HR review)
- Templates: `src/components/templates/training-templates.tsx`
- Enquiry form: `src/components/content/training-enquiry-form.tsx`. Like the
  contact form, it opens a pre-filled email to `hello@apexhrllc.com`; there
  is no backend.
- Routes: `src/lib/training-route.tsx` and `src/app/ng/training/`
- Link band on `/ng/` and the Nigerian city pages:
  `src/components/sections/training-band.tsx` (hidden until publish)
- Rules guarded by `tests/unit/training-pages.test.tsx`: no accreditation,
  approval, guarantee or pass-rate claims; an independence notice on every
  exam page; no fees or currency; noindex and no sitemap entries while drafts.

## Still to confirm with Apex HR

Apex HR to confirm:

- [ ] Which Wave 1 programmes it will run
- [ ] For each exam: levels or papers covered, and what preparation includes
- [ ] Delivery formats and locations (online, Lagos, Abuja, in-house)
- [ ] Course length and intake pattern, or "dates on request"
- [ ] Any instructors to name, with checkable qualifications
- [ ] Who answers enquiries, and the expected reply time
- [ ] The business name to use in Nigeria ("Apex HR LLC" or "Apex HR Consulting Limited")
- [ ] Copy review of all 12 pages; legal review of the HR Management page and
      the ITF note on the corporate hub
- [ ] A privacy notice that covers Nigeria's Data Protection Act 2023

To take the pages down again, set `TRAINING_READY_TO_INDEX = false` in
`src/config/training.ts` and redeploy. That adds `noindex`, removes them
from the sitemap and hides the links on the Nigeria pages.
