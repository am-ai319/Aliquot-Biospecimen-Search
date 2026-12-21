# Aliquot Biospecimen Search Tool

A local web tool for searching biospecimens in [Aliquot](https://aliquot.txgmesh.net) and viewing inventory locations. Built for the spatial biology team at 10x Genomics.

---

## Setup (one time)

### 1. Download the tool

Click **Code → Download ZIP** on GitHub, unzip it anywhere, or clone it:

```bash
git clone https://github.com/am-ai319/Aliquot-Biospecimen-Search.git
cd Aliquot-Biospecimen-Search
```

### 2. Install the Chrome extension

The extension reads your Cloudflare login from Chrome and passes it to the tool automatically — no token pasting needed.

1. Open Chrome and go to `chrome://extensions`
2. Turn on **Developer mode** (toggle in the top-right)
3. Click **Load unpacked**
4. Select the **`chrome-extension`** folder inside the downloaded repo

The extension only runs on `aliquot.txgmesh.net` and `localhost:8080`. It does not access any other sites.

### 3. Create a Desktop shortcut (Mac)

```bash
./create-launcher.sh
```

This adds an **Aliquot Search** icon to your Desktop. Double-click it anytime to start the tool — no Terminal needed.

> First launch: if macOS blocks it, right-click → **Open** → **Open** to allow it once.

### Or start manually from Terminal

```bash
./start.sh
```

This installs Python dependencies on the first run, then opens the tool at `http://localhost:8080`.

**Windows:**

```bash
python -m venv .venv
.venv\Scripts\pip install flask gunicorn
.venv\Scripts\python app.py
```

Then open `http://localhost:8080` in Chrome.

---

## Every day use

1. Make sure you are logged into [aliquot.txgmesh.net](https://aliquot.txgmesh.net) in Chrome
2. Run `./start.sh` (or just re-run it — it skips setup after the first time)
3. Open `http://localhost:8080`

The Chrome extension automatically passes your login to the tool. Tissue type and disease type dropdowns populate on page load.

---

## What it does

- Search by name, tissue type, disease type, and specimen type
- Filters out **INACTIVE** specimens automatically
- Shows only specimens **physically in inventory**, with Drawer and Column location
- Displays **H&E images** inline where available
- **Save** any result to bookmark it — saved blocks appear on page load
- Experiment IDs shown for FFPE blocks

---

## Troubleshooting

**Dropdowns are empty / search returns no results**
- Make sure you are logged into [aliquot.txgmesh.net](https://aliquot.txgmesh.net) in Chrome
- Reload the tool page — the extension syncs your login automatically
- If still empty, paste your token manually using the fallback field (DevTools → Application → Cookies → `CF_Authorization` on aliquot.txgmesh.net)

**"Load unpacked" is greyed out**
- Turn on Developer mode in `chrome://extensions` first

**Port 8080 already in use**
- Another process is using the port. Run `lsof -i :8080` to find it, then kill it, or edit `app.py` line near the bottom to use a different port.
