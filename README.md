<div align="center">

<a href="https://bigo47025.github.io/market-day-checklist/"><img src="docs/hero.png" alt="Market Day Checklist screenshot" width="100%"></a>

# Market Day Checklist

**A booth checklist for markets and fairs, from packing to teardown, with weather extras.**

<a href="https://bigo47025.github.io/market-day-checklist/"><img alt="Live demo" src="https://img.shields.io/badge/Live_demo-open-65a30d?style=for-the-badge&logo=githubpages&logoColor=white"></a>
<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
<img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
<img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white">
<a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-3fb950?style=for-the-badge"></a>

### [Open the live app →](https://bigo47025.github.io/market-day-checklist/)

</div>

**Pack it, set it up, sell, pack it back.** A booth checklist for vendors at farmers markets, craft fairs, holiday markets and pop-ups.

| Your market days | Start from a template | Check it off | Weather add-ons |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/home.png" width="200" alt="List of two market days with progress"> | <img src="docs/screenshots/new.png" width="200" alt="New market day form with five templates"> | <img src="docs/screenshots/checklist.png" width="200" alt="Holiday market checklist with progress ring"> | <img src="docs/screenshots/weather.png" width="200" alt="Weather buttons and forecast notes"> |

## Features

- **Five templates**: outdoor farmers market, indoor craft fair, holiday market, packaged food booth, and pop-up at a shop
- **Three phases**: **Pack** (night before), **Set up** (at the booth) and **Teardown** (end of day), each grouped by category: booth and shelter, display, product, sales and payments, paperwork, comfort, cleanup
- **Check items off** with big tap targets and watch the progress ring fill
- **Add your own items** to any category, or remove ones you never need
- **Weather add-ons**: tap Rain, Wind, Heat or Cold to add matching items (side walls, extra weights, a battery fan, hand warmers). Tap again to take them back out.
- **Forecast notes** for each market day
- **Reset checks** for next week, or **copy for next market** with the date moved a week ahead
- **Print** a two-column checklist with checkboxes
- Keep as many market days as you like, sorted by date

## Privacy

Everything stays in your browser's local storage. No account, no server, no tracking.

## Tech

- JavaScript
- HTML
- CSS
- No build step, no framework, no server: static files on GitHub Pages

## Run locally

```sh
git clone https://github.com/Bigo47025/market-day-checklist.git
cd market-day-checklist
```

No build step and no packages.

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

## Project structure

```text
market-day-checklist/
├── assets/
│   ├── css/  # styles
│   │   └── styles.css  # The page and print styles
│   ├── img/  # icons and images
│   │   └── icon.svg  # Icon and MIT license
│   └── js/  # app code
│       ├── app.js  # Market days, phases, check-off, custom items, weather, reset, copy…
│       └── templates.js  # The five starter checklists and the weather add-ons
├── docs/
│   ├── screenshots/  # screenshots used in this README
│   │   ├── checklist.png
│   │   ├── home.png
│   │   ├── new.png
│   │   └── weather.png
│   ├── hero.png  # README hero image
│   └── social-preview.png  # 1280×640 link preview image
├── index.html  # the page (GitHub Pages serves it from the repo root)
├── LICENSE  # MIT
└── README.md
```

## License

Released under the [MIT License](LICENSE).
