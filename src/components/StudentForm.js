import React, { useState } from 'react'
import API from '../Api'

const StudentForm = () => {

    const [form, setForm] = useState({
        name: "",
        email: "",
        college:""
    })

    const handleChange = (e) => {
        setForm({...form, 
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
       const data = await API.post("/create", form)
        console.log(data)
        setForm({name: "", email:"", college:""})

    }

  return (
    <form onSubmit={handleSubmit}>
        <input name='name' placeholder='Name' value={form.name} onChange={handleChange} />
        <input name='email' placeholder='Email' value={form.email} onChange={handleChange} />
        <input name='college' placeholder='College Name' value={form.college} onChange={handleChange} />
        <button type='submit'>Submit</button>

    </form>
  )
}

export default StudentForm