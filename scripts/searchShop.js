async function searchShopComponent() {
  const res = await fetch('https://luminousdreams.in/assets/index-DB6YdRY0.js');
  const js = await res.text();

  // Search for the Shop component or product lists
  const idx = js.indexOf('Aromatic Soy Candle Set');
  if (idx !== -1) {
    console.log('Context around Aromatic Soy Candle Set:');
    console.log(js.substring(idx - 200, idx + 1000));
  }
}

searchShopComponent();

