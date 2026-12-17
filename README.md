# pre-python-s5 — presentation environment

Minimal Next.js App Router, React and TypeScript setup with a single 10.css style-test page.

## Run

Requires Node.js 20.9+ and npm (Node.js 22 LTS recommended).

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The test button is intentionally inert; hover and keyboard focus demonstrate the library's styles.

```sh
npm run lint
npm run typecheck # after Next.js has generated types via dev or build
npm run build
npm start
```

## Structure

- `app/`: root layout, global layout styles and the test page.
- `components/`: reserved for future reusable components.
- `content/`: reserved for future slide content.
- `public/assets/`: local assets, including vendored 10.css and its MIT license.

## Local 10.css

The unmodified stylesheet and license were downloaded from
[apersonwhomakesstuff/10.css](https://github.com/apersonwhomakesstuff/10.css),
commit `baecccdaccd87647624a5d760ca79f896c8bbe3c` (root `10.css` and `LICENSE`).
The stylesheet is imported globally in `app/layout.tsx`; the body carries the required `xp win10` classes.

Its only `url()` asset is an embedded SVG data URI. It has no external imports or font downloads; system fonts are used. No separate referenced assets need downloading. After installing dependencies, the page can build and run locally without internet access; this is not a service-worker/offline-cache setup.
