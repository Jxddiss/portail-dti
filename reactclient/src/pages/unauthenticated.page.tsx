
import { Navigate } from "react-router-dom";
import { sendOAuthRequest } from "../services/AuthService";

interface UnAuthenticatedProps {
    authenticated: boolean
}

function UnAuthenticated({ authenticated } : UnAuthenticatedProps) {
  if (authenticated) {
    return <Navigate to='/resources' replace />;
  }

  return (
    <>
      <span>You are not authenticated - Log In first</span>
      <br />
      <button onClick={sendOAuthRequest}>Login</button>
    </>
  )
}

export default UnAuthenticated;