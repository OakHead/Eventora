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
                    <Link to="/signIn">Sign in</Link>
                    <Link className="primary" to="/registerAccount">Create account</Link>
                </div>}

                {page == "browseEvents" && <div className="eventMenu">
                    <div className="eventLinks">
                        <Link to="/browseEvents">Browse Events</Link>
                        <button>My Registrations</button>
                    </div>
                    <Link className="signIn" to="/signIn">Sign in</Link>
                </div>}

                {page == "myRegistrations" && <div className="eventMenu">
                    <div className="eventLinks">
                        <button>Browse Events</button>
                        <Link to="/myRegistrations">My Registrations</Link>
                    </div>
                    <button className="signOut">Sign out</button>
                </div>}

                {page == "signIn" && <div className="actions">
                    <Link to="/registerAccount">Create account</Link>
                    <Link to="/browseEvents">Browse Events</Link>
                </div>}

                {page == "signOut" && <div className="actions">
                    <Link to="/browseEvents">Browse Events</Link>
                </div>}

                {page == "registerAccount" && <div className="actions">
                    <Link to="/">Home</Link>
                    <Link to="/browseEvents">Browse Events</Link>
                    <Link to="/signIn">Sign in</Link>
                </div>}
            </nav>
        </div>
    )
}

export default Header;
