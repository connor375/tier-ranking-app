import { Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import ListsPage from './pages/ListsPage.jsx'
import ListEditorPage from './pages/ListEditorPage.jsx'
import SharedListPage from './pages/SharedListPage.jsx'
import NotAvailablePage from './pages/NotAvailablePage.jsx'
import ProtectedRoute from './components/layout/ProtectedRoute.jsx'
import { SaveStatusProvider } from './context/SaveStatusContext.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<SaveStatusProvider />}>
          <Route path="/lists" element={<ListsPage />} />
          <Route path="/lists/:listId" element={<ListEditorPage />} />
        </Route>
      </Route>
      <Route path="/s/:shareId" element={<SharedListPage />} />
      <Route path="*" element={<NotAvailablePage />} />
    </Routes>
  )
}

export default App