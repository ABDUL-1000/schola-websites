# Schola feature catalog

What the product does **today**, checked against the code (November 2026). This
is the source for marketing copy; `src/lib/product-catalog.ts` holds the same
facts for the site. If a feature isn't in the "Live" column it must not be
advertised as available.

> `PLATFORM_FEATURE_MATRIX.md` predates the latest work and lists some items as
> live that aren't (and some live items as roadmap). Prefer this file.

## Portals

| Portal | App | Who signs in |
|---|---|---|
| School portal | `schola-school-web` | The school account (owner / proprietor) |
| Staff portal | `schola-staff-web` | Every staff member; extra sections appear per role |
| Student portal | `schola-student-web` | Students |
| Public pages | `schola-school-web` (`/enroll`, `/staff/register`) | Parents and job applicants, no login |
| Marketing site | `schola-websites` | Everyone |

Each school gets its own subdomain, e.g. `yourschool.schola.com.ng`.

## Roles

| Role | Granted by | Adds to the staff portal |
|---|---|---|
| Teacher | Everyone | Score entry, CBT, question papers, attendance, lesson notes, timetable, HR self-service |
| Admin | School owner | Administration: teachers, classes, students, results, enrolment & staff queues |
| Bursar | School owner | Finance: overview, student fees, payment records, fee setup |
| Exam officer | School owner | Exam Office: review queue, question bank |
| Form master | Owner or admin (per class) | My Form Class: students, fee status, report sheet, report cards |

A staff member can hold several roles. Legacy staff with `roles = ADMIN` count as Admin.

## Live

### Results
- Assessment components per subject/term (must total 100) — school portal.
- Score entry by subject teachers — staff portal → Grading.
- Class report sheet: every student × subject, totals, grades (school grade scale or default A–F), subject and class positions with ties, class/subject averages.
- Printable report card per student: school logo/address, components, grade, position, class stats, attendance, teacher remarks.

### Exams
- CBT builder (objective, theory, essay, file upload), publish, student attempts, theory grading.
- Written question papers: sections, objective (with answer key) and theory (marking guide) questions, optional file attachment; draft → submit → approve/reject (reason required) → resubmit; comment threads.
- Exam officer review queue for written and CBT; rejected CBT returns to draft.
- Print and PDF download of any exam/test: A4 letterhead (logo, address, contacts), session and term, details grid, name/reg. no. lines; marking-guide version for officers/admins/school/own papers.
- Question bank: all exams & tests filterable by session, term, class, subject, type, written/CBT, status.

### Fees
- Fee items per term for all classes or chosen classes.
- Payments: cash, transfer, POS, card, cheque, online, other; reference; date; recorder.
- Per-student adjustments (discount/scholarship or extra charge) with reason.
- Register: total due, paid, balance, status Paid / Part paid / Owing / No bill; filters and search.
- Overview: expected, collected, outstanding, collection rate, by class, by method, payroll for the term's months.
- Read-only views for the school owner and form masters.

### Admissions & people
- Public enrolment (4 steps) and staff registration (role cards) on the school's link; links can be closed.
- Review queues for school owner and admins; approve & enroll emails the parent login details; decline emails an optional note; staff approval emails an invite.
- Add/edit staff, classes, students; form-master assignment; multi-branch.

### ID cards, certificates & letters
- ID cards for students and staff: portrait or landscape, 4 designs, school colours, motto, signature, chosen details; 3D viewer; print at real size (fronts and mirrored backs for double-sided printing) or download as one PDF, per person, class or all staff. Staff and students see their own card. Free plan: first 100 students and 10 staff.
- Certificates: templates from presets (graduation, testimonial, primary leaving, MSSN, FCS, subject excellence, award, blank), 4 styles, own wording with placeholders, per-student lines (e.g. conduct), up to 3 signatures, seal, serial number and barcode. Give to one student, picked students, a whole class or past graduates; print or download as PDF. Students (including graduates) see theirs in 3D. All plans.
- Admission letters (students) and appointment letters (staff): school-written wording with placeholders ({studentName}, {class}, {regNumber}, {jobTitle}, {startDate}…), classic or modern style, colours, logo, motto, signatory, signature and stamp, footer note, live preview. Approval does not send a letter; the school sends it from Management → Letters to one person or many. Each is emailed as a PDF attachment (made on the server) and saved as sent, so later wording changes don't alter it. Students and staff view theirs on their portal (envelope animation) and download or print it. All plans.
- Staff settings page: photo, title, gender, phone, emergency contact, password, theme.

### Other
- Attendance (class register, staff clock-in), timetable, lesson notes, announcements, student remarks.
- HR: leave requests and approvals, payroll, payslips.
- Book-a-demo requests stored in the API (`demo_requests`) and emailed to `SALES_EMAIL`.

## Partly live
- **Student portal**: CBT exams, assignments, scores from attempted exams, timetable. *No term report cards yet.*
- **Parents**: online enrolment and emails only. Guardian accounts exist in the API but there is no parent web app.
- **AI question generator / AI tutor**: UI only, no AI backend — do not advertise.

## Not built (roadmap)
- Parent portal (balance, payments, report cards, announcements)
- Dedicated bank account numbers / automatic transfer matching
- PDF receipts and invoices; WhatsApp delivery
- Session rollover: promotion and carrying balances forward
- Result lock / publish workflow; watermarked report cards
- Bulk Excel import of students; library and inventory

### Recruitment
- Vacancies with their own job link (draft / open / closed, closing date, extra application questions). Free plan: 1 open vacancy at a time.
- Candidates apply with CV, photo and documents (consent tick-box); one active application per person per school; confirmation email.
- Pipeline: applied → shortlisted → invited → tested → interviewed → passed / not successful → hired (or turned down). Every step optional; hire from any stage.
- Invitations email date, time, venue and a personal CBT access code.
- Recruitment CBT: objective + theory questions (or imported from the question bank), shuffle, supervised sessions with a 6-digit code, live monitor, auto-submit at time-up, theory marking.
- Interview criteria and panel scoring (school portal or staff "Interviews" page), averaged; weighted total and pass mark with manual override.
- Publish results: every candidate emailed their CBT, interview and total scores. Hire → pending staff applications → approval → appointment letter.
- New "HR / Recruitment" staff role (Admin and HR can run recruitment from the staff portal). Unsuccessful candidates' CVs deleted a month after the decision.

### AI
- Teachers: AI lesson notes, lesson plans and exam questions (saved results reused at no cost).
- Scan to type: photograph a printed or handwritten paper (up to 10 pages); AI returns sections, questions, options and marks for review beside the photo (unclear parts and AI-suggested answers flagged), then saves into a written paper or CBT exam. Each page counts as one AI generation.
- Student AI Tutor: typed or photographed questions, step-by-step answers at class level (solve, explain, quiz me, check my answer), saved conversations, paused during CBT exams, school can switch off and set the per-student daily limit.
- Limits: platform defaults plus per-school overrides and a daily cap across all schools, set in the super admin (AI usage page).

### Downloads
- Any written paper or CBT exam downloads as PDF or as an editable Word (.docx) document on the school letterhead, with or without the marking guide.
