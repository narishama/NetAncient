import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';
export default function ProtectedRoute({ children }) { return useAuthStore(s => s.token) ? children : <Navigate to='/login' replace />; }
