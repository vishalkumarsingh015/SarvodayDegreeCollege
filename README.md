# Sarvoday Degree College, Birhara
A responsive, dependency-free, static multi-page website using HTML, CSS and JavaScript with Node.js for generating the shared pages. The original logo and published college photographs were supplied by the client or obtained from the existing public website.

## Local development (Node.js 18+)
1. Open the project directory.
2. Run `npm run dev`.
3. Open http://localhost:4173.
4. Edit `src/data.mjs` for institutional data and `src/build.mjs` for templates. Styles and interaction code are `dist/styles.css` and `dist/app.js`.
5. Run `npm run build` to regenerate all 33 HTML pages.

## Deployment
The `dist/` directory is the complete static site, including assets. Serve it with directory index support (index.html). Hosting configuration in `.openai/hosting.json` belongs to the ChatGPT Site; it is not needed for a separate normal static web host.

## Content and functionality
- Existing public source: https://sdcbirhara.com/
- Affiliation, leadership, B.A./B.Sc. programmes, faculty, syllabus documents, admission information, contact and events were based on the public source.
- Missing scholarship, principal message, placement and counselling content is marked as not yet published; no details were invented.
- Admission checklist is saved on the visitor's device. The contact form prepares an email or WhatsApp draft; there is no submission database.
- Syllabus and merit list documents link to the original published URLs. Current admission deadlines and external resources must be confirmed with the institution.
- The site does not replace the existing public domain; any domain change or public launch should be separately approved and configured.

## Windows / VS Code
Open the extracted `SarvodayDegreeCollege` folder in VS Code, then select Terminal → New Terminal.
Run `node -v`, followed by `npm run dev`. Open the URL printed in your terminal or use http://localhost:4173.
If PowerShell blocks npm.ps1, use `npm.cmd run dev` or choose Command Prompt as the terminal profile.
There are no third-party npm dependencies to install. Keep the dist/assets folder with the project.
