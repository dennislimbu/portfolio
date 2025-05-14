import Link from "next/link"
import Image from "next/image"

const Logo = () => {
  return <Link href="/" >
    <Image
      src="/images/logo.png"
      alt="logo"
      width={100}
      height={100}
      className="w-10 h-10 object-cover"
    />
  </Link>
}

export default Logo
