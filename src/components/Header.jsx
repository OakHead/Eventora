import { Link } from 'react-router-dom';

function Header({ page }) {
    return (
        <div className="header">
            <nav>
                <Link className="brand" to="/">
                    <div className="logo"></div>
                    <strong>Eventora</strong>
                </Link>
                {page == "eventDetails" && <div className="eventMenu">
                    <div className="eventLinks">
                        <Link to="/browseEvents">Browse Events</Link>
                        <button>My Registrations</button>
                    </div>
                    <button className="signOut">Sign out</button>
                </div>}

                {page == "home" && <div className="actions">
                    <Link to="/browseEvents">Browse Events</Link>
                    <button>Sign in</button>
                    <button className="primary">Create account</button>
                </div>}

                {page == "browseEvents" && <div className="eventMenu">
                    <div className="eventLinks">
                        <Link to="/browseEvents">Browse Events</Link>
                        <button>My Registrations</button>
                    </div>
                    <button className="signIn">Sign in</button>
                </div>}
            </nav>
        </div>
    )
}

export default Header;
