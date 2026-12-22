import { Link } from 'react-router-dom';
import { Form } from 'react-bootstrap';

function RegisterAccount() {
    const handleSubmit = (e) => {
        e.preventDefault();
    }

    return (
        <div className="accountCard">
            <h1>Create an account</h1>
            <p>Welcome to Eventora.</p>

            <Form onSubmit={handleSubmit}>
                <Form.Group controlId="fullName">
                    <Form.Label>Full name</Form.Label>
                    <Form.Control type="text" placeholder="Full name" />
                </Form.Group>
                <Form.Group controlId="email">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" placeholder="your email..." />
                </Form.Group>
                <Form.Group controlId="password">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Create a password" />
                </Form.Group>
                <Form.Group controlId="confirmPassword">
                    <Form.Label>Confirm password</Form.Label>
                    <Form.Control type="password" placeholder="Re-enter your password" />
                </Form.Group>
                <button type="submit" className="primary">Create account</button>
            </Form>

            <p className="accountLink">Already have an account? <Link to="/signIn">Sign in</Link></p>
        </div>
    )
}

export default RegisterAccount;
