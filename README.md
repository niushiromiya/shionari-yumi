<div align="center">

# 汐鳴り弓

### Shionari Yumi: An Archive of Narumi Gen

<img src="docs/narumi.png" alt="Illustration of Narumi Gen in a school uniform, holding a paper bag under a bright moon and a starry sky" width="420">

<br>

_Amid waves that never come to rest,_<br>
_the moon sinks like a drawn bow._

**[📦 Open the package](https://niushiromiya.github.io/shionari-yumi/)**

</div>

---

## 🌗 Happy birthday, Narumi Gen

> To my favorite scoundrel, the strongest captain and the worst with money:
>
> You look yourself up online all the time, so here's one more result. This time, someone drew you, printed you on a postcard, and built you a little place on the internet.
>
> Happy birthday. May you be loved a little more every year, and may your wallet survive at least one Yamazon sale.
>
> **28 December 2026**<br>
> With love, Niu

## 📦 What is this?

A small web archive about Narumi Gen, the captain of the First Division in _Kaiju No. 8_. It began as the hidden half of a birthday postcard: scan the illustration, and the package opens.

Inside, a menu of moon phases leads to four decks of cards and one suspicious order:

|     | Menu          | What's inside                      |
| --- | ------------- | ---------------------------------- |
| 🌑  | **Aksara**    | The kanji in his name              |
| 🌒  | **Trivia**    | Wordplay, half-moons, and the sea  |
| 🌓  | **Tentang**   | How the site got its name          |
| 🌔  | **Simbol**    | His birth flowers, star, and color |
| 🌕  | **Pesananmu** | Your order (don't ask who paid)    |

### Why "Shionari Yumi"?

**汐鳴り** (_shionari_) is the roar of the tide, and **弓** (_yumi_) is a bow. Set them beside his name, **鳴海弦**, and the two begin to echo each other: both contain 鳴, both evoke the sea, and 弦 has a 弓 hidden inside it.

## 🔍 How to open it

**If you have the postcard**

1. Scan the QR code on the back, or visit [the site](https://niushiromiya.github.io/shionari-yumi/) on your phone.
2. Wait for the package to arrive, then tap **Mulai pindai** (_Start scanning_) and allow the camera.
3. Point the camera at the illustration. Once it's recognized, open the archive.

**If you don't have the postcard**

1. Save the illustration at the top of this page.
2. Visit [the site](https://niushiromiya.github.io/shionari-yumi/) and tap **Unggah gambar ilustrasi** (_Upload the illustration_).
3. Choose the picture, then open the archive.

In a hurry? Tap **Buka arsip tanpa memindai** (_Open the archive without scanning_) and skip straight to it.

Recognition runs entirely in your browser. Nothing is recorded, uploaded, or stored.

## 🌏 A note on language

The archive is written in **Indonesian**, with Japanese quotes left in the original.

If you'd like to read it in English, message me on X at [@u4638_niu](https://x.com/u4638_niu). Questions, corrections, and screaming about Narumi are welcome too.

---

## 🛠️ For the curious

Built with React 19, TypeScript, Vite, React Router, CSS Modules, and [MindAR](https://github.com/hiukim/mind-ar-js) for image recognition. It's a static site hosted on GitHub Pages, with no backend.

<details>
<summary><b>Run it locally</b></summary>

<br>

Requires Node 24 or newer.

```sh
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`. Camera access needs a secure context: `localhost` works for development, but the deployed site must be served over HTTPS.

| Command                | Description                     |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Start the dev server            |
| `npm run build`        | Type-check and build to `dist`  |
| `npm run preview`      | Preview the production build    |
| `npm run lint`         | Lint with oxlint, warnings fail |
| `npm run typecheck`    | Type-check with `tsc -b`        |
| `npm test`             | Run the tests once              |
| `npm run format`       | Format with Prettier            |
| `npm run format:check` | Check formatting                |

</details>

<details>
<summary><b>Configuration</b></summary>

<br>

Copy `.env.example` to `.env.local` to override these.

| Variable         | Description                                                         |
| ---------------- | ------------------------------------------------------------------- |
| `VITE_BASE_PATH` | Sub-path the site is served from, `/` by default                    |
| `VITE_OPENS_AT`  | Unlock time for testing the countdown; leave it empty in production |

Every page was locked until 28 December 2026, 00.00 WIB. The countdown follows the visitor's device clock. It is a surprise, not access control: the archive content ships in the bundle.

</details>

<details>
<summary><b>Routes and structure</b></summary>

<br>

| Route      | Purpose                                     |
| ---------- | ------------------------------------------- |
| `/`        | Redirects to `/scan`                        |
| `/scan`    | Camera scanner that recognizes the postcard |
| `/archive` | Card-based trivia archive                   |
| `/order`   | Order page                                  |

Unknown paths redirect to `/scan`. Animations are skipped or reduced when the visitor asks for reduced motion.

```
src/
  common/constants/<kebab-name>/   One enum per folder
  common/models/<kebab-name>/      Shared types
  components/
    atoms|molecules|organisms|templates|pages/<kebab-name>/
      index.tsx          UI only
      action.ts(x)       Logic and list rendering, added when needed
      styles.module.css  Styles of that component only
  data/<kebab-name>/     Site copy and archive content
  services/              Data access used by the pages
  utils/<kebab-name>/    Pure functions
tests/                   Mirrors src/
public/targets/          Compiled MindAR image target
public/assets/           Images
```

Imports use the `@/` alias for `src/` and `@tests/` for `tests/`. Components only import from the levels below them (atoms, molecules, organisms, templates, pages), never from above.

</details>

<details>
<summary><b>Deployment</b></summary>

<br>

`.github/workflows/ci.yml` checks pull requests. Work lands on `develop`, and `develop` is merged into `main` with a merge commit to release.

`.github/workflows/deploy.yml` deploys to GitHub Pages on every push to `main`. The build runs with `VITE_BASE_PATH=/shionari-yumi/`, and the router uses `import.meta.env.BASE_URL` as its basename. Use `VITE_BASE_PATH=/` for a custom domain (see `.env.example`).

GitHub Pages has no rewrites, so the workflow copies `index.html` to `404.html`. Paths such as `/scan` and `/archive` open the app shell directly, and the server answers them with a 404 status.

In the repository settings, Pages must use **GitHub Actions** as its source.

</details>

## 💌 Credits

Illustration, writing, and code by [Niu](https://x.com/u4638_niu). Feel free to save the illustration to open the archive, but please don't repost it.

This is an unofficial fan work. _Kaiju No. 8_ and Narumi Gen belong to Naoya Matsumoto and Shueisha.

<div align="center">

<br>

**鳴海隊長、お誕生日おめでとうございます。**

🌗

</div>
