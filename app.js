(function () {
  "use strict";

  var state = { sortKey: "name", sortDir: 1 };

  function uniqueSorted(values) {
    var seen = {};
    var out = [];
    values.forEach(function (v) {
      if (v && !seen[v]) {
        seen[v] = true;
        out.push(v);
      }
    });
    out.sort();
    return out;
  }

  function populateSelect(select, values) {
    values.forEach(function (v) {
      var opt = document.createElement("option");
      opt.value = v;
      opt.textContent = v;
      select.appendChild(opt);
    });
  }

  function matchesSearch(entry, term) {
    if (!term) return true;
    term = term.toLowerCase();
    return (
      entry.name.toLowerCase().indexOf(term) !== -1 ||
      (entry.harvestedItem && entry.harvestedItem.toLowerCase().indexOf(term) !== -1)
    );
  }

  function applyFilters() {
    var term = document.getElementById("search").value;
    var region = document.getElementById("regionFilter").value;
    var tool = document.getElementById("toolFilter").value;
    var time = document.getElementById("timeFilter").value;
    var category = document.getElementById("categoryFilter").value;

    var filtered = ENTRIES.filter(function (e) {
      if (!matchesSearch(e, term)) return false;
      if (region && e.region !== region) return false;
      if (tool && e.toolToCollect !== tool) return false;
      if (time && e.timeOfDay !== time) return false;
      if (category && e.category !== category) return false;
      return true;
    });

    filtered.sort(function (a, b) {
      var av = a[state.sortKey];
      var bv = b[state.sortKey];
      av = Array.isArray(av) ? av.join(", ") : (av || "");
      bv = Array.isArray(bv) ? bv.join(", ") : (bv || "");
      if (av < bv) return -1 * state.sortDir;
      if (av > bv) return 1 * state.sortDir;
      return 0;
    });

    renderRows(filtered);
  }

  function renderRows(entries) {
    var tbody = document.getElementById("rows");
    tbody.innerHTML = "";
    entries.forEach(function (e) {
      var tr = document.createElement("tr");
      var cells = [
        e.name,
        e.region,
        Array.isArray(e.area) ? e.area.join(", ") : (e.area || ""),
        e.timeOfDay || "",
        e.toolToCollect || "",
        e.harvestedItem,
        e.mainUse,
      ];
      cells.forEach(function (c) {
        var td = document.createElement("td");
        td.textContent = c;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    document.getElementById("count").textContent = entries.length + " of " + ENTRIES.length + " entries";
    document.getElementById("emptyMsg").style.display = entries.length === 0 ? "block" : "none";
    document.getElementById("table").style.display = entries.length === 0 ? "none" : "table";
  }

  function updateSortHeaders() {
    var headers = document.querySelectorAll("th[data-key]");
    headers.forEach(function (th) {
      th.classList.remove("sorted", "sorted-asc");
      if (th.getAttribute("data-key") === state.sortKey) {
        th.classList.add(state.sortDir === 1 ? "sorted-asc" : "sorted");
      }
    });
  }

  function renderToolHelper() {
    var regions = uniqueSorted(ENTRIES.map(function (e) { return e.region; }));
    var tools = uniqueSorted(ENTRIES.map(function (e) { return e.toolToCollect; }));

    var table = document.getElementById("toolHelper");
    var thead = document.createElement("tr");
    var corner = document.createElement("th");
    corner.textContent = "Region";
    thead.appendChild(corner);
    tools.forEach(function (tool) {
      var th = document.createElement("th");
      th.textContent = tool;
      thead.appendChild(th);
    });
    table.appendChild(thead);

    regions.forEach(function (region) {
      var tr = document.createElement("tr");
      var regionCell = document.createElement("td");
      regionCell.textContent = region;
      tr.appendChild(regionCell);
      tools.forEach(function (tool) {
        var count = ENTRIES.filter(function (e) {
          return e.region === region && e.toolToCollect === tool;
        }).length;
        var td = document.createElement("td");
        td.textContent = count;
        tr.appendChild(td);
      });
      table.appendChild(tr);
    });
  }

  function init() {
    populateSelect(document.getElementById("regionFilter"), uniqueSorted(ENTRIES.map(function (e) { return e.region; })));
    populateSelect(document.getElementById("toolFilter"), uniqueSorted(ENTRIES.map(function (e) { return e.toolToCollect; })));
    populateSelect(document.getElementById("timeFilter"), uniqueSorted(ENTRIES.map(function (e) { return e.timeOfDay; })));

    document.getElementById("search").addEventListener("input", applyFilters);
    document.getElementById("regionFilter").addEventListener("change", applyFilters);
    document.getElementById("toolFilter").addEventListener("change", applyFilters);
    document.getElementById("timeFilter").addEventListener("change", applyFilters);
    document.getElementById("categoryFilter").addEventListener("change", applyFilters);

    document.querySelectorAll("th[data-key]").forEach(function (th) {
      th.addEventListener("click", function () {
        var key = th.getAttribute("data-key");
        if (state.sortKey === key) {
          state.sortDir *= -1;
        } else {
          state.sortKey = key;
          state.sortDir = 1;
        }
        updateSortHeaders();
        applyFilters();
      });
    });

    updateSortHeaders();
    applyFilters();
    renderToolHelper();
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", init);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { matchesSearch: matchesSearch, uniqueSorted: uniqueSorted };
  }
})();
