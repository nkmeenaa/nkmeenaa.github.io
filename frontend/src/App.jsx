import { useEffect, useState } from 'react';
import PortfolioView from './PortfolioView.jsx';
import WelcomeLoader from "./WelcomeLoader";

async function getApiResponse(response) {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const body = await response.text();
    if (body.trimStart().startsWith('import ')) {
      throw new Error('Vercel served the API source as a static file. Set the Vercel project root to frontend and redeploy.');
    }
    throw new Error(`API returned a non-JSON response (${response.status}).`);
  }

  const body = await response.json();
  if (!response.ok) {
    throw new Error(body.message || `API request failed (${response.status}).`);
  }
  return body;
}

function App() {
  const [data, setData] = useState(null);
  const [cfData, setCfData] = useState(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    fetch('/api/portfolio')
      .then(getApiResponse)
      .then(setData)
      .catch((err) => {
        console.error('Failed to load portfolio data:', err);
        setLoadError(err.message || 'Could not load portfolio data. Please try again later.');
      });
  }, []);

  useEffect(() => {
    const handle = data?.profile?.codeforcesHandle;
    if (!handle) return;

    fetch(`/api/codeforces/${encodeURIComponent(handle)}`)
      .then(getApiResponse)
      .then(setCfData)
      .catch((err) => console.error('Failed to load Codeforces data:', err));
  }, [data]);

  if (loadError) {
    return <main role="alert" className="mx-auto max-w-4xl px-6 py-16 text-[#16211f]">{loadError}</main>;
  }

  if (!data) {
  return <WelcomeLoader/>
}
  return <PortfolioView data={data} cfData={cfData} />;
}

export default App;
