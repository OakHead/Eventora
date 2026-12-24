import '../MyRegistrations.css';

function MyRegistrations() {
    return (
        <div className="myRegistrations">
            <h1>My Registrations</h1>
            <p>See and manage the events you've signed up for.</p>

            <p className="registrationMessage">Registration submitted. You can find your booking below.</p>

            <table>
                <thead>
                    <tr>
                        <th className="eventColumn">Event</th>
                        <th>Date and time</th>
                        <th>Venue</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Web Development Workshop</strong></td>
                        <td>Sat 19 Dec · 10:00 AM</td>
                        <td>Main Campus, Lab 2</td>
                        <td><strong className="confirmed">Confirmed</strong></td>
                        <td><button className="cancelRegistration">Cancel registration</button></td>
                    </tr>
                    <tr>
                        <td><strong>Community Networking</strong></td>
                        <td>Fri 11 Dec · 2:00 PM</td>
                        <td>Innovation Hall</td>
                        <td><strong className="cancelled">Cancelled</strong></td>
                        <td className="noAction">—</td>
                    </tr>
                </tbody>
            </table>

            <button className="primary">Browse more events</button>
        </div>
    )
}

export default MyRegistrations;
