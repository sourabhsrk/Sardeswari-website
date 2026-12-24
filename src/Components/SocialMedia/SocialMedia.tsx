import Image from "next/image";
import "./SocialMediaStyles.css";
import { InstagramIcon, FacebookIcon } from "../Common/Icons";

export default function SocialMedia() {
    const footerMedia = ['media7','media3','media8','media1','media4','media10'];
  return (
    <div className='mediaSection'>
      <h2 className="mediaHeading">Follow us on Instagram</h2>
      <div className="mediaLinks">
        <a className="insta1" href="https://www.instagram.com/sardeswari/" target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={40} color="#BD3336"/>
            <p>sardeswari</p>
        </a>
        <a className="insta2" href="https://www.instagram.com/sardeswarirestaurent/" target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={40} color="#BD3336"/>
            <p>sardeswarirestaurant</p>
        </a>
        <a className="facebook" href="https://www.facebook.com/sardeswari.sardeswari" target="_blank" rel="noopener noreferrer">
            <FacebookIcon size={40} color="blue"/>
            <p>Sardeswari Sardeswari</p>
        </a>
      </div>
      <div className="mediaImages">
        {footerMedia?.map((filename,ind)=>{
            return (
              <div key={ind} className="mediaImage">
                <Image
                  src={`/SocialMediaImages/${filename}.jpg`}
                  alt="Sardeswari restaurant Instagram post"
                  fill
                  sizes="(max-width: 500px) 50vw, 17vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            )
        })}
      </div>
    </div>
  )
}
