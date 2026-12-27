# Prism Canvas (work in progress)

A browser whiteboard built with plain HTML, CSS and JavaScript. No runtime libraries, $0 cost.
Built with significant AI help (code and documentation).

## Run
    npx serve
Open the localhost address in Chrome. Tests: `node --test`

## Architecture
    input (main.js) -> CRDT document (crdt.js) -> BroadcastChannel -> other tabs
                          |                 |
              IndexedDB (storage.js)   render-worker.js (OffscreenCanvas)

## Features
Frames, rectangles, ellipses, text, arrows; pan and zoom; multi-select; resize; layer order;
undo of own changes; multi-tab sync and cursors; saving; offline use; two colour variables;
light and dark modes; HTML/CSS export with preview; keyboard controls.

## Status against the PRD (P0)
| Requirement | Status | Still missing |
|---|---|---|
| FR-01 Starter Workspace | Partial | About 150 nodes, tokens, brands, timing test |
| FR-02 Camera | Partial | DOMMatrix, space-drag, zoom to fit |
| FR-03 Render worker | Partial | Quadtree culling, 60 fps evidence |
| FR-04 Tools | Partial | Drag to create, Move and Hand tools |
| FR-05 Selection | Partial | Marquee, 8 handles |
| FR-06 Smart guides | Partial | Distance labels |
| FR-07 Layer tree | Partial | Nesting, rename, hide, lock, drag reorder |
| FR-08 Undo/redo | Partial | Needs full testing |
| FR-09 CRDT | Partial | Hybrid logical clock, fuzz test |
| FR-10 Sync | Partial | Send only changes, late-join messages, latency test |
| FR-11 Presence | Partial | Selection outlines, names, timeout |
| FR-12 Variables editor | Partial | Three token tiers |
| FR-13 Modes | Partial | High contrast, view transition |
| FR-14 Bindings | Partial | Only fill colour |
| FR-15, FR-16 Token import/export | Partial | Aliases, other token types, import report |
| FR-17, FR-18 Code layer | Partial | Semantic HTML, tabs, copy, download, golden tests |
| FR-19 Persistence | Partial | OPFS snapshots, op log |
| FR-20 Version history | Partial | Preview, rename, delete, automatic versions |
| FR-21 Offline | Partial | Manifest, full testing |
| FR-22 Anchored toolbar and menus | Partial | Selection toolbar, CSS anchor positioning, command palette |
| FR-23 Keyboard | Partial | Full journey, screen reader test |
| FR-24 Worker recovery | Partial | Main-thread fallback drawing |
| FR-25 Stress tool | Partial | 5,000 nodes, performance evidence |

## Other missing deliverables
GitHub Pages site, ADRs, performance and accessibility reports, weekly updates,
Playwright tests, exported samples and the recorded walkthrough.
