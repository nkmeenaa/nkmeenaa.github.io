import getMongoDb from './_lib/mongodb.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  try {
    const db = await getMongoDb();
    const portfolio = await db.collection('portfolio').findOne({ _id: 'main' });
    if (!portfolio?.data) {
      return res.status(404).json({
        message: 'Portfolio data is not configured in MongoDB.',
      });
    }

    return res.status(200).json(portfolio.data);
  } catch (error) {
    console.error('Failed to load portfolio:', error);
    return res.status(500).json({ message: 'Failed to load portfolio data.' });
  }
}
