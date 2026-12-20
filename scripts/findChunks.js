async function findOtherChunks() {
  const res = await fetch('https://luminousdreams.in/assets/index-DB6YdRY0.js');
  const js = await res.text();

  // Find all referenced chunks like /assets/*.js
  const chunks = [...js.matchAll(/\/assets\/[a-zA-Z0-9_-]+\.js/g)].map(m => m[0]);
  console.log('Other chunks:', [...new Set(chunks)]);

  // Let's search for "category:`Candles`" or similar
  const candleObjs = [...js.matchAll(/\{[^}]*category:[`'"]Candles[`'"][^}]*\}/gi)].map(m => m[0]);
  console.log('All candle objects:', candleObjs);

  // Look for any products list or catalog
  // e.g. search for "name:`"
  const allNames = [...js.matchAll(/name:[`'"]([^`'"]+)[`'"],(?:category:[`'"]([^`'"]+)[`'"],)?price:(\d+)/g)].map(m => ({
    name: m[1],
    category: m[2],
    price: m[3]
  }));
  console.log('All products found:', allNames);
}

findOtherChunks();

