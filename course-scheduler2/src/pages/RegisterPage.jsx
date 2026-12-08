import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function RegisterPage() {
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [confirm,  setConfirm]  = useState('')
    const [error,    setError]    = useState(null)
    const [success,  setSuccess]  = useState(null)
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        setError(null)
        setSuccess(null)

        if (password !== confirm)
            return setError('Passwords do not match')

        try {
            const AUTH_URL = import.meta.env.VITE_AUTH_URL
            const res = await fetch(`${AUTH_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userName, password })
            })
            const data = await res.json()
            if (!res.ok)
                return setError(data.error || 'Registration failed')

            setSuccess('Account created! Redirecting to login...')
            setTimeout(() => navigate('/login'), 2000)

        } catch (err) {
            setError('Cannot reach the server: ' + err.message)
        }
    }

    return (
        <div className="container mt-5" style={{ maxWidth: 400 }}>
            <h2>Create Account</h2>
            {error   && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input className="form-control" value={userName}
                           onChange={e => setUserName(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" value={password}
                           onChange={e => setPassword(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" value={confirm}
                           onChange={e => setConfirm(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-success w-100">
                    Create Account
                </button>
            </form>
            <p className="mt-3 text-center">
                Already have an account? <a href="/login">Log in</a>
            </p>
        </div>
    )
}
