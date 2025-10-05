import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { PiInstagramLogoFill } from "react-icons/pi";

export default function Footer() {
  return (
    <section id="footer">
      <div className="container">
        <div className="row">
          <div className="col">
            <h2>Get In Touch</h2>
            <p>Lorem ipsum dolor sit amet.</p>

            <div className="social">
              <a href="#">
                <FaFacebook />
              </a>

              <a href="#">
                <PiInstagramLogoFill />
              </a>

              <a href="#">
                <FaSquareXTwitter />
              </a>
            </div>
          </div>

          <div className="col">
            <h2>Company info</h2>
            <ul>
              <li>
                <a href="#">About Us</a>
                <a href="#">Carrier</a>
                <a href="#">We are hiring blog</a>
                <a href="#">Blog</a>
              </li>
            </ul>
          </div>

          <div className="col">
            <h2>Features</h2>
            <ul>
              <li>
                <a href="#">Business Markting</a>
                <a href="#">Business Markting</a>
                <a href="#">Live Chat</a>
                <a href="#">Unlimited Support</a>
              </li>
            </ul>
          </div>

          <div className="col">
            <h2>Resoures</h2>
            <ul>
              <li>
                <a href="#">IOS & Android</a>
                <a href="#">Watc a Demo</a>
                <a href="#">Customers</a>
                <a href="#">Api</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="copyRight">
        <p>
          &copy; 2025 | All right reserved by{""}
          <a href="#" target="_blanck">
            <strong className="text-primary"> Moaz Elashry </strong>
          </a>
        </p>
      </div>
    </section>
  );
}
