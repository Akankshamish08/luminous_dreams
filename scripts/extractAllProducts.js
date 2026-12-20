async function extractAllProducts() {
  const res = await fetch('https://luminousdreams.in/assets/index-DB6YdRY0.js');
  const js = await res.text();

  // Find array of products
  // E.g. {id:...,name:...,category:...}
  const regex = /\{id:[^,]+,name:[^,]+,category:[^,]+,price:[^,]+,originalPrice:[^,]+,[^}]+\}/g;
  const matches = js.match(regex) || [];
  console.log(`Found ${matches.length} products directly matched!`);
  
  const products = [];
  for (const m of matches) {
    console.log(m);
    try {
      // sanitize to json
      const clean = m
        .replace(/`([^`]*)`/g, '"$1"')
        .replace(/([a-zA-Z0-9_]+):/g, '"$1":');
      const parsed = JSON.parse(clean);
      products.push(parsed);
    } catch (e) {
      // regex capture
    }
  }

  // Also search for products in larger data arrays
  const arrayMatches = [...js.matchAll(/const\s+([a-zA-Z0-9_]+)\s*=\s*\[(\{id:[`'"][a-zA-Z0-9_-]+[`'"],name:[\s\S]*?\}\])\s*;/g)];
  console.log('Array matches:', arrayMatches.length);
}

extractAllProducts();

