import axios from "axios"
const API = axios.create({
    baseURL : "https://mess-mate-oio6.vercel.app"
})

export default API;