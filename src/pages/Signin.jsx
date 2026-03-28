import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './Signin.css';

function Signin() {
	const navigate = useNavigate();
	const location = useLocation();
	const [form, setForm] = useState({ email: '', password: '' });
	const [error, setError] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = (event) => {
		const { name, value } = event.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setError('');
		setIsSubmitting(true);

		try {
			await api.signin(form);
			const redirectTo = location.state?.from?.pathname || '/';
			navigate(redirectTo, { replace: true });
		} catch (err) {
			setError(err.message || 'Unable to sign in. Try again.');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section className="auth-page layout-container">
			<div className="auth-card glass-panel">
				<h1 className="auth-title">Welcome Back</h1>
				<p className="auth-subtitle">Sign in to continue your learning journey.</p>
				<p className="auth-hint">Demo: jane@example.com / password123</p>

				<form className="auth-form" onSubmit={handleSubmit}>
					{error ? <p className="auth-message auth-error">{error}</p> : null}

					<label htmlFor="signin-email">Email</label>
					<input
						id="signin-email"
						name="email"
						type="email"
						placeholder="you@example.com"
						value={form.email}
						onChange={handleChange}
						autoComplete="email"
						required
					/>

					<label htmlFor="signin-password">Password</label>
					<input
						id="signin-password"
						name="password"
						type="password"
						placeholder="Enter your password"
						value={form.password}
						onChange={handleChange}
						autoComplete="current-password"
						required
					/>

					<button type="submit" className="btn btn-primary auth-submit" disabled={isSubmitting}>
						{isSubmitting ? 'Signing In...' : 'Sign In'}
					</button>
				</form>

				<p className="auth-switch">
					New here? <Link to="/signup">Create an account</Link>
				</p>
			</div>
		</section>
	);
}

export default Signin;
