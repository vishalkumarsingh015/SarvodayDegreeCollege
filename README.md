SARVODAY DEGREE COLLEGE - PERMANENT HTML NO-OVERWRITE FIX

1. In your local project F:\SarvodayDegreeCollege, stop the local server
   (Ctrl+C) if running.
2. Back up your complete project before changing anything.
3. Back up the existing src/build.mjs as src/build-generator.mjs.bak.
   Do not run that old generator unless you intentionally want to regenerate
   and overwrite the HTML pages.
4. Copy ONLY the src/build.mjs from this ZIP into the existing project.
   Do not delete or replace the dist directory. It contains all your pages,
   assets, stylesheet and browser scripts.
5. Edit any page directly, e.g. dist/the-founder/index.html.
6. Run npm.cmd run build (it now validates files without regenerating them).
7. Run npm.cmd run dev to preview. Visit your normal localhost URL.
8. Commit your HTML modifications and the new src/build.mjs and push main.
   Existing GitHub Actions should deploy the committed dist files and patch
   the Pages URLs in its runner copy, without changing your local source.

After this change:
- dist/ is the editable static website source and MUST stay tracked in Git.
- src/data.mjs no longer automatically generates page content; make changes
  directly in HTML. Shared header/footer and search entries may need manual
  updates on multiple pages. 
- This fix cannot restore edits already overwritten by the previous generator.
- The current local HTML, CSS, JS and images remain intact.
- No package.json or workflow replacement is needed if you use the previously
  provided package.json and GitHub Pages workflow.
