import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, useParams, Navigate } from "react-router-dom";
import App from './App'

function Redirector({ statistics }) {
  const { code } = useParams();
  const match = statistics.find(s => s.short.endsWith("/"+code));
  if (match) {
    window.location.href = match.original;
    return null;
  }
  return <div>Not found</div>
}

const Root = () => {
  const [statistics, setStatistics] = React.useState([]);
  const usedShortcodes = new Set(statistics.map(st => st.shortcode));
  const addStatistic = (stat) => setStatistics(s=>[...s, stat]);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App statistics={statistics} addStatistic={addStatistic} usedShortcodes={usedShortcodes}/>} />
        <Route path="/:code" element={<Redirector statistics={statistics}/>} />
      </Routes>
    </BrowserRouter>
  );
};

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(<Root />);
