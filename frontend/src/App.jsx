import { AuthProvider, useAuth } from './AuthContext';
import AuthForm from './components/AuthForm';
import NotesApp from './components/NotesApp';

function Gate() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <p className="animate-pulse text-sm text-muted">Checking session…</p>
      </div>
    );
  }

  return user ? <NotesApp /> : <AuthForm />;
}

export default function App() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  );
}
