tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81'
        }
      }
    }
  }
};

(function () {
      'use strict';

      const STORAGE_KEY = 'gradeflow_platform_state_v1';

      // Initial Rich Sample Data
      function createSeedData() {
        return {
          authStep: 'signup', // 'signup' | 'confirmed' | 'login' | 'role_select' | 'home'
          currentUser: null,
          pendingSignup: null,
          accounts: [
            { name: 'Prof. Nadia Kamran', email: 'teacher@gradeflow.edu', password: 'password123', createdAt: '2026-12-18' },
            { name: 'Amina Tariq', email: 'student@gradeflow.edu', password: 'password123', createdAt: '2026-12-18' }
          ],
          role: 'teacher', // 'teacher' | 'student'
          teacherTab: 'dashboard', // 'dashboard' | 'create' | 'assessments' | 'submissions'
          studentTab: 'portal', // 'portal' | 'my_submissions'
          activeTeacher: { name: 'Prof. Nadia Kamran', email: 'nadia.kamran@gradeflow.edu' },
          activeStudent: 'Amina Tariq',
          students: ['Amina Tariq', 'Bilal Ahmed', 'Sara Malik', 'Hamza Raza'],
          assessments: [
            {
              id: 'asmt-quiz-1',
              type: 'quiz',
              title: 'Data Structures & Complexity — Quiz 1',
              course: 'CS-201 Data Structures',
              dueDate: '2026-12-28',
              maxPoints: 30,
              strictness: 'balanced',
              description: 'Covers Big-O notation, arrays, hash tables, and stack/queue behavior. Short answers are graded against the uploaded solution key concepts.',
              referenceFileName: 'CS201_Quiz1_Solution_Key.txt',
              referenceContent: 'Solution Key: Hash tables offer O(1) average lookup using hash functions and collision resolution (chaining or open addressing). A stack uses LIFO order while a queue uses FIFO order. Binary search requires sorted input and runs in O(log n).',
              createdAt: '2026-12-18',
              questions: [
                {
                  id: 'q1',
                  kind: 'mcq',
                  prompt: 'What is the average-case time complexity of lookup in a well-sized hash table?',
                  options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                  correctIndex: 0,
                  points: 10,
                  solution: 'A well-sized hash table maps keys directly to bucket indices via a hash function, giving O(1) average lookup.'
                },
                {
                  id: 'q2',
                  kind: 'mcq',
                  prompt: 'Which data structure follows the Last-In, First-Out (LIFO) principle?',
                  options: ['Queue', 'Stack', 'Linked List', 'Min-Heap'],
                  correctIndex: 1,
                  points: 10,
                  solution: 'A Stack pushes and pops from the top, strictly following LIFO ordering.'
                },
                {
                  id: 'q3',
                  kind: 'short',
                  prompt: 'Briefly explain why binary search is faster than linear search and state its prerequisite.',
                  points: 10,
                  keywords: ['sorted', 'half', 'divide', 'log n', 'logarithmic'],
                  solution: 'Binary search requires a sorted array/list. It repeatedly divides the search interval in half, achieving O(log n) logarithmic time complexity compared to linear search O(n).'
                }
              ],
              criteria: []
            },
            {
              id: 'asmt-assign-1',
              type: 'assignment',
              title: 'Web Accessibility & Semantic HTML Audit',
              course: 'SE-304 Web Engineering',
              dueDate: '2026-12-30',
              maxPoints: 100,
              strictness: 'balanced',
              description: 'Submit a structured audit report identifying semantic HTML improvements, keyboard navigation checks, color contrast issues, and ARIA usage on any modern webpage.',
              referenceFileName: 'Accessibility_Grading_Rubric.md',
              referenceContent: 'Evaluates semantic structure (header, main, nav, headings), keyboard accessibility & focus states, WCAG contrast ratios (4.5:1 text), ARIA labels/alt text, and actionable remediation steps.',
              createdAt: '2026-12-19',
              questions: [],
              criteria: [
                {
                  id: 'c1',
                  name: 'Semantic HTML Structure',
                  description: 'Identifies proper use of landmarks (<header>, <main>, <nav>), heading hierarchy, and native elements.',
                  maxPoints: 30,
                  keywords: ['semantic', 'header', 'main', 'nav', 'heading', 'html', 'landmark', 'button']
                },
                {
                  id: 'c2',
                  name: 'Keyboard & ARIA Accessibility',
                  description: 'Addresses focus management, tab order, alt text for images, and appropriate ARIA labels.',
                  maxPoints: 25,
                  keywords: ['keyboard', 'focus', 'tab', 'aria', 'alt', 'label', 'screen reader']
                },
                {
                  id: 'c3',
                  name: 'Color Contrast & Visual Clarity',
                  description: 'Evaluates WCAG contrast ratios (4.5:1), font readability, and non-color indicators.',
                  maxPoints: 20,
                  keywords: ['contrast', 'wcag', '4.5', 'ratio', 'color', 'readability', 'font']
                },
                {
                  id: 'c4',
                  name: 'Remediation Plan & Structure',
                  description: 'Provides clear before/after fixes, prioritized recommendations, and clear formatting.',
                  maxPoints: 25,
                  keywords: ['fix', 'recommend', 'priority', 'before', 'after', 'improve', 'solution', 'step']
                }
              ]
            },
            {
              id: 'asmt-proj-1',
              type: 'project',
              title: 'Full-Stack Expense Tracker Capstone Project',
              course: 'CS-410 Software Design',
              dueDate: '2027-01-05',
              maxPoints: 100,
              strictness: 'balanced',
              description: 'Submit your project documentation, architecture summary, core feature list, repository/demo link, and testing strategy for your expense tracker app.',
              referenceFileName: 'Capstone_Project_Criteria.txt',
              referenceContent: 'Capstone project grading: clean modular architecture, working CRUD + filtering/charts, responsive UI/UX, validation & error handling, and clear README/testing notes.',
              createdAt: '2026-12-20',
              questions: [],
              criteria: [
                {
                  id: 'p1',
                  name: 'System Architecture & Code Quality',
                  description: 'Modular design, clear state/data model, separation of concerns, and maintainable code.',
                  maxPoints: 30,
                  keywords: ['architecture', 'module', 'component', 'state', 'api', 'database', 'schema', 'clean']
                },
                {
                  id: 'p2',
                  name: 'Core Features & Functionality',
                  description: 'Implements CRUD expense logging, categories, filtering, totals, and visual charts/reports.',
                  maxPoints: 30,
                  keywords: ['crud', 'add', 'edit', 'delete', 'category', 'filter', 'chart', 'budget', 'export']
                },
                {
                  id: 'p3',
                  name: 'UI/UX & Responsive Design',
                  description: 'Polished layout, mobile responsiveness, accessibility, and clear feedback states.',
                  maxPoints: 20,
                  keywords: ['responsive', 'mobile', 'ui', 'ux', 'design', 'layout', 'tailwind', 'accessible']
                },
                {
                  id: 'p4',
                  name: 'Testing, Validation & Documentation',
                  description: 'Input validation, edge-case handling, unit/integration tests, and clear README instructions.',
                  maxPoints: 20,
                  keywords: ['test', 'validation', 'error', 'readme', 'documentation', 'deploy', 'github', 'demo']
                }
              ]
            }
          ],
          submissions: [
            {
              id: 'sub-1',
              assessmentId: 'asmt-quiz-1',
              studentName: 'Amina Tariq',
              submittedAt: '2026-12-21T10:15:00Z',
              type: 'quiz',
              answers: { q1: 0, q2: 1, q3: 'Binary search works on a sorted array and divides the list in half each step, giving O(log n) logarithmic time.' },
              contentText: '',
              fileName: '',
              fileSize: 0,
              autoScore: 30,
              finalScore: 30,
              maxPoints: 30,
              status: 'graded',
              teacherNote: 'Crisp and accurate explanation!',
              breakdown: [
                { label: 'Q1: Hash table average lookup', score: 10, max: 10, feedback: 'Correct answer selected (O(1)).', matched: ['O(1)'], missing: [] },
                { label: 'Q2: LIFO data structure', score: 10, max: 10, feedback: 'Correct answer selected (Stack).', matched: ['Stack'], missing: [] },
                { label: 'Q3: Binary search prerequisite', score: 10, max: 10, feedback: 'Strong solution coverage (100% key concepts matched).', matched: ['sorted', 'half', 'divide', 'log n', 'logarithmic'], missing: [] }
              ]
            },
            {
              id: 'sub-2',
              assessmentId: 'asmt-quiz-1',
              studentName: 'Bilal Ahmed',
              submittedAt: '2026-12-21T14:40:00Z',
              type: 'quiz',
              answers: { q1: 0, q2: 0, q3: 'It only works when data is sorted so it can check the middle element.' },
              contentText: '',
              fileName: '',
              fileSize: 0,
              autoScore: 14,
              finalScore: 15,
              maxPoints: 30,
              status: 'reviewed',
              teacherNote: 'Good intuition on sorted input; review Queue (FIFO) vs Stack (LIFO).',
              breakdown: [
                { label: 'Q1: Hash table average lookup', score: 10, max: 10, feedback: 'Correct answer selected (O(1)).', matched: ['O(1)'], missing: [] },
                { label: 'Q2: LIFO data structure', score: 0, max: 10, feedback: 'Selected Queue; expected Stack.', matched: [], missing: ['Stack'] },
                { label: 'Q3: Binary search prerequisite', score: 4, max: 10, feedback: 'Partial match. Include how it halves the search range and O(log n) complexity.', matched: ['sorted'], missing: ['half', 'divide', 'log n', 'logarithmic'] }
              ]
            },
            {
              id: 'sub-3',
              assessmentId: 'asmt-assign-1',
              studentName: 'Sara Malik',
              submittedAt: '2026-12-22T09:20:00Z',
              type: 'assignment',
              answers: {},
              contentText: 'Accessibility Audit Report:\n1. Semantic HTML: Replaced generic div wrappers with header, nav, main, and proper heading hierarchy using button elements for actions.\n2. Keyboard & ARIA: Tested tab order, added visible focus outlines, alt text for hero images, and aria-label tags for screen reader support.\n3. Contrast: Checked WCAG 4.5:1 ratio and adjusted muted gray body text color for readability.\n4. Remediation Plan: Prioritized high-impact fixes with before and after code snippets and a step-by-step rollout.',
              fileName: 'sara_accessibility_audit.md',
              fileSize: 4218,
              autoScore: 93,
              finalScore: 93,
              maxPoints: 100,
              status: 'graded',
              teacherNote: '',
              breakdown: [
                { label: 'Semantic HTML Structure', score: 28, max: 30, feedback: 'Strong alignment with rubric criteria (7/8 key concepts covered).', matched: ['semantic', 'header', 'main', 'nav', 'heading', 'html', 'button'], missing: ['landmark'] },
                { label: 'Keyboard & ARIA Accessibility', score: 25, max: 25, feedback: 'Strong alignment with rubric criteria (7/7 key concepts covered).', matched: ['keyboard', 'focus', 'tab', 'aria', 'alt', 'label', 'screen reader'], missing: [] },
                { label: 'Color Contrast & Visual Clarity', score: 17, max: 20, feedback: 'Good coverage (6/7 concepts). Consider adding explicit font size/scale checks.', matched: ['contrast', 'wcag', '4.5', 'ratio', 'color', 'readability'], missing: ['font'] },
                { label: 'Remediation Plan & Structure', score: 23, max: 25, feedback: 'Clear, prioritized remediation plan (6/8 concepts covered).', matched: ['fix', 'priority', 'before', 'after', 'step', 'solution'], missing: ['recommend', 'improve'] }
              ]
            },
            {
              id: 'sub-4',
              assessmentId: 'asmt-proj-1',
              studentName: 'Hamza Raza',
              submittedAt: '2026-12-22T18:05:00Z',
              type: 'project',
              answers: {},
              contentText: 'Expense Tracker Project Submission\nDemo: https://github.com/hamza-dev/expense-tracker\nArchitecture: Built with clean modular component architecture using a centralized state store and REST API connected to a PostgreSQL database schema.\nFeatures: Supports full CRUD (add, edit, delete expenses), category tags, date filter, monthly budget tracker, and CSV export with interactive chart visualizations.\nUI/UX: Mobile-first responsive layout designed with Tailwind CSS and clear empty states.\nTesting: Added input validation and error handling for invalid amounts plus a README with setup documentation.',
              fileName: 'expense_tracker_readme.md',
              fileSize: 6120,
              autoScore: 91,
              finalScore: 91,
              maxPoints: 100,
              status: 'graded',
              teacherNote: '',
              breakdown: [
                { label: 'System Architecture & Code Quality', score: 30, max: 30, feedback: 'Comprehensive coverage of architecture expectations (8/8 concepts).', matched: ['architecture', 'module', 'component', 'state', 'api', 'database', 'schema', 'clean'], missing: [] },
                { label: 'Core Features & Functionality', score: 30, max: 30, feedback: 'All required core features documented (9/9 concepts).', matched: ['crud', 'add', 'edit', 'delete', 'category', 'filter', 'chart', 'budget', 'export'], missing: [] },
                { label: 'UI/UX & Responsive Design', score: 15, max: 20, feedback: 'Good UI/UX coverage; consider detailing accessibility & contrast checks.', matched: ['responsive', 'mobile', 'ui', 'ux', 'design', 'layout', 'tailwind'], missing: ['accessible'] },
                { label: 'Testing, Validation & Documentation', score: 16, max: 20, feedback: 'Solid documentation and validation; mention automated test cases.', matched: ['validation', 'error', 'readme', 'documentation', 'github', 'demo'], missing: ['test', 'deploy'] }
              ]
            },
            {
              id: 'sub-5',
              assessmentId: 'asmt-assign-1',
              studentName: 'Bilal Ahmed',
              submittedAt: '2026-12-22T20:10:00Z',
              type: 'assignment',
              answers: {},
              contentText: 'Accessibility Audit Report:\n1. Semantic HTML: Replaced generic div wrappers with header, nav, main, and proper heading hierarchy using button elements for actions.\n2. Keyboard & ARIA: Tested tab order, added visible focus outlines, alt text for hero images, and aria-label tags for screen reader support.\n3. Contrast: Checked WCAG 4.5:1 ratio and adjusted muted gray body text color for readability.\n4. Remediation: Prioritized high-impact fixes with clear before and after examples.',
              fileName: 'bilal_a11y_report.md',
              fileSize: 3890,
              autoScore: 86,
              finalScore: 86,
              maxPoints: 100,
              status: 'graded',
              teacherNote: '',
              breakdown: [
                { label: 'Semantic HTML Structure', score: 28, max: 30, feedback: 'Strong alignment with rubric criteria (7/8 key concepts covered).', matched: ['semantic', 'header', 'main', 'nav', 'heading', 'html', 'button'], missing: ['landmark'] },
                { label: 'Keyboard & ARIA Accessibility', score: 25, max: 25, feedback: 'Strong alignment with rubric criteria (7/7 key concepts covered).', matched: ['keyboard', 'focus', 'tab', 'aria', 'alt', 'label', 'screen reader'], missing: [] },
                { label: 'Color Contrast & Visual Clarity', score: 17, max: 20, feedback: 'Good coverage (6/7 concepts). Consider adding explicit font size/scale checks.', matched: ['contrast', 'wcag', '4.5', 'ratio', 'color', 'readability'], missing: ['font'] },
                { label: 'Remediation Plan & Structure', score: 16, max: 25, feedback: 'Good start; expand on prioritized steps and solution rollout.', matched: ['fix', 'priority', 'before', 'after'], missing: ['recommend', 'improve', 'solution', 'step'] }
              ]
            }
          ]
        };
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.assessments) && Array.isArray(parsed.submissions)) {
              if (!Array.isArray(parsed.accounts)) {
                parsed.accounts = [
                  { name: 'Prof. Nadia Kamran', email: 'teacher@gradeflow.edu', password: 'password123', createdAt: '2026-12-18' },
                  { name: 'Amina Tariq', email: 'student@gradeflow.edu', password: 'password123', createdAt: '2026-12-18' }
                ];
              }
              if (!parsed.authStep) parsed.authStep = 'signup';
              return parsed;
            }
          }
        } catch (e) { /* ignore storage errors */ }
        return createSeedData();
      }

      let state = loadState();
      let dashboardChart = null;
      let submissionFilter = { type: 'all', assessmentId: 'all', query: '' };
      let studentFilter = { type: 'all', status: 'all' };

      // Draft state for Teacher Create Assessment form
      let createDraft = makeEmptyDraft('assignment');

      function makeEmptyDraft(type) {
        return {
          type: type || 'assignment',
          title: '',
          course: '',
          dueDate: '2027-01-10',
          strictness: 'balanced',
          description: '',
          referenceFileName: '',
          referenceContent: '',
          questions: [
            {
              id: 'dq-' + Date.now() + '-1',
              kind: 'mcq',
              prompt: '',
              options: ['', '', '', ''],
              correctIndex: 0,
              points: 10,
              solution: '',
              keywordsText: ''
            }
          ],
          criteria: [
            {
              id: 'dc-' + Date.now() + '-1',
              name: 'Accuracy & Requirements',
              description: 'Meets the core objectives described in the assignment instructions.',
              maxPoints: 40,
              keywordsText: 'requirement, accurate, complete, analysis'
            },
            {
              id: 'dc-' + Date.now() + '-2',
              name: 'Structure & Clarity',
              description: 'Well-organized presentation with clear explanations and supporting examples.',
              maxPoints: 30,
              keywordsText: 'structure, clear, example, summary'
            }
          ]
        };
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) { /* ignore quota errors */ }
      }

      function escapeHtml(str) {
        return String(str ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function formatBytes(bytes) {
        if (!bytes) return '';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
      }

      function formatDate(iso) {
        if (!iso) return '—';
        const d = new Date(iso);
        if (isNaN(d.getTime())) return iso;
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }

      function getLetterGrade(pct) {
        if (pct >= 93) return { letter: 'A', cls: 'bg-emerald-100 text-emerald-800' };
        if (pct >= 90) return { letter: 'A-', cls: 'bg-emerald-100 text-emerald-800' };
        if (pct >= 87) return { letter: 'B+', cls: 'bg-blue-100 text-blue-800' };
        if (pct >= 83) return { letter: 'B', cls: 'bg-blue-100 text-blue-800' };
        if (pct >= 80) return { letter: 'B-', cls: 'bg-blue-100 text-blue-800' };
        if (pct >= 75) return { letter: 'C+', cls: 'bg-amber-100 text-amber-800' };
        if (pct >= 70) return { letter: 'C', cls: 'bg-amber-100 text-amber-800' };
        if (pct >= 60) return { letter: 'D', cls: 'bg-orange-100 text-orange-800' };
        return { letter: 'F', cls: 'bg-rose-100 text-rose-800' };
      }

      function getTypeBadge(type) {
        const map = {
          quiz: { label: 'Quiz', icon: 'list-checks', cls: 'bg-violet-50 text-violet-700 border-violet-200' },
          assignment: { label: 'Assignment', icon: 'file-text', cls: 'bg-sky-50 text-sky-700 border-sky-200' },
          project: { label: 'Project', icon: 'folder-kanban', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
        };
        const t = map[type] || map.assignment;
        return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${t.cls}">
          <i data-lucide="${t.icon}" class="w-3 h-3"></i>${t.label}
        </span>`;
      }

      function showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        const colors = {
          success: 'bg-slate-900 text-white border-slate-800',
          error: 'bg-rose-600 text-white border-rose-700',
          info: 'bg-brand-600 text-white border-brand-700'
        };
        const icon = type === 'error' ? 'alert-circle' : type === 'info' ? 'info' : 'check-circle-2';
        const el = document.createElement('div');
        el.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium fade-in ${colors[type] || colors.success}`;
        el.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4 shrink-0"></i><span>${escapeHtml(message)}</span>`;
        container.appendChild(el);
        if (window.lucide) lucide.createIcons({ nodes: [el] });
        setTimeout(() => {
          el.style.opacity = '0';
          el.style.transition = 'opacity 0.25s ease';
          setTimeout(() => el.remove(), 250);
        }, 3200);
      }

      function openModal(title, bodyHtml, footerHtml = '', maxWidthClass = 'max-w-3xl') {
        const overlay = document.getElementById('modalOverlay');
        const dialog = document.getElementById('modalDialog');
        dialog.className = `bg-white rounded-2xl shadow-2xl border border-slate-200 w-full ${maxWidthClass} max-h-[90vh] flex flex-col overflow-hidden fade-in`;
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').innerHTML = bodyHtml;
        document.getElementById('modalFooter').innerHTML = footerHtml || `
          <button type="button" id="modalDefaultClose" class="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition">Close</button>
        `;
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        const dc = document.getElementById('modalDefaultClose');
        if (dc) dc.addEventListener('click', closeModal);
        if (window.lucide) lucide.createIcons({ nodes: [dialog] });
      }

      function closeModal() {
        document.getElementById('modalOverlay').classList.add('hidden');
        document.body.style.overflow = '';
      }

      // ============================================================
      // REAL AUTOMATED GRADING ENGINE
      // ============================================================
      function tokenizeKeywords(str) {
        return String(str || '')
          .toLowerCase()
          .split(/[\n,;]+/)
          .map(s => s.trim())
          .filter(Boolean);
      }

      function extractAutoKeywords(text) {
        const stop = new Set(['the','and','for','with','that','this','from','into','your','have','will','should','must','about','each','when','what','which','their','there','using','used','over','more','than','also','such','very','both','some','make','good','clear','well','work','code']);
        const words = String(text || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !stop.has(w));
        const freq = {};
        words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
        return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8).map(e => e[0]);
      }

      function gradeSubmission(assessment, payload) {
        const strictness = assessment.strictness || 'balanced';
        const depthBonus = strictness === 'lenient' ? 0.14 : strictness === 'strict' ? 0 : 0.07;

        const breakdown = [];
        let totalScore = 0;

        if (assessment.type === 'quiz') {
          const answers = payload.answers || {};
          assessment.questions.forEach((q, idx) => {
            const label = `Q${idx + 1}: ${q.prompt.length > 48 ? q.prompt.slice(0, 48) + '…' : q.prompt}`;
            const max = Number(q.points) || 0;

            if (q.kind === 'mcq') {
              const selected = answers[q.id];
              const isCorrect = Number(selected) === Number(q.correctIndex);
              const score = isCorrect ? max : 0;
              totalScore += score;
              const expectedLabel = q.options[q.correctIndex] ?? '';
              const chosenLabel = selected !== undefined && selected !== null && q.options[selected] !== undefined ? q.options[selected] : 'No answer';
              breakdown.push({
                label,
                score,
                max,
                matched: isCorrect ? [expectedLabel] : [],
                missing: isCorrect ? [] : [expectedLabel],
                feedback: isCorrect
                  ? `Correct answer selected (${expectedLabel}).`
                  : `Selected "${chosenLabel}". Expected "${expectedLabel}". ${q.solution ? 'Solution: ' + q.solution : ''}`.trim()
              });
            } else {
              const ansText = String(answers[q.id] || '').trim().toLowerCase();
              const kws = (q.keywords && q.keywords.length) ? q.keywords : extractAutoKeywords(q.solution || '');
              const matched = kws.filter(k => ansText.includes(k.toLowerCase()));
              const missing = kws.filter(k => !ansText.includes(k.toLowerCase()));
              let ratio = kws.length ? (matched.length / kws.length) : (ansText.length >= 20 ? 0.75 : 0);
              if (ansText.length >= 35 && ratio > 0) ratio = Math.min(1, ratio + depthBonus);
              if (!ansText) ratio = 0;
              const score = Math.round(max * ratio);
              totalScore += score;
              let feedback = '';
              if (!ansText) {
                feedback = 'No response submitted.';
              } else if (ratio >= 0.85) {
                feedback = `Strong solution coverage (${matched.length}/${kws.length} key concepts matched).`;
              } else if (ratio >= 0.45) {
                feedback = `Partial match (${matched.length}/${kws.length} concepts). Include: ${missing.slice(0, 3).join(', ')}.`;
              } else {
                feedback = `Limited match against solution key (${matched.length}/${kws.length} concepts). Missing key points: ${missing.slice(0, 4).join(', ')}.`;
              }
              breakdown.push({ label, score, max, matched, missing, feedback });
            }
          });
        } else {
          // Assignment or Project Rubric Grading
          const combinedText = `${payload.contentText || ''} ${payload.fileName || ''} ${payload.linkUrl || ''}`.trim();
          const lower = combinedText.toLowerCase();
          const wordCount = combinedText ? combinedText.split(/\s+/).filter(Boolean).length : 0;

          assessment.criteria.forEach((c) => {
            const max = Number(c.maxPoints) || 0;
            const kws = (c.keywords && c.keywords.length) ? c.keywords : extractAutoKeywords(c.name + ' ' + c.description);
            const matched = kws.filter(k => lower.includes(k.toLowerCase()));
            const missing = kws.filter(k => !lower.includes(k.toLowerCase()));

            let ratio = kws.length ? (matched.length / kws.length) : 0.6;
            // Factor in completeness/depth
            if (wordCount >= 40) ratio = Math.min(1, ratio + depthBonus);
            if (wordCount >= 100 && matched.length > 0) ratio = Math.min(1, ratio + 0.08);
            if (payload.fileName && ratio > 0) ratio = Math.min(1, ratio + 0.05);
            if (wordCount < 5 && !payload.fileName) ratio = 0;

            const score = Math.round(max * ratio);
            totalScore += score;

            let feedback = '';
            if (wordCount < 5 && !payload.fileName) {
              feedback = 'Insufficient submission content to evaluate this criterion.';
            } else if (ratio >= 0.85) {
              feedback = `Strong alignment with rubric (${matched.length}/${kws.length} key concepts addressed).`;
            } else if (ratio >= 0.5) {
              feedback = `Good progress (${matched.length}/${kws.length} concepts). Strengthen by addressing: ${missing.slice(0, 3).join(', ')}.`;
            } else {
              feedback = `Needs improvement (${matched.length}/${kws.length} concepts found). Missing: ${missing.slice(0, 4).join(', ')}.`;
            }

            breakdown.push({
              label: c.name,
              score,
              max,
              matched,
              missing,
              feedback
            });
          });
        }

        const maxPoints = Number(assessment.maxPoints) || breakdown.reduce((s, b) => s + b.max, 0) || 100;
        const clamped = Math.max(0, Math.min(maxPoints, totalScore));
        return {
          autoScore: clamped,
          finalScore: clamped,
          maxPoints,
          breakdown
        };
      }


      // ============================================================
      // PLAGIARISM & SIMILARITY DETECTION ENGINE
      // ============================================================
      const SUPA_KEY = 'gradeflow_supabase_config_v1';
      let supaClient = null;
      let supaStatus = { connected: false, url: '', lastSync: '' };

      function getSubmissionText(sub) {
        if (!sub) return '';
        if (sub.type === 'quiz') {
          return Object.values(sub.answers || {})
            .filter(v => typeof v === 'string' && v.trim().length > 0)
            .join(' ');
        }
        return String(sub.contentText || '');
      }

      function normalizeWords(text) {
        return String(text || '')
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, ' ')
          .split(/\s+/)
          .filter(Boolean);
      }

      function getNgrams(words, n) {
        const set = new Set();
        if (words.length < n) {
          if (words.length > 0) set.add(words.join(' '));
          return set;
        }
        for (let i = 0; i <= words.length - n; i++) {
          set.add(words.slice(i, i + n).join(' '));
        }
        return set;
      }

      function computeTextSimilarity(textA, textB) {
        const wA = normalizeWords(textA);
        const wB = normalizeWords(textB);
        if (wA.length < 5 || wB.length < 5) return { score: 0, phrases: [] };

        // 3-gram Jaccard similarity
        const gA3 = getNgrams(wA, 3);
        const gB3 = getNgrams(wB, 3);
        let inter3 = 0;
        const matchedPhrases = [];
        gA3.forEach(g => {
          if (gB3.has(g)) {
            inter3++;
            if (matchedPhrases.length < 6) matchedPhrases.push(g);
          }
        });
        const union3 = new Set([...gA3, ...gB3]).size || 1;
        const jaccard3 = inter3 / union3;

        // Cosine term-frequency similarity
        const freqA = {}, freqB = {};
        wA.forEach(w => { if (w.length > 2) freqA[w] = (freqA[w] || 0) + 1; });
        wB.forEach(w => { if (w.length > 2) freqB[w] = (freqB[w] || 0) + 1; });
        let dot = 0, magA = 0, magB = 0;
        const allKeys = new Set([...Object.keys(freqA), ...Object.keys(freqB)]);
        allKeys.forEach(k => {
          const a = freqA[k] || 0;
          const b = freqB[k] || 0;
          dot += a * b;
          magA += a * a;
          magB += b * b;
        });
        const cosine = (magA && magB) ? dot / (Math.sqrt(magA) * Math.sqrt(magB)) : 0;

        // Weighted blend emphasizing verbatim 3-gram overlap
        const score = Math.min(100, Math.round((jaccard3 * 0.65 + cosine * 0.35) * 100));
        return { score, phrases: matchedPhrases };
      }

      function analyzePlagiarism(sub) {
        const text = getSubmissionText(sub);
        if (normalizeWords(text).length < 6) {
          return { score: 0, originality: 100, level: 'low', label: 'Original', badgeCls: 'bg-emerald-50 text-emerald-700 border-emerald-200', matches: [] };
        }
        const matches = [];
        const asmt = state.assessments.find(a => a.id === sub.assessmentId);

        // Compare against other students' submissions on the same assessment
        state.submissions.forEach(other => {
          if (other.id === sub.id || other.assessmentId !== sub.assessmentId || other.studentName === sub.studentName) return;
          const otherText = getSubmissionText(other);
          const res = computeTextSimilarity(text, otherText);
          if (res.score >= 12) {
            matches.push({
              sourceType: 'peer',
              sourceLabel: `${other.studentName}'s submission`,
              similarity: res.score,
              phrases: res.phrases
            });
          }
        });

        // Compare against teacher reference / solution key text
        if (asmt) {
          let refText = asmt.referenceContent || '';
          if (asmt.type === 'quiz') {
            refText += ' ' + (asmt.questions || []).map(q => q.solution || '').join(' ');
          }
          const resRef = computeTextSimilarity(text, refText);
          if (resRef.score >= 25) {
            matches.push({
              sourceType: 'solution',
              sourceLabel: `Teacher reference / solution key`,
              similarity: resRef.score,
              phrases: resRef.phrases
            });
          }
        }

        matches.sort((a, b) => b.similarity - a.similarity);
        const topScore = matches.length ? matches[0].similarity : 0;
        const level = topScore >= 50 ? 'high' : topScore >= 20 ? 'moderate' : 'low';
        const meta = {
          high: { label: 'High Risk', badgeCls: 'bg-rose-50 text-rose-700 border-rose-200' },
          moderate: { label: 'Moderate', badgeCls: 'bg-amber-50 text-amber-700 border-amber-200' },
          low: { label: 'Original', badgeCls: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
        }[level];

        return {
          score: topScore,
          originality: Math.max(0, 100 - topScore),
          level,
          label: meta.label,
          badgeCls: meta.badgeCls,
          matches
        };
      }

      // ============================================================
      // SUPABASE DATABASE INTEGRATION
      // ============================================================
      const SUPABASE_SCHEMA_SQL = `-- Run this in your Supabase SQL Editor
create table if not exists public.assessments (
  id text primary key,
  type text not null,
  title text not null,
  course text not null,
  due_date text,
  max_points integer not null default 100,
  strictness text not null default 'balanced',
  description text default '',
  reference_file_name text default '',
  reference_content text default '',
  questions jsonb not null default '[]'::jsonb,
  criteria jsonb not null default '[]'::jsonb,
  created_at text
);

create table if not exists public.submissions (
  id text primary key,
  assessment_id text not null references public.assessments(id) on delete cascade,
  student_name text not null,
  submitted_at timestamptz not null default now(),
  type text not null,
  answers jsonb not null default '{}'::jsonb,
  content_text text default '',
  file_name text default '',
  file_size integer default 0,
  link_url text default '',
  auto_score integer not null default 0,
  final_score integer not null default 0,
  max_points integer not null default 100,
  status text not null default 'graded',
  teacher_note text default '',
  breakdown jsonb not null default '[]'::jsonb
);

alter table public.assessments enable row level security;
alter table public.submissions enable row level security;

-- Open demo policies (tighten with auth.uid() for production)
create policy "Allow all on assessments" on public.assessments for all using (true) with check (true);
create policy "Allow all on submissions" on public.submissions for all using (true) with check (true);

create table if not exists public.user_accounts (
  id text primary key,
  name text not null,
  email text unique not null,
  password text not null,
  role text,
  created_at timestamptz not null default now()
);

alter table public.user_accounts enable row level security;
create policy "Allow all on user_accounts" on public.user_accounts for all using (true) with check (true);`;

      const DEFAULT_SUPABASE_CONFIG = {
        url: 'https://xdckqzxjfaejxynooovc.supabase.co',
        anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhkY2txenhqZmFlanh5bm9vb3ZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5OTUzNjUsImV4cCI6MjExMzU3MTM2NX0.EPN0fvLwB5MZLEFAEReGXoUuj4Mlp0U9IX3YEdFwxNg'
      };

      function loadSupabaseConfig() {
        try {
          const raw = localStorage.getItem(SUPA_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.url && parsed.anonKey) return parsed;
          }
        } catch (e) {}
        return { ...DEFAULT_SUPABASE_CONFIG };
      }

      function saveSupabaseConfig(cfg) {
        try {
          localStorage.setItem(SUPA_KEY, JSON.stringify(cfg));
        } catch (e) {}
      }

      function mapAssessmentToRow(a) {
        return {
          id: a.id,
          type: a.type,
          title: a.title,
          course: a.course,
          due_date: a.dueDate || null,
          max_points: Number(a.maxPoints) || 100,
          strictness: a.strictness || 'balanced',
          description: a.description || '',
          reference_file_name: a.referenceFileName || '',
          reference_content: a.referenceContent || '',
          questions: a.questions || [],
          criteria: a.criteria || [],
          created_at: a.createdAt || new Date().toISOString().slice(0, 10)
        };
      }

      function mapRowToAssessment(r) {
        return {
          id: r.id,
          type: r.type,
          title: r.title,
          course: r.course,
          dueDate: r.due_date || '',
          maxPoints: Number(r.max_points) || 100,
          strictness: r.strictness || 'balanced',
          description: r.description || '',
          referenceFileName: r.reference_file_name || '',
          referenceContent: r.reference_content || '',
          questions: Array.isArray(r.questions) ? r.questions : [],
          criteria: Array.isArray(r.criteria) ? r.criteria : [],
          createdAt: r.created_at || ''
        };
      }

      function mapSubmissionToRow(sub) {
        return {
          id: sub.id,
          assessment_id: sub.assessmentId,
          student_name: sub.studentName,
          submitted_at: sub.submittedAt || new Date().toISOString(),
          type: sub.type,
          answers: sub.answers || {},
          content_text: sub.contentText || '',
          file_name: sub.fileName || '',
          file_size: Number(sub.fileSize) || 0,
          link_url: sub.linkUrl || '',
          auto_score: Number(sub.autoScore) || 0,
          final_score: Number(sub.finalScore) || 0,
          max_points: Number(sub.maxPoints) || 100,
          status: sub.status || 'graded',
          teacher_note: sub.teacherNote || '',
          breakdown: sub.breakdown || []
        };
      }

      function mapRowToSubmission(r) {
        return {
          id: r.id,
          assessmentId: r.assessment_id,
          studentName: r.student_name,
          submittedAt: r.submitted_at,
          type: r.type,
          answers: r.answers || {},
          contentText: r.content_text || '',
          fileName: r.file_name || '',
          fileSize: Number(r.file_size) || 0,
          linkUrl: r.link_url || '',
          autoScore: Number(r.auto_score) || 0,
          finalScore: Number(r.final_score) || 0,
          maxPoints: Number(r.max_points) || 100,
          status: r.status || 'graded',
          teacherNote: r.teacher_note || '',
          breakdown: Array.isArray(r.breakdown) ? r.breakdown : []
        };
      }

      async function syncAssessmentUpsert(asmt) {
        await ensureSupabaseConnected();
        if (!supaClient || !supaStatus.connected) return;
        try {
          const { error } = await supaClient.from('assessments').upsert(mapAssessmentToRow(asmt));
          if (error) throw error;
          supaStatus.lastSync = new Date().toLocaleTimeString();
        } catch (err) {
          showToast('Sync error. Please try again.', 'error');
        }
      }

      async function syncAssessmentDelete(id) {
        if (!supaClient || !supaStatus.connected) return;
        try {
          const { error } = await supaClient.from('assessments').delete().eq('id', id);
          if (error) throw error;
        } catch (err) {
          showToast('Could not delete record. Please try again.', 'error');
        }
      }

      async function syncSubmissionUpsert(sub) {
        await ensureSupabaseConnected();
        if (!supaClient || !supaStatus.connected) return;
        try {
          // Ensure parent assessment exists in Supabase first (prevents FK violation for demo quizzes)
          const parentAsmt = state.assessments.find(a => a.id === sub.assessmentId);
          if (parentAsmt) {
            const { error: aErr } = await supaClient.from('assessments').upsert(mapAssessmentToRow(parentAsmt));
            if (aErr) throw aErr;
          }
          const { error } = await supaClient.from('submissions').upsert(mapSubmissionToRow(sub));
          if (error) throw error;
          supaStatus.lastSync = new Date().toLocaleTimeString();
          showToast('Submission saved!');
        } catch (err) {
          showToast('Sync error. Please try again.', 'error');
        }
      }

      function mapAccountToRow(acc) {
        return {
          id: acc.id || ('acc-' + btoa(unescape(encodeURIComponent(acc.email.toLowerCase()))).replace(/[^a-zA-Z0-9]/g, '').slice(0, 16)),
          name: acc.name,
          email: acc.email.toLowerCase(),
          password: acc.password,
          role: acc.role || null,
          created_at: acc.createdAt ? (acc.createdAt.includes('T') ? acc.createdAt : acc.createdAt + 'T00:00:00Z') : new Date().toISOString()
        };
      }

      function mapRowToAccount(r) {
        return {
          id: r.id,
          name: r.name,
          email: (r.email || '').toLowerCase(),
          password: r.password || '',
          role: r.role || null,
          createdAt: r.created_at || ''
        };
      }

      async function ensureSupabaseConnected() {
        if (supaClient && supaStatus.connected) return true;
        const cfg = loadSupabaseConfig();
        return await connectSupabase(cfg.url, cfg.anonKey, true);
      }

      async function syncAccountUpsert(acc) {
        await ensureSupabaseConnected();
        if (!supaClient || !supaStatus.connected) return false;
        try {
          const { error } = await supaClient.from('user_accounts').upsert(mapAccountToRow(acc), { onConflict: 'email' });
          if (error) throw error;
          supaStatus.lastSync = new Date().toLocaleTimeString();
          return true;
        } catch (err) {
          showToast('Could not save account. Please try again.', 'error');
          return false;
        }
      }

      async function updateAccountRoleInSupabase(email, role) {
        if (!email) return;
        const idx = (state.accounts || []).findIndex(a => a.email.toLowerCase() === email.toLowerCase());
        if (idx !== -1) {
          state.accounts[idx].role = role;
          if (supaClient && supaStatus.connected) {
            await syncAccountUpsert(state.accounts[idx]);
          }
        }
      }

      async function pullFromSupabase() {
        if (!supaClient) return;
        const { data: aRows, error: aErr } = await supaClient.from('assessments').select('*').order('created_at', { ascending: false });
        if (aErr) throw aErr;
        const { data: sRows, error: sErr } = await supaClient.from('submissions').select('*').order('submitted_at', { ascending: false });
        if (sErr) throw sErr;

        if (aRows && aRows.length > 0) {
          state.assessments = aRows.map(mapRowToAssessment);
        }
        if (sRows && sRows.length > 0) {
          state.submissions = sRows.map(mapRowToSubmission);
          const names = new Set(state.students);
          state.submissions.forEach(sub => names.add(sub.studentName));
          state.students = [...names];
        }
        try {
          const { data: uRows, error: uErr } = await supaClient.from('user_accounts').select('*').order('created_at', { ascending: false });
          if (!uErr && Array.isArray(uRows) && uRows.length > 0) {
            const byEmail = new Map();
            (state.accounts || []).forEach(a => byEmail.set(a.email.toLowerCase(), a));
            uRows.map(mapRowToAccount).forEach(a => byEmail.set(a.email.toLowerCase(), a));
            state.accounts = [...byEmail.values()];
          }
        } catch (e) { /* user_accounts table may not exist yet */ }
        supaStatus.lastSync = new Date().toLocaleTimeString();
        saveState();
        renderAll();
      }

      async function pushAllToSupabase() {
        if (!supaClient) return;
        if (state.assessments.length) {
          const { error: aErr } = await supaClient.from('assessments').upsert(state.assessments.map(mapAssessmentToRow));
          if (aErr) throw aErr;
        }
        if (state.submissions.length) {
          const { error: sErr } = await supaClient.from('submissions').upsert(state.submissions.map(mapSubmissionToRow));
          if (sErr) throw sErr;
        }
        if (Array.isArray(state.accounts) && state.accounts.length) {
          const { error: uErr } = await supaClient.from('user_accounts').upsert(state.accounts.map(mapAccountToRow), { onConflict: 'email' });
          if (uErr) throw uErr;
        }
        supaStatus.lastSync = new Date().toLocaleTimeString();
      }

      async function connectSupabase(url, anonKey, silent = false) {
        if (!window.supabase || !window.supabase.createClient) {
          if (!silent) showToast('Supabase SDK not loaded yet.', 'error');
          return false;
        }
        const cleanUrl = String(url || '').trim().replace(/\/$/, '');
        const cleanKey = String(anonKey || '').trim();
        if (!cleanUrl || !cleanKey) {
          if (!silent) showToast('Enter both Supabase Project URL and Anon Key.', 'error');
          return false;
        }
        try {
          const client = window.supabase.createClient(cleanUrl, cleanKey);
          const { error } = await client.from('assessments').select('id').limit(1);
          if (error) throw error;
          supaClient = client;
          supaStatus = { connected: true, url: cleanUrl, lastSync: new Date().toLocaleTimeString() };
          saveSupabaseConfig({ url: cleanUrl, anonKey: cleanKey });
          await pullFromSupabase();
          if (!silent) showToast('Connected to Supabase database!');
          renderHeader();
          return true;
        } catch (err) {
          supaClient = null;
          supaStatus = { connected: false, url: cleanUrl, lastSync: '' };
          if (!silent) showToast('Connection error: ' + (err.message || 'Check URL, key, and SQL tables.'), 'error');
          renderHeader();
          return false;
        }
      }

      function openSupabaseModal() {
        const cfg = loadSupabaseConfig();
        const body = `
          <div class="space-y-4">
            <div class="p-3.5 rounded-xl border ${supaStatus.connected ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900'} flex items-center justify-between gap-3">
              <div class="text-xs sm:text-sm font-semibold flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full ${supaStatus.connected ? 'bg-emerald-500' : 'bg-amber-500'}"></span>
                <span>${supaStatus.connected ? `Connected to Supabase (synced ${supaStatus.lastSync})` : 'Not connected — using local browser storage'}</span>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-white/80 border border-emerald-200 text-[11px] font-semibold text-emerald-800">Always Connected</span>
            </div>

            <div class="grid grid-cols-1 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Supabase Project URL</label>
                <input id="supaUrlInp" type="url" value="${escapeHtml(cfg.url)}" placeholder="https://xyzcompany.supabase.co"
                  class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Supabase Anon (Public) Key</label>
                <input id="supaKeyInp" type="password" value="${escapeHtml(cfg.anonKey)}" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                  class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
            </div>

            <div class="flex flex-wrap gap-2">
              <button type="button" id="supaConnectBtn" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold transition">
                <i data-lucide="plug" class="w-4 h-4"></i> Connect &amp; Sync
              </button>
              <button type="button" id="supaPushBtn" class="${supaStatus.connected ? '' : 'opacity-50 pointer-events-none'} inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition">
                <i data-lucide="upload-cloud" class="w-4 h-4"></i> Push Demo Data
              </button>
              <button type="button" id="supaPullBtn" class="${supaStatus.connected ? '' : 'opacity-50 pointer-events-none'} inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition">
                <i data-lucide="refresh-cw" class="w-4 h-4"></i> Pull Latest
              </button>
            </div>

            <div class="pt-2 border-t border-slate-100 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Required SQL Schema</span>
                <button type="button" id="copySqlBtn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700">
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i> Copy SQL
                </button>
              </div>
              <pre class="bg-slate-900 text-slate-100 p-3.5 rounded-xl text-[11px] leading-relaxed overflow-x-auto max-h-52">${escapeHtml(SUPABASE_SCHEMA_SQL)}</pre>
            </div>
          </div>
        `;
        openModal('Supabase Database Connection', body);

        document.getElementById('supaConnectBtn').addEventListener('click', async () => {
          const ok = await connectSupabase(document.getElementById('supaUrlInp').value, document.getElementById('supaKeyInp').value);
          if (ok) openSupabaseModal();
        });

        document.getElementById('supaPushBtn').addEventListener('click', async () => {
          try {
            await pushAllToSupabase();
            showToast('Local assessments & submissions pushed to Supabase!');
            openSupabaseModal();
          } catch (e) {
            showToast('Push failed: ' + (e.message || e), 'error');
          }
        });
        document.getElementById('supaPullBtn').addEventListener('click', async () => {
          try {
            await pullFromSupabase();
            showToast('Pulled latest records from Supabase.');
            openSupabaseModal();
          } catch (e) {
            showToast('Pull failed: ' + (e.message || e), 'error');
          }
        });
        document.getElementById('copySqlBtn').addEventListener('click', () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL).then(() => showToast('SQL schema copied!')).catch(() => fallbackCopy(SUPABASE_SCHEMA_SQL));
          } else {
            fallbackCopy(SUPABASE_SCHEMA_SQL);
          }
        });
      }

      function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('SQL schema copied!'); } catch (e) { showToast('Copy failed — select SQL manually.', 'error'); }
        ta.remove();
      }

      function openIdentityModal() {
        const t = state.activeTeacher || { name: 'Prof. Nadia Kamran', email: 'nadia.kamran@gradeflow.edu' };
        const body = `
          <div class="space-y-4">
            <p class="text-sm text-slate-600">Switch between Teacher and Student accounts so it's always clear who is uploading assessments versus submitting work.</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="p-4 rounded-2xl border-2 ${state.role === 'teacher' ? 'border-brand-600 bg-brand-50/60' : 'border-slate-200 bg-white'} space-y-3">
                <div class="flex items-center gap-2 font-bold text-brand-800 text-sm">
                  <i data-lucide="presentation" class="w-4 h-4"></i> Teacher Account
                </div>
                <input id="idTeacherName" type="text" value="${escapeHtml(t.name)}" placeholder="Teacher name"
                  class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm" />
                <input id="idTeacherEmail" type="email" value="${escapeHtml(t.email)}" placeholder="Email"
                  class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs" />
                <button type="button" id="useTeacherBtn" class="w-full py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition">
                  Continue as Teacher
                </button>
              </div>
              <div class="p-4 rounded-2xl border-2 ${state.role === 'student' ? 'border-emerald-600 bg-emerald-50/60' : 'border-slate-200 bg-white'} space-y-3">
                <div class="flex items-center gap-2 font-bold text-emerald-800 text-sm">
                  <i data-lucide="user-check" class="w-4 h-4"></i> Student Account
                </div>
                <select id="idStudentSel" class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium">
                  ${state.students.map(n => `<option value="${escapeHtml(n)}" ${n === state.activeStudent ? 'selected' : ''}>${escapeHtml(n)}</option>`).join('')}
                </select>
                <input id="idNewStudent" type="text" placeholder="Or enter a new student name..."
                  class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs" />
                <button type="button" id="useStudentBtn" class="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition">
                  Continue as Student
                </button>
              </div>
            </div>
          </div>
        `;
        openModal('Switch Account & Role', body, '', 'max-w-2xl');
        document.getElementById('useTeacherBtn').addEventListener('click', () => {
          state.activeTeacher = {
            name: document.getElementById('idTeacherName').value.trim() || 'Teacher',
            email: document.getElementById('idTeacherEmail').value.trim() || ''
          };
          state.role = 'teacher';
          saveState();
          closeModal();
          renderAll();
          showToast(`Signed in as Teacher: ${state.activeTeacher.name}`);
        });
        document.getElementById('useStudentBtn').addEventListener('click', () => {
          const custom = document.getElementById('idNewStudent').value.trim();
          const chosen = custom || document.getElementById('idStudentSel').value;
          if (custom && !state.students.includes(custom)) state.students.push(custom);
          state.activeStudent = chosen;
          state.role = 'student';
          saveState();
          closeModal();
          renderAll();
          showToast(`Signed in as Student: ${chosen}`);
        });
      }

      // ============================================================
      // RENDERING: HEADER & SUB-NAV
      // ============================================================
      function renderHeader() {
        const tBtn = document.getElementById('roleTeacherBtn');
        const sBtn = document.getElementById('roleStudentBtn');

        const strip = document.getElementById('roleColorStrip');
        const iconBox = document.getElementById('brandIconBox');
        const subTitle = document.getElementById('brandRoleSubtitle');
        const idBtn = document.getElementById('identityBtn');
        const supaDot = document.getElementById('supabaseDot');
        const supaLabel = document.getElementById('supabaseBtnLabel');
        const footerDb = document.getElementById('footerDbStatus');

        if (supaDot) supaDot.className = 'w-2 h-2 rounded-full ' + (supaStatus.connected ? 'bg-emerald-500' : 'bg-amber-400');
        if (supaLabel) supaLabel.textContent = supaStatus.connected ? 'Supabase Live' : 'Supabase';
        if (footerDb) footerDb.textContent = 'All changes are synced automatically.';

        const teacherName = (state.activeTeacher && state.activeTeacher.name) ? state.activeTeacher.name : 'Prof. Nadia Kamran';

        if (state.role === 'teacher') {
          tBtn.className = 'flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-brand-600 text-white shadow-xs';
          sBtn.className = 'flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all text-slate-600 hover:text-slate-900';
          if (strip) strip.className = 'h-1 w-full bg-brand-600 transition-colors';
          if (iconBox) iconBox.className = 'w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-sm shrink-0 transition-colors';
          if (subTitle) { subTitle.textContent = 'TEACHER MODE · ' + teacherName; subTitle.className = 'hidden sm:block text-[11px] font-bold text-brand-600 leading-none truncate max-w-[200px]'; }
          if (idBtn) {
            idBtn.className = 'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-brand-200 bg-brand-50 text-brand-800 hover:bg-brand-100 text-xs font-semibold transition';
            idBtn.innerHTML = `<span class="w-2 h-2 rounded-full bg-brand-600"></span><span>Teacher: ${escapeHtml(teacherName)}</span>`;
          }
        } else {
          sBtn.className = 'flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-emerald-600 text-white shadow-xs';
          tBtn.className = 'flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all text-slate-600 hover:text-slate-900';
          if (strip) strip.className = 'h-1 w-full bg-emerald-600 transition-colors';
          if (iconBox) iconBox.className = 'w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shrink-0 transition-colors';
          if (subTitle) { subTitle.textContent = 'STUDENT MODE · ' + state.activeStudent; subTitle.className = 'hidden sm:block text-[11px] font-bold text-emerald-600 leading-none truncate max-w-[200px]'; }
          if (idBtn) {
            idBtn.className = 'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-semibold transition';
            idBtn.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-600"></span><span>Student: ${escapeHtml(state.activeStudent)}</span>`;
          }
        }

        const nav = document.getElementById('subNavLinks');
        const pickerWrap = document.getElementById('studentPickerWrap');

        if (state.role === 'teacher') {
          pickerWrap.classList.add('hidden');
          const tabs = [
            { id: 'dashboard', label: 'Overview', icon: 'layout-dashboard' },
            { id: 'create', label: 'Upload Assessment', icon: 'plus-circle' },
            { id: 'assessments', label: `Assessments (${state.assessments.length})`, icon: 'layers' },
            { id: 'submissions', label: `Gradebook (${state.submissions.length})`, icon: 'clipboard-check' }
          ];
          nav.innerHTML = tabs.map(t => {
            const active = state.teacherTab === t.id;
            return `<button type="button" data-teacher-tab="${t.id}"
              class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition ${active ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}">
              <i data-lucide="${t.icon}" class="w-4 h-4"></i>${t.label}
            </button>`;
          }).join('');
          nav.querySelectorAll('[data-teacher-tab]').forEach(btn => {
            btn.addEventListener('click', () => {
              state.teacherTab = btn.getAttribute('data-teacher-tab');
              saveState();
              renderAll();
            });
          });
        } else {
          pickerWrap.classList.remove('hidden');
          const sel = document.getElementById('activeStudentSelect');
          sel.innerHTML = state.students.map(name => `<option value="${escapeHtml(name)}" ${name === state.activeStudent ? 'selected' : ''}>${escapeHtml(name)}</option>`).join('');
          const myCount = state.submissions.filter(s => s.studentName === state.activeStudent).length;
          const tabs = [
            { id: 'portal', label: 'Assessments & Submit', icon: 'book-open' },
            { id: 'my_submissions', label: `My Grades (${myCount})`, icon: 'award' }
          ];
          nav.innerHTML = tabs.map(t => {
            const active = state.studentTab === t.id;
            return `<button type="button" data-student-tab="${t.id}"
              class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition ${active ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}">
              <i data-lucide="${t.icon}" class="w-4 h-4"></i>${t.label}
            </button>`;
          }).join('');
          nav.querySelectorAll('[data-student-tab]').forEach(btn => {
            btn.addEventListener('click', () => {
              state.studentTab = btn.getAttribute('data-student-tab');
              saveState();
              renderAll();
            });
          });
        }
      }

      // ============================================================
      // TEACHER: OVERVIEW DASHBOARD
      // ============================================================
      function renderTeacherDashboard(root) {
        const totalAsmts = state.assessments.length;
        const totalSubs = state.submissions.length;
        const avgPct = totalSubs
          ? Math.round(state.submissions.reduce((sum, s) => sum + ((s.finalScore / (s.maxPoints || 1)) * 100), 0) / totalSubs)
          : 0;
        const quizzes = state.assessments.filter(a => a.type === 'quiz').length;
        const assigns = state.assessments.filter(a => a.type === 'assignment').length;
        const projects = state.assessments.filter(a => a.type === 'project').length;
        const recentSubs = [...state.submissions].sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)).slice(0, 5);
        const flaggedCount = state.submissions.filter(sub => analyzePlagiarism(sub).level !== "low").length;

        root.innerHTML = `
          <div class="space-y-6">
            <!-- Hero Banner -->
            <div class="bg-gradient-to-br from-brand-700 via-brand-600 to-indigo-500 rounded-2xl p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 class="text-xl sm:text-2xl font-bold tracking-tight">Teacher Studio</h1>
                <p class="text-brand-100 text-sm mt-1 max-w-2xl">Upload quizzes with solutions, assignments, and projects with custom grading rubrics. Student work is graded automatically against your criteria.</p>
              </div>
              <div class="flex flex-wrap gap-2 shrink-0">
                <button type="button" id="dashCreateBtn" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-brand-700 font-semibold text-sm hover:bg-brand-50 transition shadow-sm">
                  <i data-lucide="plus" class="w-4 h-4"></i> Upload Assessment
                </button>
                <button type="button" id="dashGradebookBtn" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/20 transition">
                  <i data-lucide="clipboard-check" class="w-4 h-4"></i> View Gradebook
                </button>
              </div>
            </div>

            <!-- KPIs -->
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
                <div class="flex items-center justify-between text-slate-500 text-xs font-medium">
                  <span>Active Assessments</span>
                  <span class="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center"><i data-lucide="layers" class="w-4 h-4"></i></span>
                </div>
                <div class="text-2xl font-bold text-slate-900 mt-2">${totalAsmts}</div>
                <div class="text-xs text-slate-500 mt-1">${quizzes} quiz · ${assigns} assign · ${projects} project</div>
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
                <div class="flex items-center justify-between text-slate-500 text-xs font-medium">
                  <span>Total Submissions</span>
                  <span class="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center"><i data-lucide="inbox" class="w-4 h-4"></i></span>
                </div>
                <div class="text-2xl font-bold text-slate-900 mt-2">${totalSubs}</div>
                <div class="text-xs text-slate-500 mt-1">Across ${state.students.length} enrolled students</div>
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
                <div class="flex items-center justify-between text-slate-500 text-xs font-medium">
                  <span>Class Average</span>
                  <span class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"><i data-lucide="trending-up" class="w-4 h-4"></i></span>
                </div>
                <div class="text-2xl font-bold text-slate-900 mt-2">${avgPct}%</div>
                <div class="text-xs text-slate-500 mt-1">Auto-graded + teacher reviewed</div>
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs">
                <div class="flex items-center justify-between text-slate-500 text-xs font-medium">
                  <span>Plagiarism Flags</span>
                  <span class="w-8 h-8 rounded-lg ${flaggedCount > 0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'} flex items-center justify-center"><i data-lucide="shield-alert" class="w-4 h-4"></i></span>
                </div>
                <div class="text-2xl font-bold ${flaggedCount > 0 ? 'text-rose-600' : 'text-slate-900'} mt-2">${flaggedCount}</div>
                <div class="text-xs text-slate-500 mt-1">${flaggedCount > 0 ? 'Submissions ≥ 20% similarity' : 'All work looks original'}</div>
              </div>
            </div>

            <!-- Chart + Recent Submissions -->
            <div class="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div class="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <h2 class="font-bold text-slate-900 text-base">Average Score by Assessment</h2>
                    <p class="text-xs text-slate-500">Live percentage across all graded student submissions</p>
                  </div>
                </div>
                <div class="relative h-64">
                  <canvas id="scoreChart"></canvas>
                </div>
              </div>

              <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col">
                <div class="flex items-center justify-between mb-3">
                  <h2 class="font-bold text-slate-900 text-base">Recent Submissions</h2>
                  <button type="button" id="viewAllSubsLink" class="text-xs font-semibold text-brand-600 hover:text-brand-800">View all</button>
                </div>
                ${recentSubs.length === 0 ? `
                  <div class="flex-1 flex flex-col items-center justify-center text-center py-8 text-slate-400">
                    <i data-lucide="inbox" class="w-8 h-8 mb-2"></i>
                    <p class="text-sm">No submissions yet.</p>
                  </div>
                ` : `
                  <div class="divide-y divide-slate-100">
                    ${recentSubs.map(sub => {
                      const asmt = state.assessments.find(a => a.id === sub.assessmentId);
                      const pct = Math.round((sub.finalScore / (sub.maxPoints || 1)) * 100);
                      const g = getLetterGrade(pct);
                      const plag = analyzePlagiarism(sub);
                      return `
                        <div class="py-3 flex items-center justify-between gap-3">
                          <div class="min-w-0">
                            <div class="font-semibold text-sm text-slate-900 truncate">${escapeHtml(sub.studentName)}</div>
                            <div class="text-xs text-slate-500 truncate">${escapeHtml(asmt ? asmt.title : 'Deleted assessment')}</div>
                          </div>
                          <div class="flex items-center gap-2 shrink-0">
                            <span class="px-2 py-0.5 rounded-full text-xs font-bold ${g.cls}">${pct}% (${g.letter})</span>
                            <button type="button" data-open-sub="${sub.id}" class="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition" title="Inspect grade">
                              <i data-lucide="eye" class="w-4 h-4"></i>
                            </button>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                `}
              </div>
            </div>
          </div>
        `;

        document.getElementById('dashCreateBtn').addEventListener('click', () => {
          state.teacherTab = 'create';
          saveState();
          renderAll();
        });
        document.getElementById('dashGradebookBtn').addEventListener('click', () => {
          state.teacherTab = 'submissions';
          saveState();
          renderAll();
        });
        document.getElementById('viewAllSubsLink').addEventListener('click', () => {
          state.teacherTab = 'submissions';
          saveState();
          renderAll();
        });
        root.querySelectorAll('[data-open-sub]').forEach(btn => {
          btn.addEventListener('click', () => openSubmissionDetailModal(btn.getAttribute('data-open-sub'), true));
        });

        // Build Chart.js bar chart
        const canvas = document.getElementById('scoreChart');
        if (canvas && window.Chart) {
          if (dashboardChart) dashboardChart.destroy();
          const labels = state.assessments.map(a => a.title.length > 22 ? a.title.slice(0, 22) + '…' : a.title);
          const avgs = state.assessments.map(a => {
            const subs = state.submissions.filter(s => s.assessmentId === a.id);
            if (!subs.length) return 0;
            return Math.round(subs.reduce((acc, s) => acc + ((s.finalScore / (s.maxPoints || 1)) * 100), 0) / subs.length);
          });
          dashboardChart = new Chart(canvas, {
            type: 'bar',
            data: {
              labels,
              datasets: [{
                label: 'Average Score (%)',
                data: avgs,
                backgroundColor: state.assessments.map(a => a.type === 'quiz' ? '#7c3aed' : a.type === 'project' ? '#10b981' : '#4f46e5'),
                borderRadius: 8,
                maxBarThickness: 56
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: ctx => `Average: ${ctx.parsed.y}%` } }
              },
              scales: {
                y: { beginAtZero: true, max: 100, ticks: { callback: v => v + '%' }, grid: { color: '#f1f5f9' } },
                x: { grid: { display: false } }
              }
            }
          });
        }
      }

      // ============================================================
      // TEACHER: UPLOAD / CREATE ASSESSMENT
      // ============================================================
      function renderTeacherCreate(root) {
        const isQuiz = createDraft.type === 'quiz';
        const totalPoints = isQuiz
          ? createDraft.questions.reduce((s, q) => s + (Number(q.points) || 0), 0)
          : createDraft.criteria.reduce((s, c) => s + (Number(c.maxPoints) || 0), 0);

        root.innerHTML = `
          <div class="max-w-4xl mx-auto space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h1 class="text-xl sm:text-2xl font-bold text-slate-900">Upload New Assessment</h1>
                <p class="text-sm text-slate-500 mt-0.5">Define your quiz solution key or rubric grading criteria so the platform grades submissions accurately.</p>
              </div>
              <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-50 text-brand-700 text-xs font-bold border border-brand-200 self-start sm:self-auto">
                <i data-lucide="calculator" class="w-4 h-4"></i> Total Points: <span id="draftTotalPts">${totalPoints}</span>
              </div>
            </div>

            <form id="createAssessmentForm" class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <!-- Assessment Type -->
              <div class="p-5 sm:p-6 border-b border-slate-100">
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">1. Assessment Type</label>
                <div class="grid grid-cols-3 gap-3">
                  ${[
                    { id: 'quiz', label: 'Quiz', desc: 'MCQs & short answer key', icon: 'list-checks' },
                    { id: 'assignment', label: 'Assignment', desc: 'Rubric & keyword grading', icon: 'file-text' },
                    { id: 'project', label: 'Project', desc: 'Multi-criteria rubric', icon: 'folder-kanban' }
                  ].map(t => {
                    const active = createDraft.type === t.id;
                    return `<button type="button" data-draft-type="${t.id}"
                      class="text-left p-3 sm:p-4 rounded-xl border-2 transition ${active ? 'border-brand-600 bg-brand-50/70' : 'border-slate-200 hover:border-slate-300 bg-white'}">
                      <div class="flex items-center gap-2 font-semibold text-sm ${active ? 'text-brand-800' : 'text-slate-900'}">
                        <i data-lucide="${t.icon}" class="w-4 h-4 ${active ? 'text-brand-600' : 'text-slate-500'}"></i>${t.label}
                      </div>
                      <div class="text-xs text-slate-500 mt-1 hidden sm:block">${t.desc}</div>
                    </button>`;
                  }).join('')}
                </div>
              </div>

              <!-- Basic Info -->
              <div class="p-5 sm:p-6 border-b border-slate-100 space-y-4">
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">2. Assessment Details</label>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="sm:col-span-2">
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Title *</label>
                    <input id="dTitle" type="text" required value="${escapeHtml(createDraft.title)}"
                      placeholder="${isQuiz ? 'e.g., Operating Systems — Quiz 2' : 'e.g., Database Normalization Assignment'}"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Course / Subject *</label>
                    <input id="dCourse" type="text" required value="${escapeHtml(createDraft.course)}"
                      placeholder="e.g., CS-301 Databases"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <div>
                      <label class="block text-xs font-semibold text-slate-700 mb-1">Due Date</label>
                      <input id="dDueDate" type="date" value="${escapeHtml(createDraft.dueDate)}"
                        class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-700 mb-1">Grading Mode</label>
                      <select id="dStrictness" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                        <option value="lenient" ${createDraft.strictness === 'lenient' ? 'selected' : ''}>Lenient</option>
                        <option value="balanced" ${createDraft.strictness === 'balanced' ? 'selected' : ''}>Balanced</option>
                        <option value="strict" ${createDraft.strictness === 'strict' ? 'selected' : ''}>Strict</option>
                      </select>
                    </div>
                  </div>
                  <div class="sm:col-span-2">
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Instructions for Students</label>
                    <textarea id="dDesc" rows="2" placeholder="Describe what students should submit and any formatting requirements..."
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500">${escapeHtml(createDraft.description)}</textarea>
                  </div>
                </div>
              </div>

              <!-- Upload Reference / Solution File -->
              <div class="p-5 sm:p-6 border-b border-slate-100 space-y-3 bg-slate-50/50">
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">3. Upload Reference File / Solution Sheet (Optional)</label>
                <div class="flex flex-col sm:flex-row sm:items-center gap-3">
                  <label class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer transition shrink-0">
                    <i data-lucide="upload" class="w-4 h-4 text-brand-600"></i>
                    <span>Choose Solution / Rubric File</span>
                    <input id="dFileInput" type="file" accept=".txt,.md,.csv,.json,.pdf,.doc,.docx" class="hidden" />
                  </label>
                  <span id="dFileName" class="text-xs text-slate-600 truncate">
                    ${createDraft.referenceFileName ? `Attached: <strong>${escapeHtml(createDraft.referenceFileName)}</strong>` : 'Supports .txt, .md, .csv, .json (auto-read), or .pdf/.docx metadata'}
                  </span>
                </div>
                <textarea id="dRefContent" rows="2" placeholder="Or paste your solution notes / reference grading guidelines here..."
                  class="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500">${escapeHtml(createDraft.referenceContent)}</textarea>
              </div>

              <!-- Dynamic Quiz Builder OR Rubric Builder -->
              <div class="p-5 sm:p-6 space-y-4">
                ${isQuiz ? `
                  <div class="flex items-center justify-between">
                    <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">4. Quiz Questions &amp; Solution Key</label>
                    <div class="flex gap-2">
                      <button type="button" id="addMcqBtn" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-50 text-brand-700 hover:bg-brand-100 text-xs font-semibold transition">
                        <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add MCQ
                      </button>
                      <button type="button" id="addShortBtn" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-violet-50 text-violet-700 hover:bg-violet-100 text-xs font-semibold transition">
                        <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add Short Answer
                      </button>
                    </div>
                  </div>
                  <div id="questionsContainer" class="space-y-4">
                    ${createDraft.questions.map((q, idx) => `
                      <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3" data-q-idx="${idx}">
                        <div class="flex items-center justify-between gap-2">
                          <span class="text-xs font-bold text-slate-700 uppercase tracking-wide">Question ${idx + 1} · ${q.kind === 'mcq' ? 'Multiple Choice' : 'Short Answer'}</span>
                          <div class="flex items-center gap-2">
                            <label class="text-xs text-slate-500 flex items-center gap-1">Pts:
                              <input type="number" min="1" max="100" value="${q.points}" data-q-field="points" data-q-idx="${idx}"
                                class="w-16 px-2 py-1 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-right" />
                            </label>
                            ${createDraft.questions.length > 1 ? `
                              <button type="button" data-remove-q="${idx}" class="p-1 text-slate-400 hover:text-rose-600 transition" title="Remove question">
                                <i data-lucide="trash-2" class="w-4 h-4"></i>
                              </button>` : ''}
                          </div>
                        </div>
                        <input type="text" required placeholder="Enter question prompt..." value="${escapeHtml(q.prompt)}" data-q-field="prompt" data-q-idx="${idx}"
                          class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                        ${q.kind === 'mcq' ? `
                          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            ${q.options.map((opt, oi) => `
                              <div class="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                                <input type="radio" name="correct-${idx}" value="${oi}" ${Number(q.correctIndex) === oi ? 'checked' : ''} data-q-correct="${idx}" class="accent-brand-600" />
                                <input type="text" required placeholder="Option ${oi + 1}" value="${escapeHtml(opt)}" data-q-opt="${oi}" data-q-idx="${idx}"
                                  class="flex-1 text-xs sm:text-sm focus:outline-none" />
                              </div>
                            `).join('')}
                          </div>
                          <div class="text-[11px] text-slate-500">Select the radio button next to the correct solution.</div>
                        ` : `
                          <div>
                            <label class="block text-[11px] font-semibold text-slate-600 mb-1">Key Solution Concepts (comma-separated, used for auto-grading)</label>
                            <input type="text" placeholder="e.g., encapsulation, inheritance, polymorphism" value="${escapeHtml(q.keywordsText || '')}" data-q-field="keywordsText" data-q-idx="${idx}"
                              class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                          </div>
                        `}
                        <div>
                          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Model Solution / Explanation (shown to student after grading)</label>
                          <input type="text" placeholder="Explain the expected answer..." value="${escapeHtml(q.solution || '')}" data-q-field="solution" data-q-idx="${idx}"
                            class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                        </div>
                      </div>
                    `).join('')}
                  </div>
                ` : `
                  <div class="flex items-center justify-between">
                    <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">4. Grading Rubric Criteria</label>
                    <button type="button" id="addCritBtn" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-50 text-brand-700 hover:bg-brand-100 text-xs font-semibold transition">
                      <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add Criterion
                    </button>
                  </div>
                  <div id="criteriaContainer" class="space-y-3">
                    ${createDraft.criteria.map((c, idx) => `
                      <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2.5" data-c-idx="${idx}">
                        <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                          <input type="text" required placeholder="Criterion Name (e.g., Code Quality)" value="${escapeHtml(c.name)}" data-c-field="name" data-c-idx="${idx}"
                            class="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500" />
                          <div class="flex items-center gap-2 shrink-0">
                            <label class="text-xs text-slate-500 flex items-center gap-1">Max Pts:
                              <input type="number" min="1" max="500" value="${c.maxPoints}" data-c-field="maxPoints" data-c-idx="${idx}"
                                class="w-16 px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-right" />
                            </label>
                            ${createDraft.criteria.length > 1 ? `
                              <button type="button" data-remove-c="${idx}" class="p-1.5 text-slate-400 hover:text-rose-600 transition" title="Remove criterion">
                                <i data-lucide="trash-2" class="w-4 h-4"></i>
                              </button>` : ''}
                          </div>
                        </div>
                        <input type="text" placeholder="What earns full credit for this criterion?" value="${escapeHtml(c.description)}" data-c-field="description" data-c-idx="${idx}"
                          class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                        <div>
                          <label class="block text-[11px] font-semibold text-slate-600 mb-1">Grading Keywords / Concepts (comma-separated)</label>
                          <input type="text" placeholder="e.g., modular, api, testing, validation" value="${escapeHtml(c.keywordsText || '')}" data-c-field="keywordsText" data-c-idx="${idx}"
                            class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                        </div>
                      </div>
                    `).join('')}
                  </div>
                `}
              </div>

              <!-- Submit Footer -->
              <div class="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
                <button type="button" id="cancelCreateBtn" class="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-200 transition">Cancel</button>
                <button type="submit" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition">
                  <i data-lucide="check" class="w-4 h-4"></i> Publish Assessment
                </button>
              </div>
            </form>
          </div>
        `;

        // Sync basic fields on input
        const syncBasic = () => {
          createDraft.title = document.getElementById('dTitle').value;
          createDraft.course = document.getElementById('dCourse').value;
          createDraft.dueDate = document.getElementById('dDueDate').value;
          createDraft.strictness = document.getElementById('dStrictness').value;
          createDraft.description = document.getElementById('dDesc').value;
          createDraft.referenceContent = document.getElementById('dRefContent').value;
        };

        ['dTitle', 'dCourse', 'dDueDate', 'dStrictness', 'dDesc', 'dRefContent'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.addEventListener('input', syncBasic);
        });

        // Switch draft type
        root.querySelectorAll('[data-draft-type]').forEach(btn => {
          btn.addEventListener('click', () => {
            syncBasic();
            createDraft.type = btn.getAttribute('data-draft-type');
            renderAll();
          });
        });

        // File upload handler
        document.getElementById('dFileInput').addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          createDraft.referenceFileName = file.name;
          document.getElementById('dFileName').innerHTML = `Attached: <strong>${escapeHtml(file.name)}</strong> (${formatBytes(file.size)})`;
          if (/\.(txt|md|csv|json)$/i.test(file.name)) {
            const reader = new FileReader();
            reader.onload = () => {
              const text = String(reader.result || '').slice(0, 4000);
              createDraft.referenceContent = text;
              document.getElementById('dRefContent').value = text;
              showToast('Reference file content loaded!');
            };
            reader.readAsText(file);
          } else {
            showToast(`Attached ${file.name} metadata.`);
          }
        });

        // Dynamic quiz / rubric handlers
        if (isQuiz) {
          document.getElementById('addMcqBtn').addEventListener('click', () => {
            syncBasic();
            createDraft.questions.push({ id: 'dq-' + Date.now(), kind: 'mcq', prompt: '', options: ['', '', '', ''], correctIndex: 0, points: 10, solution: '', keywordsText: '' });
            renderAll();
          });
          document.getElementById('addShortBtn').addEventListener('click', () => {
            syncBasic();
            createDraft.questions.push({ id: 'dq-' + Date.now(), kind: 'short', prompt: '', options: [], correctIndex: 0, points: 10, solution: '', keywordsText: '' });
            renderAll();
          });
          root.querySelectorAll('[data-q-field]').forEach(el => {
            el.addEventListener('input', () => {
              const i = Number(el.getAttribute('data-q-idx'));
              const field = el.getAttribute('data-q-field');
              createDraft.questions[i][field] = field === 'points' ? (Number(el.value) || 0) : el.value;
              const sum = createDraft.questions.reduce((s, q) => s + (Number(q.points) || 0), 0);
              document.getElementById('draftTotalPts').textContent = sum;
            });
          });
          root.querySelectorAll('[data-q-opt]').forEach(el => {
            el.addEventListener('input', () => {
              const i = Number(el.getAttribute('data-q-idx'));
              const oi = Number(el.getAttribute('data-q-opt'));
              createDraft.questions[i].options[oi] = el.value;
            });
          });
          root.querySelectorAll('[data-q-correct]').forEach(el => {
            el.addEventListener('change', () => {
              const i = Number(el.getAttribute('data-q-correct'));
              createDraft.questions[i].correctIndex = Number(el.value);
            });
          });
          root.querySelectorAll('[data-remove-q]').forEach(btn => {
            btn.addEventListener('click', () => {
              syncBasic();
              createDraft.questions.splice(Number(btn.getAttribute('data-remove-q')), 1);
              renderAll();
            });
          });
        } else {
          document.getElementById('addCritBtn').addEventListener('click', () => {
            syncBasic();
            createDraft.criteria.push({ id: 'dc-' + Date.now(), name: '', description: '', maxPoints: 20, keywordsText: '' });
            renderAll();
          });
          root.querySelectorAll('[data-c-field]').forEach(el => {
            el.addEventListener('input', () => {
              const i = Number(el.getAttribute('data-c-idx'));
              const field = el.getAttribute('data-c-field');
              createDraft.criteria[i][field] = field === 'maxPoints' ? (Number(el.value) || 0) : el.value;
              const sum = createDraft.criteria.reduce((s, c) => s + (Number(c.maxPoints) || 0), 0);
              document.getElementById('draftTotalPts').textContent = sum;
            });
          });
          root.querySelectorAll('[data-remove-c]').forEach(btn => {
            btn.addEventListener('click', () => {
              syncBasic();
              createDraft.criteria.splice(Number(btn.getAttribute('data-remove-c')), 1);
              renderAll();
            });
          });
        }

        document.getElementById('cancelCreateBtn').addEventListener('click', () => {
          state.teacherTab = 'assessments';
          saveState();
          renderAll();
        });

        document.getElementById('createAssessmentForm').addEventListener('submit', (e) => {
          e.preventDefault();
          syncBasic();
          if (!createDraft.title.trim() || !createDraft.course.trim()) {
            showToast('Please enter a title and course name.', 'error');
            return;
          }
          const id = 'asmt-' + Date.now();
          let newAsmt;
          if (createDraft.type === 'quiz') {
            const questions = createDraft.questions.map((q, idx) => ({
              id: `q-${id}-${idx}`,
              kind: q.kind,
              prompt: q.prompt.trim(),
              options: q.kind === 'mcq' ? q.options.map(o => o.trim()) : [],
              correctIndex: Number(q.correctIndex) || 0,
              points: Math.max(1, Number(q.points) || 10),
              solution: (q.solution || '').trim(),
              keywords: q.kind === 'short' ? tokenizeKeywords(q.keywordsText) : []
            }));
            const maxPoints = questions.reduce((s, q) => s + q.points, 0);
            newAsmt = {
              id,
              type: 'quiz',
              title: createDraft.title.trim(),
              course: createDraft.course.trim(),
              dueDate: createDraft.dueDate,
              maxPoints,
              strictness: createDraft.strictness,
              description: createDraft.description.trim(),
              referenceFileName: createDraft.referenceFileName,
              referenceContent: createDraft.referenceContent.trim(),
              createdAt: new Date().toISOString().slice(0, 10),
              questions,
              criteria: []
            };
          } else {
            const criteria = createDraft.criteria.map((c, idx) => ({
              id: `c-${id}-${idx}`,
              name: c.name.trim(),
              description: (c.description || '').trim(),
              maxPoints: Math.max(1, Number(c.maxPoints) || 10),
              keywords: tokenizeKeywords(c.keywordsText)
            }));
            const maxPoints = criteria.reduce((s, c) => s + c.maxPoints, 0);
            newAsmt = {
              id,
              type: createDraft.type,
              title: createDraft.title.trim(),
              course: createDraft.course.trim(),
              dueDate: createDraft.dueDate,
              maxPoints,
              strictness: createDraft.strictness,
              description: createDraft.description.trim(),
              referenceFileName: createDraft.referenceFileName,
              referenceContent: createDraft.referenceContent.trim(),
              createdAt: new Date().toISOString().slice(0, 10),
              questions: [],
              criteria
            };
          }

          state.assessments.unshift(newAsmt);
          syncAssessmentUpsert(newAsmt);
          createDraft = makeEmptyDraft('assignment');
          state.teacherTab = 'assessments';
          saveState();
          showToast(`Published "${newAsmt.title}"!`);
          renderAll();
        });
      }

      // ============================================================
      // TEACHER: MANAGE ASSESSMENTS
      // ============================================================
      function renderTeacherAssessments(root) {
        root.innerHTML = `
          <div class="space-y-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 class="text-xl sm:text-2xl font-bold text-slate-900">Published Assessments</h1>
                <p class="text-sm text-slate-500">Review uploaded solutions, grading rubrics, and student completion rates.</p>
              </div>
              <button type="button" id="asmtTabCreateBtn" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition self-start sm:self-auto">
                <i data-lucide="plus" class="w-4 h-4"></i> Upload New
              </button>
            </div>

            ${state.assessments.length === 0 ? `
              <div class="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <i data-lucide="folder-open" class="w-10 h-10 text-slate-300 mx-auto mb-3"></i>
                <p class="font-semibold text-slate-700">No assessments uploaded yet</p>
                <p class="text-sm text-slate-500 mt-1">Click "Upload New" to add your first quiz, assignment, or project.</p>
              </div>
            ` : `
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${state.assessments.map(a => {
                  const subs = state.submissions.filter(s => s.assessmentId === a.id);
                  const avg = subs.length ? Math.round(subs.reduce((acc, s) => acc + ((s.finalScore / (s.maxPoints || 1)) * 100), 0) / subs.length) : null;
                  const meta = a.type === 'quiz' ? `${a.questions.length} questions` : `${a.criteria.length} rubric criteria`;
                  return `
                    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col hover:border-brand-300 transition">
                      <div class="flex items-start justify-between gap-2 mb-3">
                        ${getTypeBadge(a.type)}
                        <span class="text-xs font-bold text-slate-600">${a.maxPoints} pts</span>
                      </div>
                      <h3 class="font-bold text-slate-900 text-base leading-snug">${escapeHtml(a.title)}</h3>
                      <p class="text-xs font-medium text-brand-600 mt-0.5">${escapeHtml(a.course)}</p>
                      <p class="text-xs text-slate-500 mt-2 line-clamp-2 flex-1">${escapeHtml(a.description || 'No instructions added.')}</p>

                      <div class="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
                        <div class="flex items-center gap-1.5"><i data-lucide="calendar" class="w-3.5 h-3.5 text-slate-400"></i>Due ${formatDate(a.dueDate)}</div>
                        <div class="flex items-center gap-1.5"><i data-lucide="sliders-horizontal" class="w-3.5 h-3.5 text-slate-400"></i>${meta}</div>
                        <div class="flex items-center gap-1.5"><i data-lucide="users" class="w-3.5 h-3.5 text-slate-400"></i>${subs.length} submission${subs.length === 1 ? '' : 's'}</div>
                        <div class="flex items-center gap-1.5"><i data-lucide="bar-chart-2" class="w-3.5 h-3.5 text-slate-400"></i>${avg !== null ? `Avg ${avg}%` : 'No grades yet'}</div>
                      </div>

                      <div class="mt-4 flex items-center gap-2">
                        <button type="button" data-view-criteria="${a.id}" class="flex-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition">
                          View Criteria / Key
                        </button>
                        <button type="button" data-delete-asmt="${a.id}" class="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="Delete assessment">
                          <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        `;

        document.getElementById('asmtTabCreateBtn').addEventListener('click', () => {
          state.teacherTab = 'create';
          saveState();
          renderAll();
        });
        root.querySelectorAll('[data-view-criteria]').forEach(btn => {
          btn.addEventListener('click', () => openCriteriaModal(btn.getAttribute('data-view-criteria'), true));
        });
        root.querySelectorAll('[data-delete-asmt]').forEach(btn => {
          btn.addEventListener('click', () => confirmDeleteAssessment(btn.getAttribute('data-delete-asmt')));
        });
      }

      function confirmDeleteAssessment(id) {
        const a = state.assessments.find(x => x.id === id);
        if (!a) return;
        openModal(
          'Delete Assessment',
          `<p class="text-sm text-slate-600">Are you sure you want to delete <strong>${escapeHtml(a.title)}</strong>? Any linked submissions will also be removed.</p>`,
          `
            <button type="button" id="cancelDelBtn" class="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700">Cancel</button>
            <button type="button" id="confirmDelBtn" class="px-4 py-2 rounded-lg text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white">Delete</button>
          `,
          'max-w-md'
        );
        document.getElementById('cancelDelBtn').addEventListener('click', closeModal);
        document.getElementById('confirmDelBtn').addEventListener('click', () => {
          state.assessments = state.assessments.filter(x => x.id !== id);
          state.submissions = state.submissions.filter(s => s.assessmentId !== id);
          syncAssessmentDelete(id);
          saveState();
          closeModal();
          showToast('Assessment deleted.');
          renderAll();
        });
      }

      function openCriteriaModal(assessmentId, showSolutions = false) {
        const a = state.assessments.find(x => x.id === assessmentId);
        if (!a) return;
        const body = `
          <div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2">
              ${getTypeBadge(a.type)}
              <span class="text-xs font-semibold text-slate-600">${escapeHtml(a.course)}</span>
              <span class="text-xs font-semibold text-slate-500">· ${a.maxPoints} pts · ${a.strictness} mode</span>
            </div>
            ${a.description ? `<p class="text-sm text-slate-700">${escapeHtml(a.description)}</p>` : ''}
            ${a.referenceFileName && showSolutions ? `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div class="font-semibold text-slate-800 flex items-center gap-1.5"><i data-lucide="paperclip" class="w-3.5 h-3.5 text-brand-600"></i>${escapeHtml(a.referenceFileName)}</div>
                ${a.referenceContent ? `<p class="text-slate-600 mt-1.5 whitespace-pre-wrap">${escapeHtml(a.referenceContent)}</p>` : ''}
              </div>
            ` : ''}
            ${a.type === 'quiz' ? `
              <div class="space-y-3">
                ${a.questions.map((q, idx) => `
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-white">
                    <div class="flex justify-between gap-2 text-sm font-semibold text-slate-900">
                      <span>Q${idx + 1}. ${escapeHtml(q.prompt)}</span>
                      <span class="text-xs text-brand-700 shrink-0">${q.points} pts</span>
                    </div>
                    ${q.kind === 'mcq' ? `
                      <ul class="mt-2 space-y-1 text-xs">
                        ${q.options.map((opt, oi) => `
                          <li class="px-2.5 py-1.5 rounded-lg ${showSolutions && oi === q.correctIndex ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200' : 'bg-slate-50 text-slate-700'}">
                            ${escapeHtml(opt)} ${showSolutions && oi === q.correctIndex ? '✓ Solution' : ''}
                          </li>
                        `).join('')}
                      </ul>
                    ` : showSolutions ? `
                      <div class="mt-2 text-xs text-slate-600">
                        <div><strong>Key concepts:</strong> ${(q.keywords || []).map(k => `<span class="inline-block px-1.5 py-0.5 rounded bg-brand-50 text-brand-700 mr-1 mb-1">${escapeHtml(k)}</span>`).join('')}</div>
                      </div>
                    ` : ''}
                    ${showSolutions && q.solution ? `<p class="mt-2 text-xs text-emerald-700 bg-emerald-50/70 p-2 rounded-lg"><strong>Model Solution:</strong> ${escapeHtml(q.solution)}</p>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="space-y-2.5">
                ${a.criteria.map(c => `
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-white">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-semibold text-sm text-slate-900">${escapeHtml(c.name)}</span>
                      <span class="text-xs font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full">${c.maxPoints} pts</span>
                    </div>
                    <p class="text-xs text-slate-600 mt-1">${escapeHtml(c.description)}</p>
                    ${showSolutions && c.keywords && c.keywords.length ? `
                      <div class="mt-2 flex flex-wrap gap-1">
                        ${c.keywords.map(k => `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium">${escapeHtml(k)}</span>`).join('')}
                      </div>
                    ` : ''}
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        `;
        openModal(a.title, body);
      }

      // ============================================================
      // TEACHER: SUBMISSIONS & GRADEBOOK
      // ============================================================
      function renderTeacherSubmissions(root) {
        const filtered = state.submissions.filter(s => {
          const a = state.assessments.find(x => x.id === s.assessmentId);
          if (submissionFilter.type !== 'all' && s.type !== submissionFilter.type) return false;
          if (submissionFilter.assessmentId !== 'all' && s.assessmentId !== submissionFilter.assessmentId) return false;
          if (submissionFilter.query) {
            const q = submissionFilter.query.toLowerCase();
            const title = a ? a.title.toLowerCase() : '';
            if (!s.studentName.toLowerCase().includes(q) && !title.includes(q)) return false;
          }
          return true;
        }).sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

        root.innerHTML = `
          <div class="space-y-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 class="text-xl sm:text-2xl font-bold text-slate-900">Submissions &amp; Gradebook</h1>
                <p class="text-sm text-slate-500">Inspect automated grading breakdowns, override scores, or export grades.</p>
              </div>
              <button type="button" id="exportCsvBtn" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold shadow-2xs transition self-start sm:self-auto">
                <i data-lucide="download" class="w-4 h-4"></i> Export CSV
              </button>
            </div>

            <!-- Filters -->
            <div class="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row gap-3">
              <div class="relative flex-1">
                <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
                <input id="gbSearch" type="text" placeholder="Search student or assessment..." value="${escapeHtml(submissionFilter.query)}"
                  class="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <select id="gbType" class="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
                <option value="all" ${submissionFilter.type === 'all' ? 'selected' : ''}>All Types</option>
                <option value="quiz" ${submissionFilter.type === 'quiz' ? 'selected' : ''}>Quizzes</option>
                <option value="assignment" ${submissionFilter.type === 'assignment' ? 'selected' : ''}>Assignments</option>
                <option value="project" ${submissionFilter.type === 'project' ? 'selected' : ''}>Projects</option>
              </select>
              <select id="gbAsmt" class="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white max-w-full md:max-w-[240px]">
                <option value="all" ${submissionFilter.assessmentId === 'all' ? 'selected' : ''}>All Assessments</option>
                ${state.assessments.map(a => `<option value="${a.id}" ${submissionFilter.assessmentId === a.id ? 'selected' : ''}>${escapeHtml(a.title)}</option>`).join('')}
              </select>
            </div>

            <!-- Table -->
            <div class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <th class="px-5 py-3">Student</th>
                      <th class="px-4 py-3">Assessment</th>
                      <th class="px-4 py-3">Type</th>
                      <th class="px-4 py-3">Submitted</th>
                      <th class="px-4 py-3">Auto Score</th>
                      <th class="px-4 py-3">Originality</th>
                      <th class="px-4 py-3">Final Grade</th>
                      <th class="px-5 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-sm">
                    ${filtered.length === 0 ? `
                      <tr><td colspan="8" class="px-5 py-10 text-center text-slate-400">No submissions match your filters.</td></tr>
                    ` : filtered.map(sub => {
                      const a = state.assessments.find(x => x.id === sub.assessmentId);
                      const pct = Math.round((sub.finalScore / (sub.maxPoints || 1)) * 100);
                      const g = getLetterGrade(pct);
                      const plag = analyzePlagiarism(sub);
                      return `
                        <tr class="hover:bg-slate-50/70 transition">
                          <td class="px-5 py-3.5 font-semibold text-slate-900">${escapeHtml(sub.studentName)}</td>
                          <td class="px-4 py-3.5 text-slate-700 max-w-[230px] truncate">${escapeHtml(a ? a.title : 'Deleted assessment')}</td>
                          <td class="px-4 py-3.5">${getTypeBadge(sub.type)}</td>
                          <td class="px-4 py-3.5 text-xs text-slate-500">${formatDate(sub.submittedAt)}</td>
                          <td class="px-4 py-3.5 text-slate-600 font-medium">${sub.autoScore} / ${sub.maxPoints}</td>
                          <td class="px-4 py-3.5">
                            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${plag.badgeCls}" title="${plag.score}% similarity">
                              ${plag.level === 'high' ? '⚠ ' : ''}${plag.score}% match
                            </span>
                          </td>
                          <td class="px-4 py-3.5">
                            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${g.cls}">
                              ${sub.finalScore}/${sub.maxPoints} (${g.letter})
                            </span>
                            ${sub.status === 'reviewed' ? `<span class="ml-1 text-[10px] font-semibold text-brand-600">Reviewed</span>` : ''}
                          </td>
                          <td class="px-5 py-3.5 text-right">
                            <button type="button" data-grade-sub="${sub.id}" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-semibold transition">
                              <i data-lucide="file-search" class="w-3.5 h-3.5"></i> Review
                            </button>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;

        document.getElementById('gbSearch').addEventListener('input', (e) => {
          submissionFilter.query = e.target.value;
          renderAll();
          const inp = document.getElementById('gbSearch');
          if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
        });
        document.getElementById('gbType').addEventListener('change', (e) => {
          submissionFilter.type = e.target.value;
          renderAll();
        });
        document.getElementById('gbAsmt').addEventListener('change', (e) => {
          submissionFilter.assessmentId = e.target.value;
          renderAll();
        });
        document.getElementById('exportCsvBtn').addEventListener('click', exportGradebookCsv);
        root.querySelectorAll('[data-grade-sub]').forEach(btn => {
          btn.addEventListener('click', () => openSubmissionDetailModal(btn.getAttribute('data-grade-sub'), true));
        });
      }

      function exportGradebookCsv() {
        const headers = ['Student', 'Assessment', 'Type', 'Submitted', 'Auto Score', 'Final Score', 'Max Points', 'Percentage', 'Letter', 'Status', 'Teacher Note'];
        const rows = state.submissions.map(s => {
          const a = state.assessments.find(x => x.id === s.assessmentId);
          const pct = Math.round((s.finalScore / (s.maxPoints || 1)) * 100);
          const g = getLetterGrade(pct).letter;
          return [
            s.studentName,
            a ? a.title : 'Deleted',
            s.type,
            formatDate(s.submittedAt),
            s.autoScore,
            s.finalScore,
            s.maxPoints,
            pct + '%',
            g,
            s.status,
            s.teacherNote || ''
          ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(',');
        });
        const csv = [headers.join(','), ...rows].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'gradeflow_gradebook.csv';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        showToast('Gradebook exported as CSV.');
      }

      // ============================================================
      // STUDENT: PORTAL & SUBMISSION
      // ============================================================
      function renderStudentPortal(root) {
        const mySubsMap = {};
        state.submissions.filter(s => s.studentName === state.activeStudent).forEach(s => {
          mySubsMap[s.assessmentId] = s;
        });

        const filtered = state.assessments.filter(a => {
          if (studentFilter.type !== 'all' && a.type !== studentFilter.type) return false;
          const isDone = Boolean(mySubsMap[a.id]);
          if (studentFilter.status === 'pending' && isDone) return false;
          if (studentFilter.status === 'graded' && !isDone) return false;
          return true;
        });

        root.innerHTML = `
          <div class="space-y-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 class="text-xl sm:text-2xl font-bold text-slate-900">Student Portal</h1>
                <p class="text-sm text-slate-500">Welcome, <strong>${escapeHtml(state.activeStudent)}</strong>. Submit quizzes, assignments, and projects for instant criteria-based grading.</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <select id="stuTypeFilter" class="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white font-medium">
                  <option value="all" ${studentFilter.type === 'all' ? 'selected' : ''}>All Types</option>
                  <option value="quiz" ${studentFilter.type === 'quiz' ? 'selected' : ''}>Quizzes</option>
                  <option value="assignment" ${studentFilter.type === 'assignment' ? 'selected' : ''}>Assignments</option>
                  <option value="project" ${studentFilter.type === 'project' ? 'selected' : ''}>Projects</option>
                </select>
                <select id="stuStatusFilter" class="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white font-medium">
                  <option value="all" ${studentFilter.status === 'all' ? 'selected' : ''}>All Statuses</option>
                  <option value="pending" ${studentFilter.status === 'pending' ? 'selected' : ''}>To Do</option>
                  <option value="graded" ${studentFilter.status === 'graded' ? 'selected' : ''}>Graded</option>
                </select>
              </div>
            </div>

            ${filtered.length === 0 ? `
              <div class="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <i data-lucide="check-circle-2" class="w-10 h-10 text-emerald-400 mx-auto mb-3"></i>
                <p class="font-semibold text-slate-700">Nothing matching your filter</p>
                <p class="text-sm text-slate-500 mt-1">Try switching your type or status filter above.</p>
              </div>
            ` : `
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${filtered.map(a => {
                  const sub = mySubsMap[a.id];
                  const pct = sub ? Math.round((sub.finalScore / (sub.maxPoints || 1)) * 100) : null;
                  const g = pct !== null ? getLetterGrade(pct) : null;
                  return `
                    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col hover:border-brand-300 transition">
                      <div class="flex items-start justify-between gap-2 mb-3">
                        ${getTypeBadge(a.type)}
                        ${sub
                          ? `<span class="px-2 py-0.5 rounded-full text-xs font-bold ${g.cls}">${pct}% (${g.letter})</span>`
                          : `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">Pending</span>`
                        }
                      </div>
                      <h3 class="font-bold text-slate-900 text-base leading-snug">${escapeHtml(a.title)}</h3>
                      <p class="text-xs font-medium text-brand-600 mt-0.5">${escapeHtml(a.course)}</p>
                      <p class="text-xs text-slate-500 mt-2 line-clamp-2 flex-1">${escapeHtml(a.description || 'Follow the grading criteria and submit your completed work.')}</p>

                      <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span class="inline-flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5"></i>Due ${formatDate(a.dueDate)}</span>
                        <span class="font-semibold text-slate-700">${a.maxPoints} pts</span>
                      </div>

                      <div class="mt-4 flex items-center gap-2">
                        ${sub ? `
                          <button type="button" data-stu-view-sub="${sub.id}" class="flex-1 px-3 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-semibold transition">
                            View Feedback
                          </button>
                          <button type="button" data-stu-submit="${a.id}" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">
                            Resubmit
                          </button>
                        ` : `
                          <button type="button" data-stu-submit="${a.id}" class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-2xs transition">
                            <i data-lucide="send" class="w-3.5 h-3.5"></i> ${a.type === 'quiz' ? 'Take Quiz' : 'Submit Work'}
                          </button>
                          <button type="button" data-stu-rubric="${a.id}" class="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition" title="Preview grading criteria">
                            Criteria
                          </button>
                        `}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        `;

        document.getElementById('stuTypeFilter').addEventListener('change', (e) => {
          studentFilter.type = e.target.value;
          renderAll();
        });
        document.getElementById('stuStatusFilter').addEventListener('change', (e) => {
          studentFilter.status = e.target.value;
          renderAll();
        });
        root.querySelectorAll('[data-stu-submit]').forEach(btn => {
          btn.addEventListener('click', () => openStudentSubmitModal(btn.getAttribute('data-stu-submit')));
        });
        root.querySelectorAll('[data-stu-rubric]').forEach(btn => {
          btn.addEventListener('click', () => openCriteriaModal(btn.getAttribute('data-stu-rubric'), false));
        });
        root.querySelectorAll('[data-stu-view-sub]').forEach(btn => {
          btn.addEventListener('click', () => openSubmissionDetailModal(btn.getAttribute('data-stu-view-sub'), false));
        });
      }

      function renderStudentGrades(root) {
        const mine = state.submissions
          .filter(s => s.studentName === state.activeStudent)
          .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

        const avg = mine.length
          ? Math.round(mine.reduce((sum, s) => sum + ((s.finalScore / (s.maxPoints || 1)) * 100), 0) / mine.length)
          : 0;

        root.innerHTML = `
          <div class="space-y-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 class="text-xl sm:text-2xl font-bold text-slate-900">My Grades &amp; Feedback</h1>
                <p class="text-sm text-slate-500">Detailed criterion-by-criterion grading reports for <strong>${escapeHtml(state.activeStudent)}</strong>.</p>
              </div>
              <div class="bg-white border border-slate-200 rounded-xl px-4 py-2 text-right self-start sm:self-auto">
                <div class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Overall Average</div>
                <div class="text-lg font-bold text-slate-900">${mine.length ? `${avg}% (${getLetterGrade(avg).letter})` : '—'}</div>
              </div>
            </div>

            ${mine.length === 0 ? `
              <div class="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <i data-lucide="award" class="w-10 h-10 text-slate-300 mx-auto mb-3"></i>
                <p class="font-semibold text-slate-700">No submissions yet</p>
                <p class="text-sm text-slate-500 mt-1">Head to Assessments &amp; Submit to turn in your first quiz, assignment, or project.</p>
              </div>
            ` : `
              <div class="space-y-3">
                ${mine.map(sub => {
                  const a = state.assessments.find(x => x.id === sub.assessmentId);
                  const pct = Math.round((sub.finalScore / (sub.maxPoints || 1)) * 100);
                  const g = getLetterGrade(pct);
                  return `
                    <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-brand-300 transition">
                      <div class="min-w-0">
                        <div class="flex items-center gap-2 mb-1">
                          ${getTypeBadge(sub.type)}
                          <span class="text-xs text-slate-400">Submitted ${formatDate(sub.submittedAt)}</span>
                        </div>
                        <h3 class="font-bold text-slate-900 text-base truncate">${escapeHtml(a ? a.title : 'Assessment')}</h3>
                        ${sub.teacherNote ? `<p class="text-xs text-brand-700 mt-1"><strong>Teacher note:</strong> ${escapeHtml(sub.teacherNote)}</p>` : ''}
                      </div>
                      <div class="flex items-center gap-3 shrink-0">
                        <div class="text-right">
                          <div class="text-lg font-bold text-slate-900">${sub.finalScore} / ${sub.maxPoints}</div>
                          <span class="px-2 py-0.5 rounded-full text-xs font-bold ${g.cls}">${pct}% · ${g.letter}</span>
                        </div>
                        <button type="button" data-my-sub-id="${sub.id}" class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition">
                          Report
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        `;

        root.querySelectorAll('[data-my-sub-id]').forEach(btn => {
          btn.addEventListener('click', () => openSubmissionDetailModal(btn.getAttribute('data-my-sub-id'), false));
        });
      }

      // ============================================================
      // STUDENT SUBMISSION MODAL
      // ============================================================
      function openStudentSubmitModal(assessmentId) {
        const a = state.assessments.find(x => x.id === assessmentId);
        if (!a) return;

        let uploadedFile = { name: '', size: 0, text: '' };

        const body = `
          <form id="stuSubmitForm" class="space-y-4">
            <div class="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              ${getTypeBadge(a.type)}
              <span class="font-semibold">${escapeHtml(a.course)}</span>
              <span>· ${a.maxPoints} points · Due ${formatDate(a.dueDate)}</span>
            </div>
            ${a.description ? `<p class="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">${escapeHtml(a.description)}</p>` : ''}

            ${a.type === 'quiz' ? `
              <div class="space-y-4">
                ${a.questions.map((q, idx) => `
                  <div class="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5">
                    <div class="flex justify-between gap-2 text-sm font-semibold text-slate-900">
                      <span>Q${idx + 1}. ${escapeHtml(q.prompt)}</span>
                      <span class="text-xs text-brand-600 shrink-0">${q.points} pts</span>
                    </div>
                    ${q.kind === 'mcq' ? `
                      <div class="space-y-1.5">
                        ${q.options.map((opt, oi) => `
                          <label class="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-slate-200 hover:bg-brand-50/40 cursor-pointer text-sm">
                            <input type="radio" name="ans-${q.id}" value="${oi}" required class="accent-brand-600" />
                            <span>${escapeHtml(opt)}</span>
                          </label>
                        `).join('')}
                      </div>
                    ` : `
                      <textarea name="ans-${q.id}" rows="3" required placeholder="Type your concise answer here..."
                        class="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"></textarea>
                    `}
                  </div>
                `).join('')}
              </div>
            ` : `
              <!-- Grading Rubric Preview -->
              <div class="p-3.5 rounded-xl bg-brand-50/60 border border-brand-100">
                <div class="text-xs font-bold text-brand-800 uppercase tracking-wide mb-2">Teacher Grading Criteria</div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${a.criteria.map(c => `
                    <div class="bg-white/90 rounded-lg px-3 py-2 border border-brand-100 text-xs">
                      <div class="flex justify-between font-semibold text-slate-800"><span>${escapeHtml(c.name)}</span><span class="text-brand-700">${c.maxPoints} pts</span></div>
                      <div class="text-slate-500 mt-0.5">${escapeHtml(c.description)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- File Upload -->
              <div class="space-y-2">
                <label class="block text-xs font-semibold text-slate-700">Attach Your File (optional)</label>
                <div class="flex flex-wrap items-center gap-3">
                  <label class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer transition">
                    <i data-lucide="paperclip" class="w-4 h-4 text-brand-600"></i>
                    <span>Upload Submission File</span>
                    <input id="stuFileInput" type="file" class="hidden" />
                  </label>
                  <span id="stuFileLabel" class="text-xs text-slate-500">Text/code/markdown files are read automatically for grading.</span>
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Project / Repository / Demo Link (optional)</label>
                <input id="stuLinkInput" type="url" placeholder="https://github.com/username/project"
                  class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Submission Content / Summary *</label>
                <textarea id="stuContentText" rows="6" placeholder="Paste your assignment solution, code explanation, or project write-up here..."
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"></textarea>
              </div>
            `}
          </form>
        `;

        const footer = `
          <button type="button" id="stuCancelBtn" class="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-200 transition">Cancel</button>
          <button type="button" id="stuSubmitAndGradeBtn" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition">
            <i data-lucide="sparkles" class="w-4 h-4"></i> Submit &amp; Auto-Grade
          </button>
        `;

        openModal(`${a.type === 'quiz' ? 'Take Quiz' : 'Submit Work'}: ${a.title}`, body, footer);

        const fileInp = document.getElementById('stuFileInput');
        if (fileInp) {
          fileInp.addEventListener('change', (e) => {
            const f = e.target.files && e.target.files[0];
            if (!f) return;
            uploadedFile = { name: f.name, size: f.size, text: '' };
            document.getElementById('stuFileLabel').innerHTML = `Attached: <strong>${escapeHtml(f.name)}</strong> (${formatBytes(f.size)})`;
            if (/\.(txt|md|csv|json|js|ts|py|html|css|java|cpp|c)$/i.test(f.name)) {
              const reader = new FileReader();
              reader.onload = () => {
                uploadedFile.text = String(reader.result || '').slice(0, 6000);
                const ta = document.getElementById('stuContentText');
                if (ta && !ta.value.trim()) ta.value = uploadedFile.text;
              };
              reader.readAsText(f);
            }
          });
        }

        document.getElementById('stuCancelBtn').addEventListener('click', closeModal);
        document.getElementById('stuSubmitAndGradeBtn').addEventListener('click', () => {
          const form = document.getElementById('stuSubmitForm');
          let payload = {};

          if (a.type === 'quiz') {
            if (!form.reportValidity()) return;
            const answers = {};
            a.questions.forEach(q => {
              if (q.kind === 'mcq') {
                const checked = form.querySelector(`input[name="ans-${q.id}"]:checked`);
                answers[q.id] = checked ? Number(checked.value) : null;
              } else {
                const ta = form.querySelector(`textarea[name="ans-${q.id}"]`);
                answers[q.id] = ta ? ta.value.trim() : '';
              }
            });
            payload = { answers, contentText: '', fileName: '', fileSize: 0, linkUrl: '' };
          } else {
            const contentText = (document.getElementById('stuContentText').value || '').trim();
            const linkUrl = (document.getElementById('stuLinkInput').value || '').trim();
            if (!contentText && !uploadedFile.name) {
              showToast('Please paste your submission content or attach a file.', 'error');
              return;
            }
            payload = {
              answers: {},
              contentText: contentText || uploadedFile.text,
              fileName: uploadedFile.name,
              fileSize: uploadedFile.size,
              linkUrl
            };
          }

          const result = gradeSubmission(a, payload);

          // Remove prior submission by same student for this assessment (replace with latest)
          state.submissions = state.submissions.filter(s => !(s.assessmentId === a.id && s.studentName === state.activeStudent));

          const newSub = {
            id: 'sub-' + Date.now(),
            assessmentId: a.id,
            studentName: state.activeStudent,
            submittedAt: new Date().toISOString(),
            type: a.type,
            answers: payload.answers,
            contentText: payload.contentText,
            fileName: payload.fileName,
            fileSize: payload.fileSize,
            linkUrl: payload.linkUrl,
            autoScore: result.autoScore,
            finalScore: result.finalScore,
            maxPoints: result.maxPoints,
            status: 'graded',
            teacherNote: '',
            breakdown: result.breakdown
          };

          state.submissions.unshift(newSub);
          syncSubmissionUpsert(newSub);
          saveState();
          renderAll();
          showToast(`Graded! Score: ${newSub.finalScore}/${newSub.maxPoints}`);
          openSubmissionDetailModal(newSub.id, false);
        });
      }

      // ============================================================
      // SUBMISSION GRADING REPORT / TEACHER REVIEW MODAL
      // ============================================================
      function openSubmissionDetailModal(subId, isTeacherView) {
        const sub = state.submissions.find(s => s.id === subId);
        if (!sub) return;
        const a = state.assessments.find(x => x.id === sub.assessmentId);
        const pct = Math.round((sub.finalScore / (sub.maxPoints || 1)) * 100);
        const g = getLetterGrade(pct);
        const plag = analyzePlagiarism(sub);

        const body = `
          <div class="space-y-5">
            <!-- Score Summary Header -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <div class="flex items-center gap-2 mb-1">
                  ${getTypeBadge(sub.type)}
                  <span class="text-xs text-slate-500">${formatDate(sub.submittedAt)}</span>
                </div>
                <div class="font-bold text-slate-900 text-base">${escapeHtml(a ? a.title : 'Assessment')}</div>
                <div class="text-xs text-slate-600 mt-0.5">Student: <strong>${escapeHtml(sub.studentName)}</strong></div>
              </div>
              <div class="flex items-center gap-3">
                <div class="text-right">
                  <div class="text-2xl font-extrabold text-slate-900">${sub.finalScore} <span class="text-sm font-medium text-slate-500">/ ${sub.maxPoints}</span></div>
                  <div class="text-xs text-slate-500">Auto-grade: ${sub.autoScore}/${sub.maxPoints}</div>
                </div>
                <div class="w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-extrabold ${g.cls}">
                  <span class="text-lg leading-none">${g.letter}</span>
                  <span class="text-[11px] font-semibold mt-0.5">${pct}%</span>
                </div>
              </div>
            </div>

            <!-- Originality & Plagiarism Check -->
            <div class="p-4 rounded-2xl border ${plag.level === 'high' ? 'bg-rose-50/70 border-rose-200' : plag.level === 'moderate' ? 'bg-amber-50/70 border-amber-200' : 'bg-emerald-50/60 border-emerald-200'} space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 font-bold text-xs uppercase tracking-wider ${plag.level === 'high' ? 'text-rose-800' : plag.level === 'moderate' ? 'text-amber-800' : 'text-emerald-800'}">
                  <i data-lucide="${plag.level === 'low' ? 'shield-check' : 'shield-alert'}" class="w-4 h-4"></i>
                  <span>Originality &amp; Plagiarism Check</span>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${plag.badgeCls}">${plag.label} · ${plag.score}% Similarity (${plag.originality}% Original)</span>
              </div>
              <div class="w-full h-2 bg-white/80 rounded-full overflow-hidden">
                <div class="h-full ${plag.level === 'high' ? 'bg-rose-500' : plag.level === 'moderate' ? 'bg-amber-500' : 'bg-emerald-500'} rounded-full" style="width:${plag.score}%"></div>
              </div>
              ${plag.matches.length === 0 ? `
                <p class="text-xs text-emerald-800">No significant overlap detected against other student submissions or the teacher's solution key.</p>
              ` : `
                <div class="space-y-2 pt-1">
                  ${plag.matches.map(m => `
                    <div class="bg-white/90 rounded-xl p-2.5 border border-slate-200/80 text-xs space-y-1">
                      <div class="flex justify-between gap-2 font-semibold text-slate-800">
                        <span>Matched: ${escapeHtml(m.sourceLabel)}</span>
                        <span class="text-rose-700">${m.similarity}% overlap</span>
                      </div>
                      ${m.phrases.length ? `<div class="text-[11px] text-slate-600">Overlapping phrases: ${m.phrases.map(p => `<span class="inline-block bg-rose-50 text-rose-800 px-1.5 py-0.5 rounded mr-1 mt-0.5">"${escapeHtml(p)}"</span>`).join('')}</div>` : ''}
                    </div>
                  `).join('')}
                </div>
              `}
            </div>

            <!-- Criterion / Question Breakdown -->
            <div class="space-y-3">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500">Criteria-Based Grading Breakdown</h4>
              ${(sub.breakdown || []).map(b => {
                const bpct = b.max ? Math.round((b.score / b.max) * 100) : 0;
                const barColor = bpct >= 80 ? 'bg-emerald-500' : bpct >= 50 ? 'bg-amber-500' : 'bg-rose-500';
                return `
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-semibold text-sm text-slate-900">${escapeHtml(b.label)}</span>
                      <span class="text-xs font-bold text-slate-800 shrink-0">${b.score} / ${b.max} pts (${bpct}%)</span>
                    </div>
                    <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div class="h-full ${barColor} rounded-full transition-all" style="width:${bpct}%"></div>
                    </div>
                    <p class="text-xs text-slate-600">${escapeHtml(b.feedback)}</p>
                    ${((b.matched && b.matched.length) || (b.missing && b.missing.length)) ? `
                      <div class="flex flex-wrap gap-1 pt-0.5">
                        ${(b.matched || []).map(m => `<span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-semibold">✓ ${escapeHtml(m)}</span>`).join('')}
                        ${(b.missing || []).map(m => `<span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 text-[10px] font-semibold">Missing: ${escapeHtml(m)}</span>`).join('')}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Submitted Content Preview -->
            ${(sub.contentText || sub.fileName || sub.linkUrl) ? `
              <div class="space-y-2">
                <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500">Submitted Artifact</h4>
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                  ${sub.fileName ? `<div class="font-semibold flex items-center gap-1.5"><i data-lucide="file" class="w-3.5 h-3.5 text-brand-600"></i>${escapeHtml(sub.fileName)} ${sub.fileSize ? `(${formatBytes(sub.fileSize)})` : ''}</div>` : ''}
                  ${sub.linkUrl ? `<div><a href="${escapeHtml(sub.linkUrl)}" target="_blank" rel="noopener noreferrer" class="text-brand-600 underline break-all">${escapeHtml(sub.linkUrl)}</a></div>` : ''}
                  ${sub.contentText ? `<div class="whitespace-pre-wrap max-h-40 overflow-y-auto text-slate-600">${escapeHtml(sub.contentText)}</div>` : ''}
                </div>
              </div>
            ` : ''}

            <!-- Teacher Review / Override Controls -->
            ${isTeacherView ? `
              <div class="p-4 rounded-xl bg-brand-50/60 border border-brand-200 space-y-3">
                <h4 class="text-xs font-bold uppercase tracking-wider text-brand-800">Teacher Score Override &amp; Feedback</h4>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Final Score (max ${sub.maxPoints})</label>
                    <input id="overrideScoreInp" type="number" min="0" max="${sub.maxPoints}" value="${sub.finalScore}"
                      class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-500" />
                  </div>
                  <div class="sm:col-span-2">
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Personal Teacher Comment</label>
                    <input id="overrideNoteInp" type="text" value="${escapeHtml(sub.teacherNote || '')}" placeholder="Add encouraging feedback or next steps..."
                      class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                  </div>
                </div>
              </div>
            ` : sub.teacherNote ? `
              <div class="p-3.5 rounded-xl bg-brand-50 border border-brand-200 text-sm text-brand-900">
                <strong class="text-xs uppercase tracking-wide text-brand-700 block mb-0.5">Teacher Feedback</strong>
                ${escapeHtml(sub.teacherNote)}
              </div>
            ` : ''}
          </div>
        `;

        const footer = isTeacherView ? `
          <button type="button" id="closeSubModalBtn" class="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition">Close</button>
          <button type="button" id="saveOverrideBtn" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition">
            <i data-lucide="save" class="w-4 h-4"></i> Save Final Grade
          </button>
        ` : `
          <button type="button" id="closeSubModalBtn" class="px-4 py-2 rounded-xl text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white transition">Done</button>
        `;

        openModal('Grading Report', body, footer);

        document.getElementById('closeSubModalBtn').addEventListener('click', closeModal);
        if (isTeacherView) {
          document.getElementById('saveOverrideBtn').addEventListener('click', () => {
            const val = Number(document.getElementById('overrideScoreInp').value);
            const note = document.getElementById('overrideNoteInp').value.trim();
            sub.finalScore = Math.max(0, Math.min(sub.maxPoints, isNaN(val) ? sub.autoScore : val));
            sub.teacherNote = note;
            sub.status = 'reviewed';
            syncSubmissionUpsert(sub);
            saveState();
            closeModal();
            showToast('Updated final grade and feedback.');
            renderAll();
          });
        }
      }

      // ============================================================
      // AUTHENTICATION FLOW: SIGN UP -> CONFIRM -> LOGIN -> ROLE -> HOME
      // ============================================================
      function renderAuthStepper(activeStep) {
        const steps = [
          { id: 'signup', label: 'Sign Up' },
          { id: 'confirmed', label: 'Confirmed' },
          { id: 'login', label: 'Log In' },
          { id: 'role_select', label: 'Select Role' }
        ];
        const idxMap = { signup: 0, confirmed: 1, login: 2, role_select: 3 };
        const currentIdx = idxMap[activeStep] ?? 0;
        return `
          <div class="flex items-center justify-center gap-1.5 sm:gap-2 mb-4 flex-wrap">
            ${steps.map((st, i) => {
              const done = i < currentIdx;
              const active = i === currentIdx;
              const cls = done
                ? 'bg-emerald-600 text-white'
                : active
                ? 'bg-brand-600 text-white ring-4 ring-brand-100'
                : 'bg-slate-200 text-slate-500';
              return `
                <div class="flex items-center gap-1.5">
                  <span class="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${cls}">${done ? '✓' : i + 1}</span>
                  <span class="text-[11px] sm:text-xs font-semibold ${active ? 'text-brand-700' : done ? 'text-emerald-700' : 'text-slate-400'}">${st.label}</span>
                  ${i < steps.length - 1 ? '<span class="w-4 sm:w-6 h-px bg-slate-200 mx-0.5"></span>' : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      function renderAuthBrandHeader() {
        return `
          <div class="flex flex-col items-center text-center mb-3">
            <div class="w-11 h-11 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-md mb-2">
              <i data-lucide="graduation-cap" class="w-6 h-6"></i>
            </div>
            <div class="text-xl font-extrabold text-slate-900 tracking-tight">GradeFlow</div>
            <div class="text-xs text-slate-500 mt-0.5">Smart Assessment, Plagiarism Check &amp; Auto-Grading</div>
          </div>
        `;
      }

      function renderSignupScreen(root) {
        root.innerHTML = `
          <div class="flex flex-col items-center justify-center py-2 px-2 fade-in">
            ${renderAuthBrandHeader()}
            <div class="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
              <h1 class="text-xl font-bold text-slate-900">Create your account</h1>
              <p class="text-xs sm:text-sm text-slate-500 mt-1">Sign up first to get started with GradeFlow.</p>

              <form id="signupForm" class="mt-5 space-y-3.5">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input id="suName" type="text" required placeholder="e.g., Ali Hassan"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input id="suEmail" type="email" required placeholder="you@example.com"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Password *</label>
                  <input id="suPassword" type="password" required minlength="6" placeholder="At least 6 characters"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Confirm Password *</label>
                  <input id="suConfirm" type="password" required minlength="6" placeholder="Re-enter your password"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div id="suError" class="hidden text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"></div>
                <button type="submit" class="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition">
                  <i data-lucide="user-plus" class="w-4 h-4"></i> Sign Up
                </button>
              </form>

              <div class="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
                Already have an account?
                <button type="button" id="goToLoginFromSignup" class="font-bold text-brand-600 hover:text-brand-800 ml-1">Log In</button>
              </div>
            </div>
          </div>
        `;

        document.getElementById('goToLoginFromSignup').addEventListener('click', () => {
          state.authStep = 'login';
          saveState();
          renderAll();
        });

        document.getElementById('signupForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const name = document.getElementById('suName').value.trim();
          const email = document.getElementById('suEmail').value.trim().toLowerCase();
          const password = document.getElementById('suPassword').value;
          const confirm = document.getElementById('suConfirm').value;
          const errBox = document.getElementById('suError');

          const showErr = (msg) => {
            errBox.textContent = msg;
            errBox.classList.remove('hidden');
          };

          if (password !== confirm) {
            showErr('Passwords do not match.');
            return;
          }
          if (!Array.isArray(state.accounts)) state.accounts = [];
          if (state.accounts.some(a => a.email.toLowerCase() === email)) {
            showErr('An account with this email already exists. Please log in instead.');
            return;
          }

          // Optional Supabase Auth signup if connected
          if (supaClient && supaStatus.connected && supaClient.auth && supaClient.auth.signUp) {
            try {
              await supaClient.auth.signUp({ email, password, options: { data: { full_name: name } } });
            } catch (err) {
              // continue smoothly with local registry
            }
          }

          const newAcc = {
            id: 'acc-' + Date.now(),
            name,
            email,
            password,
            role: null,
            createdAt: new Date().toISOString()
          };
          state.accounts.push(newAcc);
          const savedToSupabase = await syncAccountUpsert(newAcc);
          state.pendingSignup = { name, email, savedToSupabase };
          state.authStep = 'confirmed';
          saveState();
          showToast('Account created successfully!');
          renderAll();
        });
      }

      function renderConfirmedScreen(root) {
        const info = state.pendingSignup || { name: 'User', email: '' };
        root.innerHTML = `
          <div class="flex flex-col items-center justify-center py-2 px-2 fade-in">
            ${renderAuthBrandHeader()}
            <div class="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 text-center">
              <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <i data-lucide="check-circle-2" class="w-9 h-9"></i>
              </div>
              <h1 class="text-xl sm:text-2xl font-bold text-slate-900">Account Created!</h1>
              <p class="text-sm text-slate-600 mt-2">
                Welcome to GradeFlow, <strong>${escapeHtml(info.name)}</strong>. Your account
                ${info.email ? `(<span class="font-semibold text-slate-800">${escapeHtml(info.email)}</span>)` : ''}
                has been confirmed and is ready to use.
              </p>


              <div class="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 text-left space-y-1">
                <div class="font-bold text-slate-800">Next steps:</div>
                <div>1. Log in with your email and password.</div>
                <div>2. Choose whether you are a <strong>Teacher</strong> or a <strong>Student</strong>.</div>
                <div>3. Access your personalized dashboard.</div>
              </div>

              <button type="button" id="continueToLoginBtn" class="mt-6 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition">
                <span>Continue to Log In</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        `;

        document.getElementById('continueToLoginBtn').addEventListener('click', () => {
          state.authStep = 'login';
          saveState();
          renderAll();
        });
      }

      function renderLoginScreen(root) {
        const prefillEmail = state.pendingSignup ? state.pendingSignup.email : '';
        root.innerHTML = `
          <div class="flex flex-col items-center justify-center py-2 px-2 fade-in">
            ${renderAuthBrandHeader()}
            <div class="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
              <h1 class="text-xl font-bold text-slate-900">Log in to GradeFlow</h1>
              <p class="text-xs sm:text-sm text-slate-500 mt-1">Enter your account credentials to continue to role selection.</p>

              <form id="loginForm" class="mt-5 space-y-3.5">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input id="liEmail" type="email" required value="${escapeHtml(prefillEmail)}" placeholder="you@example.com"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Password *</label>
                  <input id="liPassword" type="password" required placeholder="Enter your password"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div id="liError" class="hidden text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"></div>
                <button type="submit" class="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition">
                  <i data-lucide="log-in" class="w-4 h-4"></i> Log In
                </button>
              </form>

              <div class="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1.5">
                <div class="font-bold text-slate-700">Quick Demo Credentials:</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" id="fillDemoTeacherBtn" class="px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold border border-brand-200 transition">Fill Teacher Demo</button>
                  <button type="button" id="fillDemoStudentBtn" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold border border-emerald-200 transition">Fill Student Demo</button>
                </div>
                <div class="text-slate-500">Password for both demos: <code class="bg-white px-1 py-0.5 rounded border border-slate-200">password123</code></div>
              </div>

              <div class="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
                Don't have an account yet?
                <button type="button" id="goToSignupFromLogin" class="font-bold text-brand-600 hover:text-brand-800 ml-1">Sign Up</button>
              </div>
            </div>
          </div>
        `;

        document.getElementById('fillDemoTeacherBtn').addEventListener('click', () => {
          document.getElementById('liEmail').value = 'teacher@gradeflow.edu';
          document.getElementById('liPassword').value = 'password123';
        });
        document.getElementById('fillDemoStudentBtn').addEventListener('click', () => {
          document.getElementById('liEmail').value = 'student@gradeflow.edu';
          document.getElementById('liPassword').value = 'password123';
        });
        document.getElementById('goToSignupFromLogin').addEventListener('click', () => {
          state.authStep = 'signup';
          saveState();
          renderAll();
        });

        document.getElementById('loginForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const email = document.getElementById('liEmail').value.trim().toLowerCase();
          const password = document.getElementById('liPassword').value;
          const errBox = document.getElementById('liError');

          let found = (state.accounts || []).find(a => a.email.toLowerCase() === email && a.password === password);
          if (!found && supaClient && supaStatus.connected) {
            try {
              const { data: row, error } = await supaClient
                .from('user_accounts')
                .select('*')
                .eq('email', email)
                .maybeSingle();
              if (!error && row && row.password === password) {
                found = mapRowToAccount(row);
                state.accounts.push(found);
              }
            } catch (err) { /* ignore lookup error */ }
          }
          if (!found) {
            errBox.textContent = 'Invalid email or password. Please check your credentials or sign up first.';
            errBox.classList.remove('hidden');
            return;
          }

          state.currentUser = { name: found.name, email: found.email };
          state.pendingSignup = null;
          state.authStep = 'role_select';
          saveState();
          showToast(`Welcome back, ${found.name}! Now choose your role.`);
          renderAll();
        });
      }

      function renderRoleSelectScreen(root) {
        const user = state.currentUser || { name: 'User', email: '' };
        root.innerHTML = `
          <div class="flex flex-col items-center justify-center py-2 px-2 fade-in">
            ${renderAuthBrandHeader()}
            <div class="w-full max-w-2xl text-center mb-6">
              <h1 class="text-2xl font-bold text-slate-900">Choose your role</h1>
              <p class="text-sm text-slate-600 mt-1">Signed in as <strong>${escapeHtml(user.name)}</strong> (${escapeHtml(user.email)}). Select how you want to continue.</p>
            </div>

            <div class="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-5">
              <!-- Teacher Card -->
              <button type="button" id="selectTeacherRoleCard"
                class="text-left group bg-white rounded-2xl border-2 border-slate-200 hover:border-brand-600 p-6 shadow-xs hover:shadow-md transition flex flex-col">
                <div class="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white flex items-center justify-center transition mb-4">
                  <i data-lucide="presentation" class="w-6 h-6"></i>
                </div>
                <div class="text-lg font-bold text-slate-900">Teacher</div>
                <p class="text-xs sm:text-sm text-slate-500 mt-1.5 flex-1">Upload quizzes with solution keys, create assignments and project rubrics, inspect plagiarism flags, and manage the Gradebook.</p>
                <div class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600">
                  <span>Enter Teacher Studio</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </div>
              </button>

              <!-- Student Card -->
              <button type="button" id="selectStudentRoleCard"
                class="text-left group bg-white rounded-2xl border-2 border-slate-200 hover:border-emerald-600 p-6 shadow-xs hover:shadow-md transition flex flex-col">
                <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition mb-4">
                  <i data-lucide="user-check" class="w-6 h-6"></i>
                </div>
                <div class="text-lg font-bold text-slate-900">Student</div>
                <p class="text-xs sm:text-sm text-slate-500 mt-1.5 flex-1">Take quizzes, upload assignments and projects, receive instant rubric-based grades, originality checks, and teacher feedback.</p>
                <div class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600">
                  <span>Enter Student Portal</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </div>
              </button>
            </div>

            <button type="button" id="roleBackToLoginBtn" class="mt-6 text-xs font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1">
              <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Sign out and use another account
            </button>
          </div>
        `;

        document.getElementById('selectTeacherRoleCard').addEventListener('click', async () => {
          state.role = 'teacher';
          state.activeTeacher = { name: user.name, email: user.email };
          state.teacherTab = 'dashboard';
          state.authStep = 'home';
          await updateAccountRoleInSupabase(user.email, 'teacher');
          saveState();
          renderAll();
        });

        document.getElementById('selectStudentRoleCard').addEventListener('click', async () => {
          state.role = 'student';
          if (user.name && !state.students.includes(user.name)) {
            state.students.push(user.name);
          }
          state.activeStudent = user.name || state.activeStudent;
          state.studentTab = 'portal';
          state.authStep = 'home';
          await updateAccountRoleInSupabase(user.email, 'student');
          saveState();
          renderAll();
        });

        document.getElementById('roleBackToLoginBtn').addEventListener('click', () => {
          state.currentUser = null;
          state.authStep = 'login';
          saveState();
          renderAll();
        });
      }

      // ============================================================
      // MAIN RENDER ORCHESTRATOR
      // ============================================================
      function renderAll() {
        const header = document.getElementById('appHeader');
        const root = document.getElementById('appRoot');
        const step = state.authStep || 'signup';

        if (step !== 'home') {
          if (header) header.classList.add('hidden');
          if (step === 'signup') renderSignupScreen(root);
          else if (step === 'confirmed') renderConfirmedScreen(root);
          else if (step === 'login') renderLoginScreen(root);
          else renderRoleSelectScreen(root);
          root.querySelectorAll('[data-auth-supabase-btn]').forEach(btn => {
            btn.addEventListener('click', openSupabaseModal);
          });
          if (window.lucide) lucide.createIcons();
          return;
        }

        if (header) header.classList.remove('hidden');
        renderHeader();
        if (state.role === 'teacher') {
          if (state.teacherTab === 'dashboard') renderTeacherDashboard(root);
          else if (state.teacherTab === 'create') renderTeacherCreate(root);
          else if (state.teacherTab === 'assessments') renderTeacherAssessments(root);
          else renderTeacherSubmissions(root);
        } else {
          if (state.studentTab === 'portal') renderStudentPortal(root);
          else renderStudentGrades(root);
        }
        if (window.lucide) lucide.createIcons();
      }

      // Global Listeners
      document.getElementById('roleTeacherBtn').addEventListener('click', () => {
        state.role = 'teacher';
        saveState();
        renderAll();
      });
      document.getElementById('roleStudentBtn').addEventListener('click', () => {
        state.role = 'student';
        saveState();
        renderAll();
      });
      document.getElementById('activeStudentSelect').addEventListener('change', (e) => {
        state.activeStudent = e.target.value;
        saveState();
        renderAll();
      });
      document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
      document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target.id === 'modalOverlay') closeModal();
      });
      document.getElementById('resetDemoBtn').addEventListener('click', () => {
        openModal(
          'Reset Demo Data',
          '<p class="text-sm text-slate-600">Restore the default sample quizzes, assignments, projects, and student submissions? Any custom changes you made will be cleared.</p>',
          `
            <button type="button" id="cancelResetBtn" class="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700">Cancel</button>
            <button type="button" id="confirmResetBtn" class="px-4 py-2 rounded-lg text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white">Reset Data</button>
          `,
          'max-w-md'
        );
        document.getElementById('cancelResetBtn').addEventListener('click', closeModal);
        document.getElementById('confirmResetBtn').addEventListener('click', () => {
          state = createSeedData();
          createDraft = makeEmptyDraft('assignment');
          saveState();
          closeModal();
          showToast('Demo data restored.');
          renderAll();
        });
      });

      document.getElementById('identityBtn').addEventListener('click', () => {
        state.authStep = 'role_select';
        saveState();
        renderAll();
      });
      document.getElementById('signOutBtn').addEventListener('click', () => {
        state.currentUser = null;
        state.authStep = 'login';
        saveState();
        showToast('Signed out.');
        renderAll();
      });
      document.getElementById('supabaseBtn').addEventListener('click', openSupabaseModal);

      // Boot
      renderAll();
      const savedSupa = loadSupabaseConfig();
      connectSupabase(savedSupa.url, savedSupa.anonKey, true);
      setInterval(() => {
        if (!supaStatus.connected) {
          const cfg = loadSupabaseConfig();
          connectSupabase(cfg.url, cfg.anonKey, true);
        }
      }, 15000);
    })();
