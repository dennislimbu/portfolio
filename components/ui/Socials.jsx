'user client'

import {
  RiGithubFill,
  RiLinkedinFill, 
} from 'react-icons/ri';

import Link from 'next/link';

//icons

const icons = [
   {
    path: '/',
    name: <RiLinkedinFill/>,
  },

   {
    path: '/',
    name: <RiGithubFill/>,
  },
]

const Socials = ({containerStyle, iconsStyles}) => {
  return (
    <div className = {` ${containerStyle}`}>
      {icons.map((icon, index) => {
        return (
          <Link href={icon.path} key={index}>
            <div className={` ${iconsStyles}`}>
              {icon.name}
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Socials
