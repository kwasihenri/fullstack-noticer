import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'


const Signin = () => {
    // const [stdudentData, setStudentData] = useState({});
    const [stdudentData, setStudentData] = useState({password:"123",studentId:"BC/ITS/24/212"});
    const [errMsg, setErrMsg ] = useState("");
    const navigate = useNavigate();
    useEffect(() => {
            const rawUser = sessionStorage.getItem("user");
            const userInSessionStorage = rawUser ? JSON.parse(rawUser) : null;
            // console.log(userInSessionStorage);
            if (userInSessionStorage) {
                sessionStorage.removeItem("user");
                // fetchNotices();
            }
        }, []);
    const verifyStudent = async (e) => {
        e.preventDefault();
        try{
            setErrMsg("");
        const response = await fetch("http://localhost:5000/api/users/verifyStudent", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(stdudentData)
        })
        const data = await response.json();
        if(data.success==true){
            setErrMsg("Login Successful...");
            sessionStorage.setItem("user", JSON.stringify(data.data));
                // console.log(data.data);
            setTimeout(()=>{
                
                setErrMsg("");
                navigate("/")
            }, 2000);
        }else{
            setErrMsg(data.error);
        }
        }catch(error){
            setErrMsg("Something went wrong!")
        }
    }

  return (
    <div className="signin-container">
        <div className="signin-card">
            <div className="signin-header">
                <h1>Welcome Back</h1>
                <p>Sign in to access your notices</p>
            </div>
            <form className="signin-form" onSubmit={(e)=>verifyStudent(e)}>
                <div className="error-message" style={errMsg!=""?{display: "block"}:{display: "none"}}>
                    {errMsg}
                </div>
                <div className="form-group">
                    <label htmlFor="studentId">Student ID</label>
                    <input
                        id="studentId"
                        type="text"
                        value={stdudentData.studentId || ""}
                        onChange={(e)=>setStudentData({...stdudentData, studentId: e.target.value})}
                        placeholder='Enter your student ID'
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={stdudentData.password || ""}
                        onChange={(e)=>setStudentData({...stdudentData, password: e.target.value})}
                        placeholder='Enter your password'
                        required
                    />
                </div>
                <button type="submit" className="signin-btn">Sign In</button>
            </form>
        </div>
    </div>
  )
}

export default Signin