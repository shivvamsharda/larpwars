import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/layout/Layout';
import Home from './pages/Home';
import Battles from './pages/Battles';
import CreateBattle from './pages/CreateBattle';
import MatchDetail from './pages/MatchDetail';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import HowItWorks from './pages/HowItWorks';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="battles" element={<Battles />} />
            <Route path="create-battle" element={<CreateBattle />} />
            <Route path="battles/:matchId" element={<MatchDetail />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="how-it-works" element={<HowItWorks />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
