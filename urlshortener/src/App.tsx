import { useState } from 'react'
// Make sure the file exists at the specified path, or update the path if needed
import URLShortenerPage from './components/URLShortenerPage'
import URLShortenerStatisticsPage from './components/URLShortenerStatisticsPage'

// Define a type for your statistics object
type StatType = {
  original: string;
  short: string;
  expiry: string;
  shortcode: string;
};

function App() {
  const [statistics, setStatistics] = useState<StatType[]>([])

  // for uniqueness check
  const usedShortcodes = new Set(statistics.map(st => st.shortcode));
  const addStatistic = (stat: StatType) => setStatistics(prev => [...prev, stat]);

  return (
    <div>
      <URLShortenerPage addStatistic={addStatistic} usedShortcodes={usedShortcodes} />
      <URLShortenerStatisticsPage statistics={statistics} />
    </div>
  )
}

export default App
