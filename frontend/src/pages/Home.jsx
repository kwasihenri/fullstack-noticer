import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({});
    const [notices, setNotices] = useState([]);
    const [loadingNotices, setLoadingNotices] = useState(true);
    const [noticeInView, setNoticeInView]=useState(null);

    useEffect(() => {
        const rawUser = sessionStorage.getItem("user");
        const userInSessionStorage = rawUser ? JSON.parse(rawUser) : null;
        // console.log(userInSessionStorage);
        if (userInSessionStorage) {
            setUser(userInSessionStorage);
            // fetchNotices();
        } else {
            navigate('/signin');
        }
    }, [])

    useEffect(() => {
        const fetchNotices = async () => {
            console.log(encodeURIComponent(user.class));
            const response = await fetch(`http://localhost:5000/api/notices/forclass/${encodeURIComponent(user.class)}`);
            const data = await response.json();
            setLoadingNotices(false);
            if (data.success == true) {
                setNotices(data.data);
            } else {

            }
        }
        fetchNotices();
    }, [user])

    return (
        <>
            <div>Home</div>


            {
                loadingNotices ? (
                    <div className="loader-container">
                        <div className="loader">...</div>
                    </div>
                ) : (
                    <div className="notices-box">{
                        notices.length == 0 ? (
                            <>O notices</>
                        ) : notices.map((notice)=>(
                            <div onClick={()=>setNoticeInView(notice)} key={notice.id} className="single-notice">
                                Title: {notice.title}
                            </div>
                        ))
                    }
                    </div>
                )
            }
            <div className="note-in-view">
                {noticeInView?(
                    <div className="notice">
                        <h1>{noticeInView.title}</h1>
                        <p>{noticeInView.content}</p>
                        <p><b>{new Date(noticeInView.id).toString().substring(0,21) } by {noticeInView.sender}</b></p>
                    </div>
                ):(
                    <div className="no-notice">
                        there is no notice selected
                    </div>
                )}
            </div>

        </>
    )
}

export default Home