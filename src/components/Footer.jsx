import f from '../images/Facebook.png'
import i from '../images/Instagram Circle.png'
import g from '../images/GitHub.png'
export default function Footer() {
    return (
        <>
            <div className="footer">
                <img src={f} alt="f"/>
                <img src={i} alt="i"/>
                <img src={g} alt="g"/>
            </div>

        </>
    )
}