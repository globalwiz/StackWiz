import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import { AuthProvider } from './components/AuthProvider'
import Home from './pages/Home'
import Stacks from './pages/Stacks'
import StackDetail from './pages/StackDetail'
import Tools from './pages/Tools'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="stacks" element={<Stacks />} />
            <Route path="stacks/:id" element={<StackDetail />} />
            <Route path="tools" element={<Tools />} />
            <Route path="dashboard" element={<Dashboard />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}
