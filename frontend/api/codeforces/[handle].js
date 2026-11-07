export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  const { handle } = req.query;
  if (typeof handle !== 'string' || !handle.trim()) {
    return res.status(400).json({ message: 'A Codeforces handle is required.' });
  }

  try {
    const url = new URL('https://codeforces.com/api/user.info');
    url.searchParams.set('handles', handle);

    const response = await fetch(url);
    if (!response.ok) {
      return res.status(502).json({ message: 'Failed to access Codeforces.' });
    }

    const result = await response.json();
    if (result.status !== 'OK' || !result.result?.[0]) {
      return res.status(404).json({ message: 'Codeforces handle was not found.' });
    }

    return res.status(200).json(result.result[0]);
  } catch (error) {
    console.error('Failed to access Codeforces:', error);
    return res.status(502).json({ message: 'Failed to access Codeforces.' });
  }
}
