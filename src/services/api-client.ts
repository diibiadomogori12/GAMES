import axios from "axios"

export default axios.create({
    baseURL :'https://api.rawg.io/api',
    params : {
        key :'30e9484db4d946c6b90e59357c867fcd'
    }
})