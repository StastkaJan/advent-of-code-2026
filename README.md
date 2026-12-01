# AoC 2026 (Node.js + TypeScript, no runtime deps)

```
npm run new 1          # scaffold src/days/day01 (index.ts, example.txt, input.txt)
npm run day 1          # run both parts on input.txt
npm run day 1 2        # part 2 only
npm run day 1 -- --ex  # run on example.txt
npm run dev 1          # same args, re-runs on save of code
npm run compare 1      # you (index.ts) vs AI (reference.ts): correctness, time, memory
npm run typecheck      # tsc type check (Node runs .ts directly, no build)
```

Auto input download: put `AOC_SESSION=<session cookie from adventofcode.com>` in `.env` (gitignored).

Utils: `import { transpose } from '#util/matrix'`
