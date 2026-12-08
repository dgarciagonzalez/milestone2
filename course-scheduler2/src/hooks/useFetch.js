
import { useState, useEffect } from 'react'

function useFetch(url) {
    const [data, setData] = useState(null)
    const [isPending, setIsPending] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchData() {
            try {
                const token = localStorage.getItem('accessToken')

                const res = await fetch(url, {
                    headers: {
                        'Content-Type': 'application/json',
                        ...(token ? { Authorization: `Bearer ${token}` } : {})
                    }
                })

                if (!res.ok) {
                    throw new Error(`HTTP error: ${res.status}`)
                }

                const result = await res.json()

                setData(result)
                setError(null)
            } catch (err) {
                setError(err.message)
            } finally {
                setIsPending(false)
            }
        }

        setIsPending(true)
        fetchData()
    }, [url])

    return { data, isPending, error }
}

export default useFetch
