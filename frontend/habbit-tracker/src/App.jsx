import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider"
import Home from './pages/Home';
import { Login1 } from './pages/Login1';
import Squares from './components/Squares';
import LandingPage from './pages/LandingPage';
import Admin from './pages/Admin';
import ProtectedRoute from './components/Protected'
import AdminRoute from './components/AdminRoute'

function App() {
  return (
    <div className="min-h-screen relative">
      {/* Fixed background */}
      <div className="fixed inset-0 -z-10">
        <Squares
          speed={0.5}
          squareSize={40}
          direction="diagonal"
          borderColor="#271E37"
          hoverColor="#00ACFF"
        />
      </div>

      {/* Content */}
      <ThemeProvider defaultTheme="dark">
        <div className="relative z-10">
          <Router>
            <Routes>
              <Route path="/login" element={<Login1 />} />
              <Route path="/" element={<LandingPage />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/habits" element={<Home />} />
              </Route>
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<Admin />} />
              </Route>
            </Routes>
          </Router>
        </div>
      </ThemeProvider>
    </div>
  )
}

export default App
