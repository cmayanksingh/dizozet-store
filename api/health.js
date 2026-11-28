export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.status(200).json({
    status: 'ok',
    store: 'Dizozet',
    environment: 'production',
    timestamp: new Date().toISOString(),
    services: {
      cashfree: 'active',
      telegramAlerts: 'active',
      firestore: 'active'
    }
  });
}
