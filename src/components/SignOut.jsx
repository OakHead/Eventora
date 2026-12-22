import { Link } from 'react-router-dom';

function SignOut() {
    return (
        <div className="accountCard">
            <h1>Sign out?</h1>
            <p>Confirm to end your session and return to sign-in.</p>
            <p className="signOutNote">Your event registrations and changes are saved.</p>

            {/* These links only change pages while sign-in is a preview. */}
            <div className="actions">
                <Link to="/browseEvents">Stay signed in</Link>
                <Link className="primary" to="/signIn">Sign out</Link>
            </div>
        </div>
    )
}

export default SignOut;
