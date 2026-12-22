import { Link } from 'react-router-dom';
import '../BrowseEvents.css';

function BrowseEvents() {
    return (
        <div className="browseEvents">
            <h1>Browse Events</h1>
            <p>Find workshops, talks, and community events.</p>
            <div className="searchBar">
                <input type="text" placeholder="Search events" aria-label="Search events" />
                <select aria-label="Event category">
                    <option>All categories</option>
                    <option>Workshop</option>
                    <option>Showcase</option>
                    <option>Talk</option>
                </select>
                <select aria-label="Event time">
                    <option>Upcoming</option>
                    <option>Past</option>
                </select>
                <button className="searchButton">Search</button>
            </div>

            <h2>3 upcoming events</h2>
            <div className="eventList">
                <div className="eventCard">
                    <p className="workshop">WORKSHOP</p>
                    <div className="eventInfo">
                        <h3>Web Development Workshop</h3>
                        <p>Sat 19 Dec · 10:00 AM</p>
                        <p>Main Campus, Lab 2</p>
                        <p className="spotsLeft">12 spots left</p>
                        <Link className="viewDetails" to="/eventDetails/workshop">View details</Link>
                    </div>
                </div>

                <div className="eventCard">
                    <p className="showcase">SHOWCASE</p>
                    <div className="eventInfo">
                        <h3>Student Project Showcase</h3>
                        <p>Mon 21 Dec · 1:00 PM</p>
                        <p>Innovation Hall</p>
                        <p className="open">Open</p>
                        <Link className="viewDetails" to="/eventDetails/showcase">View details</Link>
                    </div>
                </div>

                <div className="eventCard">
                    <p className="talk">TALK</p>
                    <div className="eventInfo">
                        <h3>Design Portfolio Talk</h3>
                        <p>Tue 22 Dec · 4:00 PM</p>
                        <p>Auditorium B</p>
                        <p className="full">Full</p>
                        <Link className="viewDetails" to="/eventDetails/talk">View details</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BrowseEvents;
