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
    }

  return (
    <div className="view-container" onSubmit={(e)=>verifyStudent(e)}>
        <form action="">
            <p style={errMsg!=""?{display: "block"}:{display: "none"}} className="error-msg">{errMsg}</p>
            <input  type="text" value={stdudentData.studentId || ""} onChange={(e)=>setStudentData({...stdudentData, studentId: e.target.value})} placeholder='studentId' />
            <input  type="password" value={stdudentData.password || ""} onChange={(e)=>setStudentData({...stdudentData, password: e.target.value})} placeholder='password' />
            <button type="submit">Sign In</button>
        </form>
    </div>
  )
}

export default Signin