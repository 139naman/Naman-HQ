# Naman.hq
Open index.html in a browser. No build or dependencies required.

This repository contains the public portfolio. The editor instructions below apply to the local authoring copy. The editor and original video masters stay local. When publishing new media, add the files referenced by the site to the allowlist in `.gitignore` before committing.

The landing page uses index.html and base.css. sky.js draws the landscape and updates the IST clock. progress.html redirects older links.

## Edit the portfolio without code

1. Open **editor.html** directly from this folder in desktop Chrome or Edge. The editor is local only. If you use a development server to view the site, still open the editor from File Explorer.
2. Choose a section in the sidebar. Add, edit, reorder or delete an entry. Switching sections keeps your unsaved edits. Discard cancels all edits made since the last save.
3. Click **Save changes** or press **Ctrl+S**. Choose the Naman-HQ folder containing editor.html when prompted and allow changes to that folder. The browser may ask again after you reopen the editor.
4. Click **View saved page** or refresh a portfolio tab. Edits are stored in content.js. They persist across browsers and do not update a hosted copy automatically.

### What goes where

- **Filmstrip** controls the moving images under the video editing banner. Pick a thumbnail and choose a JPG, PNG or WebP photo, or select an original frame. Use the arrows to reorder, then save. A wide 2:1 image works best. Deleting every frame hides the strip. Keep film.css and media/frames.png for the original artwork and silent comparisons.

- **Profile** controls the HQ bio and page introductions. Edit the education summary and status here separately from the detailed timeline. The college name in the bio becomes a link if it matches the College name field.
- **Software** contains education, internships, projects, skills and apps. The first project and skill are highlighted. Empty apps show Coming soon. The downloadable résumé is still a separate PDF.
- **Notes** supports Personal, Editing and Tech. New notes appear first. Use blank lines for paragraphs and start a paragraph with "> " for a quote. Existing note links survive title edits.
- **Video samples** accepts MP4 or WebM pairs. For broad playback support, use H.264 MP4 with AAC audio and match the framing, start point and length. The shorter clip sets playback duration. The editor copies the selected files to media when you save. Clearing both clips restores a silent concept preview. These previews and the filmstrip use media/frames.png.
- **Packages** controls the starting prices, inclusions and names in the email links.

### Backups and publishing

Use **Saving, backups and publishing** in the editor to download a JSON snapshot of saved content or load one for review. Save after loading to apply a restoration. Keep separate copies of media and the résumé. Old clips are left on disk when you remove or replace them.

To publish, include the public HTML, CSS and JavaScript files (including content.js, portfolio.js and music.js), the résumé and the media you want public. Keep editor.html, editor.css, editor.js, old unused clips and backups out of the upload. Every saved entry is public site content, so keep private drafts elsewhere.
