import Image from "next/image";

const DevImg = ({containerStyle, imgStyle}) => {
  return ( 
    <div className={`${containerStyle}`}>
      <Image
        src="/hero/hero-img.png"
        alt="hero"
        fill priority />
    </div>
  )
}

export default DevImg
