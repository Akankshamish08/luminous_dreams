async function searchDetails() {
  const res = await fetch('https://luminousdreams.in/assets/index-DB6YdRY0.js');
  const js = await res.text();

  // Search for category definitions
  const categories = [...js.matchAll(/label:[`'"]([^`'"]+)[`'"],icon:[`'"]([^`'"]+)[`'"]/g)].map(m => ({ label: m[1], icon: m[2] }));
  console.log('Categories:', categories);

  // Search for any candle titles or descriptions
  const paragraphs = [...js.matchAll(/>([^<]*(?:candle|wax melt|fragrance|scent|hamper)[^<]*)</gi)].map(m => m[1].trim()).filter(Boolean);
  console.log('Texts mentioning candles:', [...new Set(paragraphs)].slice(0, 30));
}

searchDetails();

