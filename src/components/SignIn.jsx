import { Form } from 'react-bootstrap';

function SignIn() {
    const handleSubmit = (e) => {
        e.preventDefault();
    }

    return (
        <div className="accountCard signInCard">
            <h1>Sign in</h1>

            <Form onSubmit={handleSubmit}>
                <Form.Group controlId="email">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" placeholder="your email..." />
                </Form.Group>
                <Form.Group controlId="password">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="your password..." />
                </Form.Group>

                <button type="submit" className="primary">Sign in</button>
            </Form>
        </div>
    )
}

export default SignIn;
