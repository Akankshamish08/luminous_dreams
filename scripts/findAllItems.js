async function findAllItems() {
  const res = await fetch('https://luminousdreams.in/assets/index-DB6YdRY0.js');
  const js = await res.text();

  // Find all objects with name and price
  const matches = [...js.matchAll(/\{id:[^,}]+,name:[^,}]+,[^}]*price:[^,}]+[^}]*\}/g)].map(m => m[0]);
  console.log('Total items matched:', matches.length);
  for (const m of matches) {
    console.log(m);
  }

  // Also check if they load from firestore collection 'products'
  const firestoreCols = [...js.matchAll(/collection\([^,]+,[`'"]([a-zA-Z0-9_-]+)[`'"]\)/g)].map(m => m[1]);
  console.log('Firestore collections referenced in bundle:', [...new Set(firestoreCols)]);
}

findAllItems();

