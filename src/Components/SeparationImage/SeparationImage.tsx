import Image from "next/image"
import "./SeparationImageStyles.css";

export default function SeparationImage() {
  return (
    <div className="separationImage">
        <Image
          src="/contactbg.jpg"
          alt="Indian dishes and spices on a table"
          fill
          sizes="100vw"
          quality={60}
          style={{ objectFit: "cover" }}
        />
    </div>
  )
}
