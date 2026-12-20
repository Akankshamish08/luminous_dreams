async function searchFirebaseQueries() {
  const res = await fetch('https://luminousdreams.in/assets/index-DB6YdRY0.js');
  const js = await res.text();

  // Find all collection queries
  const colQueries = [...js.matchAll(/collection\([^)]*[`'"]([a-zA-Z0-9_-]+)[`'"]/g)].map(m => m[1]);
  console.log('Collection queries in luminousdreams.in:', [...new Set(colQueries)]);

  // Check what firebase project luminousdreams.in itself uses!
  const configMatch = js.match(/apiKey:[`'"]([^`'"]+)[`'"],authDomain:[`'"]([^`'"]+)[`'"],projectId:[`'"]([^`'"]+)[`'"]/);
  if (configMatch) {
    console.log('Config in luminousdreams.in:', {
      apiKey: configMatch[1],
      authDomain: configMatch[2],
      projectId: configMatch[3]
    });
  }
}

searchFirebaseQueries();

