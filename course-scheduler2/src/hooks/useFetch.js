import {useState, useEffect} from 'react'
import {data} from "react-router-dom";

function useFetch(url) {
    const [data, setData] = useState(null)
    const [isPending, setIsPending] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchData() {
            const token = localStorage.getItem('accessToken')
            const res = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? {Authorization: `Bearer ${token}`} : {})
                }
            })
            const timer = setTimeout(() => {
                fetch(url)
                    .then(resp => {
                        if (!resp.ok) {
                            throw new Error(`HTTP error: ${resp.status}`)
                        }
                        return resp.json()
                    })
                    .then(data => {
                        setData(data)
                        setIsPending(false)
                        setError(null)
                    })
                    .catch(err => {
                        setError(err.message)
                        setIsPending(false)
                    })
            }, 2000)
            return () => clearTimeout(timer)
        }

        fetchData()
    }, [url])
    return {data, isPending, error}
}


export default useFetch