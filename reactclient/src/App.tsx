import { useEffect, useState } from 'react';
import { getUser, logout } from './services/AuthService'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UnAuthenticated from './pages/unauthenticated.page';
import ProtectedRoute from './components/ProtectedRoute';
import OAuthCallback from './pages/oauth-callback.page';
import { User } from 'oidc-client-ts';


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({} as User | null);
  const [isLoading, setIsLoading] = useState(true);
  const [userInfo, setUserInfo] = useState("")

  async function fetchData() {
    const user = await getUser();
    const accessToken = user?.access_token;

    setUser(user);

    if (accessToken) {
      setIsAuthenticated(true);
    }

    setIsLoading(false);
  }

  async function fetchUserInfo() {
    const accessToken = user?.access_token

    if(accessToken){
      await fetch("https://localhost:7000/connect/userinfo", {
        headers:{
          "Authorization":`Bearer ${accessToken}`
        }
      }).then(response => response.json())
      .then(data => setUserInfo(JSON.stringify(data)))
    }

  }

  useEffect(() => {
    fetchData();
  }, [isAuthenticated]);

  if (isLoading) {
    return (<>Loading...</>)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/'} element={<UnAuthenticated authenticated={isAuthenticated} />} />

        <Route path={'/resources'} element={
          <ProtectedRoute authenticated={isAuthenticated} redirectPath='/'>
            <span>Authenticated OAuth Server result: {JSON.stringify(user)}</span>
            <br />
            <br />
            <br />
            <span>Refresh Token: {user?.refresh_token}</span>
            <br />
            <br />
            <br />
            <button onClick={logout}>Log out</button>

            <button onClick={fetchUserInfo}>Fetch user info</button>
            <br />
            <br />
            <br />
            <span>Refresh Token: {userInfo}</span>
            <br />
            <br />
            <br />
          </ProtectedRoute>
        } />

        <Route path='/oauth/callback' element={<OAuthCallback setIsAuthenticated={setIsAuthenticated} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;