import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function RegisterPage() {
    const AUTH_URL = import.meta.env.VITE_AUTH_URL

    async function handleSubmit(e) {
        e.preventDefault()
        const res = await fetch(`${AUTH_URL}/register`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({userName, password})
        })
        const data = await res.json()
        if (!res.ok) {
            setError(data.error || 'Registration failed')
            return
        }
        navigate('/login')
    }
}
export default RegisterPage;