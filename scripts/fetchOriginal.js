async function fetchOriginalFirestoreProducts() {
  try {
    const res = await fetch('https://firestore.googleapis.com/v1/projects/luminous-dreams/databases/(default)/documents/products');
    console.log('Original firestore response status:', res.status);
    if (res.ok) {
      const data = await res.json();
      console.log('Found documents count:', data.documents?.length);
      for (const doc of data.documents || []) {
        console.log(doc.name, JSON.stringify(doc.fields));
      }
    } else {
      console.log('Response:', await res.text());
    }
  } catch (err) {
    console.error('Error:', err.message);
  }
}

fetchOriginalFirestoreProducts();

