async function extractCandlesFromBundle() {
  const res = await fetch('https://luminousdreams.in/assets/index-DB6YdRY0.js');
  const js = await res.text();
  console.log('Bundle length:', js.length);

  // Look for product objects, candles, prices, titles, images
  // Search for patterns like {name: "...", price: ..., category: "..."} or similar
  const candleMatches = [...js.matchAll(/\{[^{}]*(?:candle|fragrance|soy)[^{}]*\}/gi)].map(m => m[0]);
  console.log(`Found ${candleMatches.length} raw candle object matches.`);
  for (const m of candleMatches.slice(0, 15)) {
    console.log('Match:', m);
  }

  // Also search for all strings mentioning candle
  const stringMatches = [...js.matchAll(/"([^"]*(?:candle|scent|soy wax|aroma|tote|bag)[^"]*)"/gi)].map(m => m[1]);
  console.log('\nSample candle/bag strings in bundle:');
  console.log([...new Set(stringMatches)].slice(0, 50));
}

extractCandlesFromBundle();

