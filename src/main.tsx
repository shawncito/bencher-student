import React from 'react';
import ReactDOM from 'react-dom/client';
import { StateProvider } from './store';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import {
  AuthWrapper,
  ProtectedRoute,
} from "@/components/auth"
import {
  Home,
  Profile,
  ViewPass,
  NotFoundPage,
  TokenLogin,
} from "@/pages";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StateProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/404" element={<NotFoundPage />} />
          {/* Ruta pública para login con token */}
          <Route path="/auth/token-login" element={<TokenLogin />} />
          <Route element={<AuthWrapper />}>
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Home />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/pass/:id" element={<ViewPass />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </BrowserRouter>
    </StateProvider>
  </React.StrictMode>,
);
