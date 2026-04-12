function Navigation({ onAboutClick }) {
    return (
        <nav>
            <h2>DazzlePro <span className="Fashion">Fashion</span> Hub</h2>
            <div className="nav-links">
                <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); onAboutClick && onAboutClick(); }}>About</a></li>
                <li><a href="#">Contact</a></li>
            </ul>

            </div>
        </nav>
    );
}

export default Navigation;
