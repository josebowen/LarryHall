# What Did Larry Hall Know?

A case file for criminology, law and psychology classes. The player rules on the evidence in United States v. Hall, the real case behind the Apple TV series Black Bird, then sees what the courts did. Then the player tests the sources behind a list of 51 names.

Live: https://josebowen.github.io/LarryHall/  
Whole case file unlocked: https://josebowen.github.io/LarryHall/?open

- Two published appeal opinions are the backbone. Quotations are exact. See `data/sources-verified.md` for what was read and how.
- Supreme Court audio streams from Oyez. Films and the podcast load from the official CNN, Apple TV and Dateline NBC pages only when the player presses play.
- Hall was convicted of one kidnapping. He has never been charged with a killing. The page gives no verdict on other cases.

Build: `npm install && node build.mjs`. Test: `node test/check.mjs` and `node test/play.mjs 1600 900 desk`.
Map data: `node tools/geo.mjs <folder with us-atlas, topojson-client, topojson-simplify, d3-geo>`.

Built by José Antonio Bowen with Claude. More at https://weteachwithai.com/vibe-coding/
