# Little Witch in the Woods - Plants and Ingredients Locator

A searchable, sortable, filterable table of all 21 plants and wild foods in
Little Witch in the Woods: region, area, time of day, tool to collect,
harvested item, and main use.

## Source

Data taken from the Bloxodes "All 21 Plants and Ingredients in Little Witch
in the Woods" wiki page, fetched 2026-12-10:
https://bloxodes.com/wiki/little-witch-in-the-woods/plants-and-ingredients

Single source; verify in game.

## Files

- `index.html` - page markup and controls
- `data.js` - the 21 parsed entries plus fetch date and source URL
- `app.js` - search, filter, sort, and the tool-coverage-by-region helper
- `test.js` - known-answer tests (run with `node test.js`)

## Notes

- 12 entries are plants (have `timeOfDay` and `toolToCollect`); 9 are wild
  foods eaten for energy (those two fields are `null`, not invented).
- Cliff Root's main-use text is visually clamped on the source page behind a
  "Read more" toggle, but the full sentence is present in the source HTML and
  is kept verbatim here.
- This is an unofficial fan tool. Not affiliated with the game's developer or
  publisher. No game assets or logos are used.
