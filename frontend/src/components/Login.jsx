import { useState } from "react";
import axios from 'axios'
import { BASEURL } from "../config";
import { useNavigate } from "react-router-dom";

function Login(){
    let navigate = useNavigate();
    let [ user, setUser ] = useState({
        username : "",
        userpass : ""
    })

    const changed = (e) => {
        let {name,value} = e.target;
        setUser({...user, [name]:value})
    }
    const sendData = async(e)=> {
        e.preventDefault();
        try{
            const res = await axios.post(`${BASEURL}/api/user/login`,
                user,{withCredentials:true}
            );
            localStorage.setItem("accessToken",res.data.accesstok);
            console.log(res.data)
            navigate("/home")
        }catch(err){
            console.log(err.response?.data || err.message);
        }
    };

    return (
        <>
            <form className="auth-card" onSubmit={sendData}>
                <p className="auth-title">Welcome back</p>
                <p className="auth-subtitle">Sign in to continue to your library.</p>
                <input type="email" name="useremail" placeholder="Email" aria-label="Email" autoComplete="email" onChange={changed}/>
                <input type="password" name="userpass" placeholder="Password" aria-label="Password" autoComplete="current-password" onChange={changed}/>
                <button type="submit">Sign in</button>
                <p className="auth-switch">New to the library? <a href="/">Create an account</a></p>
            </form>
        </>
    );
}

export default Login;