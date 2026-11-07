import getMongoDb from './_lib/mongodb.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  const { name, email, message } = req.body || {};
  if (![name, email, message].every((value) => typeof value === 'string' && value.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and message are required.',
    });
  }

  try {
    const db = await getMongoDb();
    await db.collection('contact_messages').insertOne({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      createdAt: new Date(),
    });
    return res.status(201).json({
      success: true,
      message: 'Message received successfully!',
    });
  } catch (error) {
    console.error('Failed to save contact message:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to save your message.',
    });
  }
}
