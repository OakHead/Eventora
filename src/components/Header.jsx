function Header() {
    return (
        <div className="header">
            <nav>
                <div className="brand">
                    <div className="logo"></div>
                    <strong>Eventora</strong>
                </div>
                <div className="actions">
                    <a href="#explore">Browse Events</a>
                    <button>Sign in</button>
                    <button className="primary">Create account</button>
                </div>
            </nav>
        </div>
    )
}

export default Header;
