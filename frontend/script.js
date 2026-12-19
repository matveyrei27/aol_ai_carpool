async function loadApiGreeting() {
  const el = document.getElementById('api-output');

  try {
    const res = await fetch('http://localhost:3001/api/');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const text = await res.text();
    el.textContent = text;
  } catch (err) {
    el.textContent = `Could not load: ${err.message}`;
  }
}

loadApiGreeting();