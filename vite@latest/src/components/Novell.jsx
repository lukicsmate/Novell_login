import { useState } from 'react'

const initialFormData = {
    userName: '',
    Password:'',
    City:'',
    role: '',
    WebServer:'',
    Mail: false,
    Payroll: false,
    Self_service: false
}

export default function Novell(){
    const [formData, setFormData] = useState(initialFormData)
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
    }

    const handleReset = () => {
        setFormData(initialFormData)
    }

    return(
        <form onSubmit={handleSubmit} onReset={handleReset}>
        <table>
            <tbody>

            <tr>
                <td>userName</td>
                <td><input type="text" name="userName" value={formData.userName} onChange={handleChange} /></td>
            </tr>

            <tr>
                <td>Password</td>
                <td><input type="password" name="Password" value={formData.Password} onChange={handleChange} /></td>
            </tr>
                        
            <tr>
                <td>City of Employment</td>
                <td><input type="text" name="City" value={formData.City} onChange={handleChange} /></td>
            </tr>
            <td>Web Server</td>
                <td>
                    <select name="WebServer" value={formData.WebServer} onChange={handleChange}>
                        <option value="">Choose a Server</option>
                        <option value="Server1">Server1</option>
                        <option value="Server2">Server2</option>
                    </select>
                </td>
            <tr>
                <td>your role:</td>
                <td>
                    <div className='radio-group' name="role" value={formData.role} onChange={handleChange}>
                        <label><input type="radio" name="role" value="Admin" checked={formData.role === 'Admin'} onChange={handleChange}/> Admin</label>
                        <label><input type="radio" name="role" value="Engineer" checked={formData.role === 'Engineer'} onChange={handleChange}/> Engineer</label>
                        <label><input type="radio" name="role" value="Manager" checked={formData.role === 'Manager'} onChange={handleChange}/> Manager</label>
                        <label><input type="radio" name="role" value="Guest" checked={formData.role === 'Guest'} onChange={handleChange}/> Guest</label>
                    </div>
                </td>
            </tr>

            <tr>
                <td>Single Sign-on to the following</td>
                <td>
                    <div className="checkbox-group">
                        <label><input type="checkbox" name="Mail" checked={formData.Mail} onChange={handleChange}/> Mail</label>
                        <label><input type="checkbox" name="Payroll" checked={formData.Payroll} onChange={handleChange}/> Payroll</label>
                        <label><input type="checkbox" name="Self_service" checked={formData.Self_service} onChange={handleChange}/> Self-service</label>

                    </div>
                </td>
            </tr>


            <tr>
                <td colSpan="2" className="button-row">
                    <input type="submit" value="Login"/>
                </td>
                <td colSpan="2" className="button-row">
                    <input type="reset" value="Reset"/>
                </td>
            </tr>
            </tbody>
        </table>
        </form>
    )
}