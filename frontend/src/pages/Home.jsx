import React, { useEffect, useState } from 'react'
import { useNavigate,Link } from 'react-router-dom'
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({});
    const [notices, setNotices] = useState([]);
    const [loadingNotices, setLoadingNotices] = useState(true);
    const [fetchError, setFetchError] = useState("");
    const [noticeInView, setNoticeInView] = useState(null);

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
            const response = await fetch(`http://localhost:5000/api/notices/forclass/${encodeURIComponent(user.program+"|"+user.class)}`);
            const data = await response.json();
            setLoadingNotices(false);
            if (data.success == true) {
                setNotices(data.data);
            } else {
                setFetchError(data.error);
            }
        }
        fetchNotices();
    }, [user])

    return (
        <div>
            <Header />
            <main className="home-main">


                {
                    loadingNotices ? (
                        <div className="loader-container">
                            <div className="loader">
                                <div className="loader-dot"></div>
                            </div>
                        </div>
                    ) : (
                        <div className="notices-box">

                            {
                                fetchError == "" ? (
                                    <div>
                                        {
                                            notices.length == 0 ? (
                                                <p>O notices</p>
                                            ) : notices.map((notice) => (
                                                <div onClick={() => setNoticeInView(notice)} key={notice.id} className="single-notice">
                                                    Title: {notice.title}
                                                </div>
                                            ))
                                        }
                                    </div>
                                ) : (
                                    <div className="fetch-error-box">
                                        <p>Could not fetch notices</p>
                                        <p>{fetchError}</p>
                                    </div>
                                )
                            }

                        </div>
                    )
                }
                <div className="note-in-view">
                    <hr />
                    {noticeInView ? (
                        <div className="notice">
                            <h1>{noticeInView.title}</h1>
                            <p>{noticeInView.content}</p>
                            <p><b>{new Date(noticeInView.id).toString().substring(0, 21)} by {noticeInView.sender}</b></p>
                        </div>
                    ) : (
                        
                        <div className="no-notice">
                            {loadingNotices?("your notices are now loading"):("there is no notice selected")}
                        </div>
                    )}
                </div>
                {
                    (user.role=="rep" || user.role=="lecturer") && (
                        <div className="extra-nav">
                            <Link to="/manage">MANAGE NOTICES</Link>
                        </div>
                    )
                }
                
            </main>
            <Footer/>
        </div>
    )
}

export default Home