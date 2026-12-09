import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Publicacoes } from './site/Publicacoes'
import { Site } from './site/Site'

export default function App() {
  const { search, hash } = useLocation()
  const inicio = { pathname: '/', search, hash }

  return (
    <Routes>
      <Route path="/" element={<Site />} />
      <Route path="/fundo" element={<Site />} />
      <Route path="/qubit" element={<Navigate to={inicio} replace />} />
      <Route path="/atomo" element={<Navigate to={inicio} replace />} />
      <Route path="/publicacoes" element={<Publicacoes />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
