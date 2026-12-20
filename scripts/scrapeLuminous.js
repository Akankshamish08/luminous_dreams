async function printFull() {
  const res = await fetch('https://luminousdreams.in', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  const html = await res.text();
  console.log(html);
}
printFull();
