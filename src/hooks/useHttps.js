/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

const useHttps = (url) => {
    const [data, setData] = useState([])
    const [error, setError] = useState(null)
    const [loader, setLoader] = useState(null)

    useEffect(() => {
        setLoader(true)
        fetch(url)

            .then((raf) => raf.json())

            .then((data) => {
                setData(data)
                setLoader(false)
            })

            .catch((err) => {
                setError(err.message)
                setLoader(false)
            })
    }, [])

    return {
        data,
        error,
        loader
    }
}

export default useHttps