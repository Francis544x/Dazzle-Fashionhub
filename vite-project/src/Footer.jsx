import Logo from './assets/Logo.jpeg';
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
function Footer({ onAboutClick }) {
    return (
        <div className='foot-container'>
            <div className='Brand'>
                <h3><span className='log'><img src={Logo} alt="Dazzle Fashion Logo" /></span>DazzlePro <span className="Fashion">Fashion</span>Hub</h3>
            </div>

            <div className='Info'>
                <h3>Company</h3>
                <div className='information'>
                    <ul>
                        <li><a href="#about" onClick={(e) => { e.preventDefault(); onAboutClick && onAboutClick(); }}>About Us</a></li>
                        <li><a href="https://linktr.ee/DazzleFashionHub">Contact Us</a></li>
                    </ul>
                </div>
            </div>

            <div className='Medias'>
                <h3>Follow us</h3>
                <div className='Socials'>
                    <ul>
                        <li><a href="http://wa.me/2348105744208"><FaWhatsapp /></a></li>
                        <li><a href="https://www.instagram.com/dazzlefashionhub1?igsh=MXYzdmdpenVreDh1Mg==&utm_source=ig_contact_invite"><FaInstagram /></a></li>
                        <li><a href="https://www.tiktok.com/@dazzlepro?_r=1&_t=ZS-935qCL9UpDV"><FaTiktok /></a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Footer;
