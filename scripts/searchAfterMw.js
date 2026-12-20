async function searchAfterMw() {
  const res = await fetch('https://luminousdreams.in/assets/index-DB6YdRY0.js');
  const js = await res.text();
  const idx = js.indexOf('var mw=');
  if (idx !== -1) {
    console.log(js.substring(idx, idx + 2500));
  }
}
searchAfterMw();

