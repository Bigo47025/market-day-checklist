<div align="center">

<img src="icon.svg" width="88" alt="Market Day Checklist icon: a striped market tent">

# Market Day Checklist

**Pack it, set it up, sell, pack it back.** A booth checklist for vendors at farmers markets, craft fairs, holiday markets and pop-ups.

[![Live](https://img.shields.io/badge/Live_app-GitHub_Pages-e8742c?style=flat-square&labelColor=24452f)](https://bigo47025.github.io/market-day-checklist/)
[![License](https://img.shields.io/badge/License-MIT-lightgrey?style=flat-square&labelColor=24452f)](LICENSE)

**[Open the live app](https://bigo47025.github.io/market-day-checklist/)**

</div>

| Your market days | Start from a template | Check it off | Weather add-ons |
| :---: | :---: | :---: | :---: |
| <img src="docs/home.png" width="200" alt="List of two market days with progress"> | <img src="docs/new.png" width="200" alt="New market day form with five templates"> | <img src="docs/checklist.png" width="200" alt="Holiday market checklist with progress ring"> | <img src="docs/weather.png" width="200" alt="Weather buttons and forecast notes"> |

## What you can do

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

## Run it yourself

No build step and no packages.

```bash
git clone https://github.com/Bigo47025/market-day-checklist
cd market-day-checklist
python3 -m http.server 8000     # then open http://localhost:8000
```

## Files

| File | What it is |
| --- | --- |
| `index.html`, `styles.css` | The page and print styles |
| `templates.js` | The five starter checklists and the weather add-ons |
| `app.js` | Market days, phases, check-off, custom items, weather, reset, copy and print |
| `icon.svg`, `LICENSE` | Icon and MIT license |
