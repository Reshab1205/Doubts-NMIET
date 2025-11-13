import axios from 'axios'

// const API = axios.create({ baseURL: 'http://localhost:8080/api/students'});

const API = axios.create({ baseURL: 'https://doubts-nmiet-server.onrender.com/api/students'})

export default API