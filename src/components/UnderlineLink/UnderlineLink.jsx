import { Link } from "react-router";
import modules from "./UnderlineLink.module.css";

function UnderlineLink({ children, to, className = "" }) {
  return <Link className={`${modules.link} ${className}`} to={to}>{children}</Link>
}

export default UnderlineLink;
