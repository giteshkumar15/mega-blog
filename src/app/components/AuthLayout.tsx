import { useEffect } from "react";
import { useAppSelector } from "../hooks";
import { useNavigate } from "react-router";

interface AuthLayoutProps {
  children: React.ReactNode;
  authentication?: boolean;
}

function AuthLayout({ children, authentication = true }: AuthLayoutProps) {
  const authStatus = useAppSelector((state) => state.auth.status);
  const navigate = useNavigate();

  useEffect(() => {
    // TODO: make it more easy

    // if (authStatus) {
    //   navigate("/");
    // } else {
    //   navigate("/login");
    // }

    // If authStatus = false
    // true && false !== true => true && true => true
    if (authentication && authStatus !== authentication) {
      navigate("/login");
      // If authStatus = true
      // false && true !== true => false && false (THis logic may be wrong, we will check it)
    } else if (!authentication && authStatus !== authentication) {
      navigate("/");
    }
  }, [authStatus, navigate, authentication]);

  return <>{children}</>;
}

export default AuthLayout;
