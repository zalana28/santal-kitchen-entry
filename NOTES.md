# Build notes

- Bounty: `u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce` — "Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe", deadline per board listing.
- Brief constraints: one beginner DIY perfume recipe inspired by Santal 33's publicly known notes, at most 1000 characters: grams per ingredient for a 100 gram batch, simple mixing and maceration steps, a curing time, and a clear patch-test safety warning.
- Approach: Deliberately different from the kitchen-perfumery entry: no separate concentrate, everything weighed straight into one 100 g bottle (ingredients sum to exactly 100.0 g, about 14% fragrance), softer and simpler for a first blend, covering all eight publicly known notes (sandalwood, cardamom, iris, violet, ambrox, leather, papyrus, cedar).
- `main.ts` is a small Node 22 program: it validates the text
  (1–1000 characters, no surrounding whitespace) and writes it to
  `process.env.OUTPUT_PATH ?? "/output/entry.txt"`, creating parent
  directories as needed, plus a best-effort copy beside the script.
- Not submitted from here; repo creation and submission are handled
  separately. Intended repo: `zalana28/santal-kitchen-entry`.
