# Merge-conflict exercise

Objective: practise resolving a conflict in a shared repository.

1. Member A: `git checkout -b feature/edit-tagline develop`, change the hero tagline in `index.html`, commit, push, open PR.
2. Member B: from `develop`, `git checkout -b feature/edit-tagline-b`, change the SAME line differently, commit, push, open PR.
3. Merge A's PR first. B's PR now shows a conflict.
4. Member B: `git checkout feature/edit-tagline-b && git pull origin develop`.
5. Open `index.html`, find `<<<<<<<`, `=======`, `>>>>>>>`, keep the wanted text, delete markers.
6. `git add index.html && git commit -m "fix: resolve tagline conflict"`, push, merge the PR.
7. Take screenshots for the report.
