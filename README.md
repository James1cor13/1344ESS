# 1344ESS

## Property information website

The static website is in `site/`. No build step or external dependencies are required.

Run `python3 -m http.server 3000 --directory site` from the repository root and visit http://localhost:3000/.

## Updates

- Edit the sections in `site/index.html`. Keep source qualifications next to figures. Use the original drawings to check dimension changes.
- Put photographs or plans in `site/assets/`. Copy a figure including its link, intrinsic width and height, alt text, accessible link label and source caption. The viewer automatically handles linked figures.
- Replace downloadable documents in `site/packets/` and update the download links if filenames change. The packets are independent of the HTML page.
- Styles and print rules are in `site/style.css`. Navigation highlighting and the full-screen viewer are in `site/viewer.js`.
- Before release, test the navigation and downloads, enlarge each image, check phone and desktop widths, and review print preview on US Letter paper.

## Deployment after approval

Publish only the contents of `site/` to a static host. For GitHub Pages, use a Pages workflow that uploads `site/` as the artifact. All local URLs are relative and work under the repository subpath. Keep the handoff ZIP, original phone screenshots and research notes outside the published directory. This repository is public, so pushing a review branch also makes its contents public.
