import { useState } from "react";
import axios from "axios";
import { BASEURL } from "../config";
import { useNavigate } from "react-router-dom";

function Register(){
    const navigate = useNavigate();
    let [user,setUser] = useState({
        username:"",
        useremail:"",
        userpass:""
    })
    const [error, setError] = useState("");

    const changed = (e) => {
        let {name,value} = e.target;
        setUser({...user, [name]:value});
    }
    const sendData = async(e) => {
        e.preventDefault();
        setError("");
        try{
            const res = await axios.post(`${BASEURL}/api/user/register`,
                user
            )
            console.log(res.data)
            navigate("/login")
        }catch(err){
            const message = err.response?.data?.message || err.message;
            setError(message);
            console.error(message);
        }
    }

    return (
        <>
            <form className="auth-card" onSubmit={sendData}>
                <p className="auth-title">Create your account</p>
                <p className="auth-subtitle">Register to browse the library.</p>
                <input type="text" name="username" placeholder="Name" aria-label="Name" autoComplete="name" onChange={changed} required/>
                <input type="email" name="useremail" placeholder="Email" aria-label="Email" autoComplete="email" onChange={changed} required/>
                <input type="password" name="userpass" placeholder="Password" aria-label="Password" autoComplete="new-password" onChange={changed} required/>
                {error && <p role="alert">{error}</p>}
                <button type="submit">Create account</button>
                <p className="auth-switch">Already registered? <a href="/login">Sign in</a></p>
            </form>
        </>
    );
}

export default Register;
