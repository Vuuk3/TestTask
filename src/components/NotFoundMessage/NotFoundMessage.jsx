import UnderlineLink from "../UnderlineLink/UnderlineLink.jsx";
import modules from "./NotFoundMessage.module.css";

function NotFoundMessage({ message, backLink, backLinkText }) {
  return <div className={modules.container}>
    <h1>{message}</h1>
    <UnderlineLink to={backLink}>{backLinkText}</UnderlineLink>
  </div>
}

export default NotFoundMessage;
