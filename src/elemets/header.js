import twitter from "../img/twitter.svg";
import github from "../img/github.svg";
import instagram from "../img/instagram.svg";
import "../css/header.css";

const Header = () => {
  return <div role="heading" className="header">
    <div role="link" className="header-logo">
      <div className="logo-line"></div>
        <a href="#">RazhaMark</a>
    </div>
    <div className="header-contact">
        <div><img title="instagram" alt="instagram" src={instagram}/></div>
        <div><img title="twitter" alt="twitter" src={twitter}/></div>
        <div><img title="github" alt="github" src={github}/></div>
    </div>
  </div>;
};

export default Header;