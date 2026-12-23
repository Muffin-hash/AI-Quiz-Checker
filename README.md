# GradeFlow

A browser-based assessment platform for quizzes, assignments and projects, with rubric-based auto-grading and similarity checks. Built with plain HTML, CSS and JavaScript, with no build step.

## Features

**Teachers**
- Create quizzes (multiple choice and short answer), assignments and projects
- Define solution keys, rubric criteria, keywords and grading strictness
- View class averages, recent submissions and plagiarism flags
- Review submissions, override scores and leave comments
- Export the gradebook as CSV

**Students**
- Take quizzes and submit written work, files or project links
- Get an instant score with a breakdown for each question or criterion
- See teacher feedback and originality results

## How grading works

- **Multiple choice:** the selected option is compared with the answer key.
- **Short answers, assignments and projects:** the text is checked for the expected keywords. Length, attached files and the strictness setting can add to the score.
- **Similarity:** submissions are compared with other students' work and the teacher's reference text, using word trigram overlap and cosine similarity.

Grading is keyword matching, not AI. It does not judge whether an answer is correct in meaning, so teachers should review scores before treating them as final.

## Tech stack

- HTML, CSS, JavaScript
- [Tailwind CSS](https://tailwindcss.com/) (Play CDN)
- [Lucide](https://lucide.dev/) icons
- [Chart.js](https://www.chartjs.org/)
- [Supabase](https://supabase.com/) for the database
- `localStorage` for saving state in the browser

## Project structure

```
├── index.html   # Page layout and library imports
├── styles.css   # Custom styles
└── script.js    # App logic, grading, sample data and database sync
```

## Getting started

1. Clone or download this repository.
2. Set up Supabase (see below).
3. Start a local server in the project folder:
   ```bash
   python3 -m http.server 8000
   ```
4. Open `http://localhost:8000`.

An internet connection is needed to load the libraries.

### Supabase setup

1. Create a Supabase project.
2. In the SQL Editor, run the SQL stored in `SUPABASE_SCHEMA_SQL` in `script.js`.
3. In `script.js`, replace the `url` and `anonKey` values in `DEFAULT_SUPABASE_CONFIG` with your own.

Without a working connection, data stays in your browser's `localStorage`.

### Demo accounts

| Account | Email | Password |
| --- | --- | --- |
| Teacher demo | `teacher@gradeflow.edu` | `password123` |
| Student demo | `student@gradeflow.edu` | `password123` |

Both accounts can choose either role after logging in.

## Security warning

This is a demo and is **not safe for real student data**:

- Passwords are stored as plain text.
- The database policies allow anyone with the public key to read, change and delete all records.
- Roles are not enforced, so any user can act as a teacher.

Before real use, move logins to Supabase Auth, remove the password column and add row-level security rules for each user and role.
