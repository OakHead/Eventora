import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import BrowseEvents from './components/BrowseEvents';
import SignIn from './components/SignIn';
import RegisterAccount from './components/RegisterAccount';
import SignOut from './components/SignOut';
import Footer from './components/Footer';
import './App.css';
import './Account.css';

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
                <Route path="/browseEvents" element={
                    <>
                        <Header page="browseEvents" />
                        <BrowseEvents />
                        <Footer />
                    </>
                } />
                <Route path="/signIn" element={
                    <div className="accountPage">
                        <Header page="signIn" />
                        <SignIn />
                        <Footer />
                    </div>
                } />
                <Route path="/signOut" element={
                    <div className="accountPage">
                        <Header page="signOut" />
                        <SignOut />
                        <Footer />
                    </div>
                } />
                <Route path="/registerAccount" element={
                    <div className="accountPage registerPage">
                        <Header page="registerAccount" />
                        <RegisterAccount />
                        <Footer />
                    </div>
                } />
            </Routes>
        </Router>
    )
}

export default App;
