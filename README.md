# From Recife to the World

A Foundations of Digital Media project by Giullia Santos. The site connects Recife’s digital culture with the people and places behind it, using Passinho do Jamal as its central case study.

## Project files

| Path | Purpose |
| --- | --- |
| `index.html`, `about.html`, `culture.html`, `case-study.html`, `resources.html` | Five independent pages with shared navigation |
| `assets/css/styles.css` | Pernambuco palette, typography, responsive layout, focus and motion rules |
| `assets/js/main.js` | Mobile menu enhancement. Navigation remains available without JavaScript. |
| `assets/images/` | Optimized artwork, photographs, and video posters. The original SVGs remain at the root. |
| `assets/videos/` | Six supplied portrait MP4s used by the local players. |
| `assets/fonts/lovelo-black.otf` | Unmodified Lovelo Black font supplied with a license allowing web embedding |
| `media-sources.md` | Image and video credit register, source URLs, permission basis, and verification status |
| `.nojekyll` | Plain static hosting on GitHub Pages |

Display headings and the wordmark use Lovelo Black with Arial Black as a fallback. Body text and controls use Arial. Local preview needs Python 3 and a browser.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` from the same machine.

## Academic design checklist

### Eight principles

- [x] **Balance** pairs the Home mission with a landscape photograph and the About biography with the map.
- [x] **Contrast** uses white on blue, charcoal on white and yellow, and underlined prose links.
- [x] **Emphasis** gives the Home mission and primary case-study action distinct placement.
- [x] **Movement** guides readers from local context to analysis and linked sources.
- [x] **Rhythm** repeats section spacing, heading sizes, and reading widths.
- [x] **Hierarchy** uses one H1 per page, nested section headings, and distinct caption styles.
- [x] **White space** separates reading sections and gives photos and figures room.
- [x] **Unity** repeats navigation, palette, typography, and footer across all five pages.

### Seven web design elements

- [x] Header with a home link, primary navigation, and current-page state.
- [x] Footer with authorship, course, navigation, and a source link.
- [x] Pernambuco flag color scheme with distinct accent roles.
- [x] Lovelo Black display type and Arial body type.
- [x] White and subtle neutral background surfaces with readable contrast.
- [x] Supplied imagery with visible credits, meaningful alternatives, and decorative exceptions.
- [x] Brief interaction transitions that respect reduced-motion preferences.

### Modules 6–9

| Module | Where it appears |
| --- | --- |
| 6 | Culture and Case Study discuss access, identity, representation, and recognition. |
| 7 | Culture discusses participatory practices and connects text, illustrations, and clip links. |
| 8 | Resources annotates selected sources. Case Study considers platform circulation, attribution, and representation. |
| 9 | Culture and Case Study discuss future AI and immersive media possibilities and their risks. |

## Local verification

| Check | Result |
| --- | --- |
| Responsive layout and font | All five pages passed at 320, 375, 768, 1024, and 1440 px in Chromium. Lovelo Black loaded and images decoded. No horizontal overflow was detected. |
| Project subpath | All five pages loaded under a repository-style subpath. Fourteen distinct internal destinations passed, including the citation fragments. |
| Keyboard and accessibility | Skip link, visible focus, menu controls, Escape focus return, current-page state, reduced motion, and mobile navigation with JavaScript disabled passed. Chromium’s accessibility tree exposed the named links and main landmarks. A dedicated screen-reader session remains untested. |
| Zoom and text resizing | All pages passed a 200% zoom-equivalent layout check using a 720 CSS px viewport at device scale 2 and a separate 200% text-size check. Browser-menu zoom remains untested. |
| Contrast | White on primary blue was 7.08:1. Blue on the neutral background was 6.60:1. Charcoal on yellow was 9.10:1. Caption text on the neutral background was 6.91:1. |
| Runtime | No JavaScript or console errors were observed in the browser run. No third-party requests were made during page load. |
| Source links and media | The nine external URLs on the site match the guide. The cloud proxy returned CONNECT 403 for the reporting, W3C, and TikTok destinations. Destination status and live playback remain unverified. All six supplied attachments decoded locally with FFmpeg. |

## Publishing after approval

1. Review the proposed changes and confirm image permissions in the Canva project records.
2. Check the supplied external links in a signed-out browser. Confirm the TikTok destinations, uploader credits, and playback. Check all six MP4 players and their original TikTok fallback links.
3. Once the intended branch contains the approved changes, open the repository’s **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose the approved branch and **/ (root)**, and save.
4. When GitHub Pages reports the build complete, open the URL it provides. Check the five pages, relative assets, citations, and media links at that project URL.

The academic brief and reflection are outside the site files.
