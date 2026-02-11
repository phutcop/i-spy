import { useAuth } from "./auth/AuthContext";
import Login from "./auth/Login";
import Layout from "./components/Layout";

export default function App() {
  const { user } = useAuth();

  if (!user) {
    return <Login />;
  }

  return <Layout />;
}
