import { createRoot } from 'react-dom/client';
import { redirectReloadToHome } from './utils/navigationGuard.ts';
import App from './App.tsx';
import './index.css';

// Redirect any full browser page refresh on non-home routes straight to "/" before React mounts.
redirectReloadToHome();

createRoot(document.getElementById('root')!).render(<App />);
