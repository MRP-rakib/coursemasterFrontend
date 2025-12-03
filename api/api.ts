export const API = async (endpoint: string, options?: RequestInit) => {
    const url = 'http://localhost:4141'
    try {
        const res = await fetch(url + endpoint, options)
        const data = await res.json()
        if (!res.ok) throw new Error(data.message || 'api request failed')
        return data

    } catch (error) {
        console.log(error);

        throw error
    }
}