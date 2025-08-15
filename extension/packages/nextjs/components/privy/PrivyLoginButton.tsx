"use client";

import { usePrivy } from "@privy-io/react-auth";

export const PrivyLoginButton = () => {
  const { ready, authenticated, login, logout } = usePrivy();

  if (!ready) return null;

  if (authenticated) {
    return (
      <button className="btn btn-primary btn-sm" type="button" onClick={logout}>
        Logout
      </button>
    );
  }

  return (
    <button className="btn btn-primary btn-sm" type="button" onClick={login}>
      Login
    </button>
  );
};

export default PrivyLoginButton;
