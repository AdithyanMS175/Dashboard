export async function fetchGeoData() {
  const res = await fetch("/data.json");
  return res.json();
}
