/* Quarter Tone — attribution sheet.
   Names live in this browser only. No network calls. */
(function () {
  "use strict";

  var KEY = "quartertone.singers.v1";
  var dataEl = document.getElementById("artist-data");
  var DATA = JSON.parse(dataEl.textContent).files;
  var byId = {};
  DATA.forEach(function (f) { byId[f.id] = f; });

  var table = document.getElementById("artist-table");
  var statusEl = document.getElementById("save-status");
  var summaryEl = document.getElementById("summary");
  var listEl = document.getElementById("singer-list");
  var datalistEl = document.getElementById("singer-names");
  var inputs = Array.prototype.slice.call(document.querySelectorAll("input.singer"));

  var storageOK = true;
  try {
    window.localStorage.setItem(KEY + ".probe", "1");
    window.localStorage.removeItem(KEY + ".probe");
  } catch (e) {
    storageOK = false;
  }

  function readMap() {
    if (!storageOK) return {};
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return {};
      var obj = JSON.parse(raw);
      return (obj && typeof obj === "object") ? obj : {};
    } catch (e) {
      return {};
    }
  }

  var map = readMap();

  function saveMap() {
    if (!storageOK) return;
    try { window.localStorage.setItem(KEY, JSON.stringify(map)); } catch (e) { /* quota or private mode */ }
  }

  function cleanName(s) {
    return String(s == null ? "" : s).replace(/\s+/g, " ").trim();
  }

  function assignedCount() {
    var n = 0;
    for (var k in map) { if (Object.prototype.hasOwnProperty.call(map, k) && cleanName(map[k])) n++; }
    return n;
  }

  function uniqueNames() {
    var seen = {};
    for (var k in map) {
      var n = cleanName(map[k]);
      if (n) seen[n.toLowerCase()] = n;
    }
    return seen;
  }

  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  function setStatus(msg) { statusEl.textContent = msg; }

  function describeSave() {
    if (!storageOK) {
      return "This browser will not store the names (private mode or storage blocked) — export before you close the tab.";
    }
    var n = assignedCount();
    var names = Object.keys(uniqueNames()).length;
    if (!n) return "Saved in this browser: no names assigned yet.";
    return "Saved in this browser: " + n + " of 32 files assigned" +
      (names ? ", across " + plural(names, "name", "names") + "." : ".");
  }

  function refreshDatalist() {
    var names = uniqueNames();
    var frag = document.createDocumentFragment();
    Object.keys(names).sort().forEach(function (k) {
      var o = document.createElement("option");
      o.value = names[k];
      frag.appendChild(o);
    });
    datalistEl.textContent = "";
    datalistEl.appendChild(frag);
  }

  function median(values) {
    var v = values.filter(function (x) { return typeof x === "number" && isFinite(x); });
    if (!v.length) return null;
    v.sort(function (a, b) { return a - b; });
    var mid = Math.floor(v.length / 2);
    return v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
  }

  function fmt(v, suffix) {
    if (v === null) return "—";
    return (Math.round(v * 10) / 10).toFixed(1) + (suffix || "");
  }

  function buildSummary() {
    var groups = {};
    DATA.forEach(function (f) {
      var name = cleanName(map[f.id]);
      if (!name) return;
      var key = name.toLowerCase();
      if (!groups[key]) groups[key] = { name: name, files: [] };
      groups[key].files.push(f);
    });

    var keys = Object.keys(groups);
    if (!keys.length) {
      listEl.innerHTML = "";
      summaryEl.hidden = false;
      listEl.innerHTML = '<p class="summary-empty">No names yet. Fill any of the fields above and the medians appear here as you type. With one name per file, the project can finally say something about that singer — and will say when there are too few files to say it.</p>';
      return;
    }

    keys.sort(function (a, b) {
      var d = groups[b].files.length - groups[a].files.length;
      return d !== 0 ? d : groups[a].name.localeCompare(groups[b].name);
    });

    var html = "";
    keys.forEach(function (k) {
      var g = groups[k];
      var fs = g.files;
      var songs = {};
      fs.forEach(function (f) { songs[f.song] = 1; });
      var nSongs = Object.keys(songs).length;

      var pitch = median(fs.map(function (f) { return f.pitch; }));
      var within = median(fs.map(function (f) { return f.within25; }));
      var onset = median(fs.map(function (f) { return f.onset; }));
      var phrase = median(fs.map(function (f) { return f.phrase; }));
      var snr = median(fs.map(function (f) { return f.snr; }));

      var verdict;
      if (fs.length === 1) {
        verdict = "One file. That is a single casual take, not a singer’s level — do not read it as one.";
      } else if (fs.length === 2) {
        verdict = "Two files. Enough to notice a pattern, not enough to state one.";
      } else if (fs.length <= 4) {
        verdict = "Three or four files: read the spread, not the median. One good evening can move this by a quarter-tone.";
      } else {
        verdict = "Five or more files: the median is a usable description of these takes — still not a verdict on the singer.";
      }

      html += '<article class="singer-card">' +
        "<header><h3>" + escapeHtml(g.name) + "</h3>" +
        '<span class="singer-meta">' + plural(fs.length, "file", "files") + " · " + plural(nSongs, "song", "songs") + "</span></header>" +
        '<p class="singer-nums"><span>pitch <b>' + fmt(pitch) + "</b> c</span>" +
        "<span>inside 25 c <b>" + fmt(within) + "</b>%</span>" +
        "<span>onset <b>" + fmt(onset) + "</b> c</span>" +
        "<span>phrase <b>" + fmt(phrase) + "</b> s</span>" +
        "<span>S/N <b>" + fmt(snr) + "</b> dB</span></p>" +
        '<p class="singer-verdict">' + verdict + "</p></article>";
    });

    summaryEl.hidden = false;
    listEl.innerHTML = html;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function render() {
    inputs.forEach(function (inp) {
      var id = inp.getAttribute("data-id");
      inp.value = cleanName(map[id]) || "";
      inp.title = byId[id] ? (byId[id].label + " · " + byId[id].song) : "";
    });
    refreshDatalist();
    buildSummary();
    setStatus(describeSave());
  }

  /* ---------- input ---------- */
  var timer = null;
  table.addEventListener("input", function (ev) {
    var t = ev.target;
    if (!t.classList || !t.classList.contains("singer")) return;
    var id = t.getAttribute("data-id");
    var name = cleanName(t.value);
    if (name) map[id] = name; else delete map[id];
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      saveMap();
      refreshDatalist();
      buildSummary();
      setStatus(describeSave());
    }, 160);
  });

  /* ---------- export ---------- */
  function download(name, text, mime) {
    var blob = new Blob([text], { type: mime });
    var url = window.URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { window.URL.revokeObjectURL(url); }, 1000);
  }

  function csvCell(v) {
    var s = String(v == null ? "" : v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function toCSV() {
    var lines = ["id,file,singer"];
    DATA.forEach(function (f) {
      lines.push([csvCell(f.id), csvCell(f.label), csvCell(cleanName(map[f.id]))].join(","));
    });
    return lines.join("\r\n") + "\r\n";
  }

  document.getElementById("export-json").addEventListener("click", function () {
    saveMap();
    var payload = { version: 1, exported: new Date().toISOString(), singers: map };
    download("singer-map.json", JSON.stringify(payload, null, 2), "application/json");
    setStatus("Exported singer-map.json with " + assignedCount() + " of 32 names.");
  });

  document.getElementById("export-csv").addEventListener("click", function () {
    saveMap();
    download("singer-map.csv", toCSV(), "text/csv");
    setStatus("Exported singer-map.csv with all 32 rows.");
  });

  /* ---------- import ---------- */
  function parseCSV(text) {
    var rows = [];
    var lines = text.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
    lines.forEach(function (line) {
      if (!line.trim()) return;
      var cells = [];
      var cur = "";
      var q = false;
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (q) {
          if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
          else if (ch === '"') { q = false; }
          else { cur += ch; }
        } else if (ch === '"') {
          q = true;
        } else if (ch === ",") {
          cells.push(cur); cur = "";
        } else {
          cur += ch;
        }
      }
      cells.push(cur);
      rows.push(cells);
    });
    return rows;
  }

  function importText(text) {
    var added = 0, matched = 0;
    text = String(text || "").replace(/^\uFEFF/, "").trim();
    if (!text) { setStatus("That file is empty."); return; }

    if (text.charAt(0) === "{") {
      var obj;
      try { obj = JSON.parse(text); } catch (e) { setStatus("That JSON could not be read."); return; }
      var src = obj.singers || obj.map || obj;
      if (!src || typeof src !== "object") { setStatus("No singer map found in that JSON."); return; }
      Object.keys(src).forEach(function (id) {
        if (!byId[id]) return;
        matched++;
        var name = cleanName(src[id]);
        if (name) { map[id] = name; added++; } else { delete map[id]; }
      });
    } else {
      var rows = parseCSV(text);
      var start = 0;
      if (rows.length && /^\s*id\s*$/i.test(rows[0][0] || "")) start = 1;
      for (var i = start; i < rows.length; i++) {
        var id = (rows[i][0] || "").replace(/^"|"$/g, "").trim();
        if (!byId[id]) continue;
        matched++;
        var name = cleanName(rows[i][rows[i].length - 1]);
        if (/^singer$/i.test(name)) continue;
        if (name) { map[id] = name; added++; } else { delete map[id]; }
      }
    }

    if (!matched) { setStatus("No rows in that file matched this table."); return; }
    saveMap();
    render();
    setStatus("Imported " + added + " names; " + matched + " rows matched. " + describeSave());
  }

  var fileInput = document.getElementById("import-file");
  fileInput.addEventListener("change", function () {
    var f = fileInput.files && fileInput.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () { importText(reader.result); fileInput.value = ""; };
    reader.onerror = function () { setStatus("That file could not be read."); };
    reader.readAsText(f);
  });

  /* ---------- clear ---------- */
  document.getElementById("clear-all").addEventListener("click", function () {
    if (!assignedCount()) { setStatus("There is nothing to clear."); return; }
    var ok = window.confirm("Clear all names? Export first if you want a copy — this cannot be undone.");
    if (!ok) { setStatus("Nothing cleared."); return; }
    map = {};
    saveMap();
    render();
    setStatus("All names cleared. " + (storageOK ? "The browser is empty again." : ""));
  });

  /* ---------- start ---------- */
  render();
})();
