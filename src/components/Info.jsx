import profileImg from "../images/profile.png"
import emailIcon from "../images/g.png"
import l from "../images/l.png"
export default function Info() {
    return (
        <>
            <div className="info">
                <img src={profileImg} alt="profile" className="info-img"/>
                <h1> Abhirami P</h1>
                <h2>Full-Stack Developer</h2>
                <p>abhiramip.website</p>
            </div>
            <div className="buttons">
                <button className="email-btn" ><img src={emailIcon}/>Email</button>
                <button className="LinkedIn-btn"><img src={l}/>LinkedIn</button>
            </div>
        </>
    )
}