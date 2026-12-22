import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import EventDetails from './components/EventDetails';
import Home from './components/Home';
import BrowseEvents from './components/BrowseEvents';
import Footer from './components/Footer';
import './App.css';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={
                    <>
                        <Header page="home" />
                        <Home />
                        <Footer />
                    </>
                } />
                <Route path="/eventDetails/:eventName" element={
                    <>
                        <Header page="eventDetails" />
                        <EventDetails />
                        <Footer />
                    </>
                } />
                <Route path="/browseEvents" element={
                    <>
                        <Header page="browseEvents" />
                        <BrowseEvents />
                        <Footer />
                    </>
                } />
            </Routes>
        </Router>
    )
}

export default App;
