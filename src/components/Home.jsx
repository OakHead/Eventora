function Home() {
    return (
        <div className="home">
            <div className="hero">
                <div>
                    <p className="pageLocation">HOME</p>
                    <h1>Find your next event</h1>
                    <p>Browse upcoming events and register for the ones you want to attend.</p>
                    <div className="actions">
                        <a className="primary" href="#explore">Browse Events</a>
                        <button>Create account</button>
                    </div>
                </div>
                <div className="tickets"></div>
            </div>

            <div id="explore">
                <h2>Explore events</h2>
                <p>See what’s coming up and find something that interests you.</p>
                <div className="categories">
                    <div className="category">
                        <h3>Workshops</h3>
                        <p>Build a skill with hands-on sessions.</p>
                        <button className="browse">Browse events</button>
                    </div>
                    <div className="category">
                        <h3>Talks</h3>
                        <p>Hear from speakers and guest experts.</p>
                        <button className="browse">Browse events</button>
                    </div>
                    <div className="category">
                        <h3>Community events</h3>
                        <p>Meet people with shared interests.</p>
                        <button className="browse">Browse events</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home;
