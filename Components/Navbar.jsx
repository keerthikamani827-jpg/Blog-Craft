
function Navbar() {
    return (
        <nav className="navbar">

            <h2>BlogCraft</h2>

            <div className="nav-links">
                <a href="/">Home</a>
                <a href="#blogs">Blogs</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </div>

            <div className="nav-buttons">
                <a href="#login">Login</a>
                <button>Sign Up</button>
            </div>

        </nav>
    );
}

export default Navbar;
