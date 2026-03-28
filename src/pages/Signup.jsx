import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './Signup.css';

function Signup() {
	const navigate = useNavigate();
	const [form, setForm] = useState({ name: '', email: '', password: '' });
	const [error, setError] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = (event) => {
		const { name, value } = event.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setError('');

		if (form.name.trim().length < 2) {
			setError('Please enter your full name.');
			return;
		}

		setIsSubmitting(true);
		try {
			await api.signup(form);
			navigate('/', { replace: true });
		} catch (err) {
			setError(err.message || 'Unable to sign up. Try again.');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section className="auth-page layout-container">
			<div className="auth-card glass-panel">
				<h1 className="auth-title">Create Your Account</h1>
				<p className="auth-subtitle">Join now and start tracking your progress.</p>

				<form className="auth-form" onSubmit={handleSubmit}>
					{error ? <p className="auth-message auth-error">{error}</p> : null}

					<label htmlFor="signup-name">Full Name</label>
					<input
						id="signup-name"
						name="name"
						type="text"
						placeholder="Jane Doe"
						value={form.name}
						onChange={handleChange}
						autoComplete="name"
						required
					/>

					<label htmlFor="signup-email">Email</label>
					<input
						id="signup-email"
						name="email"
						type="email"
						placeholder="you@example.com"
						value={form.email}
						onChange={handleChange}
						autoComplete="email"
						required
					/>

					<label htmlFor="signup-password">Password</label>
					<input
						id="signup-password"
						name="password"
						type="password"
						placeholder="Create a password"
						value={form.password}
						onChange={handleChange}
						autoComplete="new-password"
						required
						minLength={8}
					/>

					<button type="submit" className="btn btn-primary auth-submit" disabled={isSubmitting}>
						{isSubmitting ? 'Creating Account...' : 'Sign Up'}
					</button>
				</form>

				<p className="auth-switch">
					Already have an account? <Link to="/signin">Sign in</Link>
				</p>
			</div>
		</section>
	);
}

export default Signup;
