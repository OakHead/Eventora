import { Link, useParams } from 'react-router-dom';
import '../EventDetails.css';

function EventDetails() {
    const { eventName } = useParams();
    let event;

    if (eventName == "workshop") {
        event = {
            title: "Web Development Workshop",
            description: "A practical workshop for students who want to build their first web app.",
            about: "Bring a laptop. The session includes a guided exercise and time for Q&A.",
            date: "Sat 19 Dec",
            time: "10:00 AM",
            firstActivity: "Welcome and setup",
            venue: "Main Campus, Lab 2",
            availability: "12 of 30 spots left"
        };
    } else if (eventName == "showcase") {
        event = {
            title: "Student Project Showcase",
            description: "Discover what students have been building on campus.",
            about: "Explore student projects and meet the people who built them.",
            date: "Mon 21 Dec",
            time: "1:00 PM",
            firstActivity: "Student project showcase",
            venue: "Innovation Hall",
            availability: "Open"
        };
    } else if (eventName == "talk") {
        event = {
            title: "Design Portfolio Talk",
            description: "Learn how to present your design work in a portfolio.",
            about: "Explore how to choose projects and explain the design decisions behind them.",
            date: "Tue 22 Dec",
            time: "4:00 PM",
            firstActivity: "Design portfolio talk",
            venue: "Auditorium B",
            availability: "Full"
        };
    } else {
        return (
            <div className="eventDetails">
                <Link className="backToEvents" to="/browseEvents">Back to events</Link>
                <h1>Event not found</h1>
            </div>
        )
    }

    const isFull = event.availability == "Full";

    return (
        <div className="eventDetails">
            <Link className="backToEvents" to="/browseEvents">Back to events</Link>
            <h1>{event.title}</h1>
            <p>{event.description}</p>
            {isFull ? <p className="registrationFull">Event full</p> : <p className="registrationOpen">Registration open</p>}

            <div className="eventColumns">
                <div className="aboutEvent">
                    <h2>About this event</h2>
                    <p>{event.about}</p>

                    <div className="schedule">
                        <h2>Schedule</h2>
                        <p><strong>{event.time}</strong> {event.firstActivity}</p>
                        {eventName == "workshop" && <>
                            <p><strong>10:15 AM</strong> Guided workshop</p>
                            <p><strong>11:30 AM</strong> Q&A</p>
                        </>}
                    </div>
                </div>

                <div className="eventInformation">
                    <h2>Event information</h2>
                    <h3>Date and time</h3>
                    <p>{event.date} · {event.time}</p>
                    <h3>Venue</h3>
                    <p>{event.venue}</p>
                    <h3>Availability</h3>
                    <p>{event.availability}</p>

                    {!isFull && <button className="primary">Register for event</button>}
                </div>
            </div>
        </div>
    )
}

export default EventDetails;
