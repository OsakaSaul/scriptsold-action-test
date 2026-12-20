// Row 5954 test: a call to a vendor API that has shut down.
export async function lookup() {
  const r = await fetch('https://nubela.co/proxycurl/api/v2/linkedin?url=x');
  return r.json();
}
