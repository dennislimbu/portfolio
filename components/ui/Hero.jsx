import Link from 'next/link';
import { Button } from './button';
import { Download, Send } from 'lucide-react';

import {
    RiBriefcase4Fill,
    RiTeamFill,
    RiTodoFill,
    RiArrowDownSLine,
} from 'react-icons/ri';

//components
import DevImg from './DevImg';
import Socials from './Socials';
import Badge from './Badge';


const Hero = () => {
  return (
    <section className="py-12 xl:py-24 h-[84vh] xl:pt-28 bg-white-100 bg-no-repeat 
    bg-bottom bg-cover dark:bg-none">
      <div className="container mx-auto">
        <div className="flex justify-between items-center gap-x-8">
          {/* text */}
          <div className='flex max-w-[600px] flex-col justify-center mx-auto xl:mx-0 text-center xl:text-left'>
            <div className='text-sm uppercase font-semibold mb-4 text-primary tracking-[4px]'>
              Full Stack Developer
            </div>
            <h1 className='h1'>
              Hello, my name is Dennis Limbu
            </h1>
            <p className='subtitle max-w-[490px] mx-auto xl:mx-0'>
              Welcome to my portfolio website! I'm a BSc (Hons) Computing 
              graduate and certified Full Stack Developer with hands-on 
              experience building accessible, user-focused web 
              applications. Skilled in front-end design and full stack 
              development using HTML5, CSS3, JavaScript, Django, and 
              PostgreSQL.
            </p>

            {/* button */}
            <div className='flex flex-col gap-y-3 md:flex-row gap-x-3 mx-auto xl:mx-0 mb-12'>
              <Link href='/contact/'> 
                <Button className='gap-x-2'>
                  Contact Me <Send size={18} />
                </Button>
              </Link>
              <Button variant='secondary' className='gap-x-2'>
                  Download CV <Download size={18} />
                </Button>
            </div>
            {/* socials */}

            <Socials 
              containerStyle= 'flex gap-x-6 mx-auto xl:mx-0'
              iconsStyles=' text-foreground text-[22px] hover:text-primary transition-all' />
          </div>

          {/* image */}
          <div className='hidden xl:flex relative'>
            <div className='bg-hero-shape1 dark:bg-hero-shape2
              w-[500px] h-[500px] bg-no-repeat absolute -top-1 -right-2'>
              <DevImg containerStyle= 
                'w-[51px] h-[462px] bg-no-repeat relative bg-bottom bg-cover'
                imgSrc = '/hero/hero-img.png'/>
            </div>
          </div>
          <div className="hidden md:flex absolute left-2/4 bottom-44 xl:bottom-12">
            <RiArrowDownSLine className="text-3xl text-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
