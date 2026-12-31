const Navbar = () => {
    return (
        <nav>
            <h2>BlogSpace</h2>

            <a href="/" onClick={(e) => e.preventDefault()}>Home</a>
            <a href="#" onClick={(e) => e.preventDefault()}>About</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Contact</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Login</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Signup</a>
        </nav>
    )
}

export default <Navbarr></Navbarr>