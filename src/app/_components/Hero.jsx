import React from 'react'

import Image from 'next/image'
import {WhatsappLogo} from '@phosphor-icons/react/dist/ssr'
import DogHero from '../../../public/hero-dog.webp'
import CatHero from '../../../public/cat-hero.png'


export function Hero() {
  return (
    <section className='bg-[#E84C3D] text-white relative overflow-hidden'>
      
      <div className='absolute inset-0 '>
        <Image
          src={DogHero}
          alt='Chachorro'
          fill
          sizes="90vw"
          priority
          className='object-cover opacity-60 lg:hidden '
         />
         <div className='absolute inset-0 bg-black opacity-60 md:hidden'></div>
      </div>

      <div className='container mx-auto pt-16 pb-16 md:pb-0 px-4 relative'>
        
        <article className='grid grid-cols-1 lg:grid-cols-2 gap-8 '>
          
          <div className='space-y-6'>
            <h1 className='md:text-4xl text-3xl font-bold leading-10'data-aos="fade-down" >Seu pet merece cuidado e atenção especial.</h1>
            
            <p className='lg:text-lg' data-aos="fade-right">Oferecemos os melhores serviços para garantir o bem-estar e a felicidade do seu amigo de quatro patas</p>

            <a target='_blank' 
              data-aos="fade-up" 
              data-aos-delay="400"
              className=' w-fit bg-green-500 px-5 py-2 rounded-md font-semibold flex items-center justify-center gap-2'
              href="https://wa.me/">
                 <WhatsappLogo className='w-5 h-5' />
                     Contato via WhatsApp
            </a>
            
            <div className='mt-8'>
              <p className='text-sm mb-4 flex items-center gap-1'> 
                <b className='bg-black text-white px-2 py-1 rounded-md'>5%</b>
               de desconto na primeira compra.
              </p>

               <div className='flex mt-4'>
                <div className='w-32 h-32 aspect-square relative hidden lg:block'>
                  <Image 
                    src={CatHero} 
                    alt='Gato'
                    quality={100}
                    sizes='300px'
                    className='object-contain'
                    fill
                  />
                </div>
               </div>
            </div>
          </div>

          <div className='hidden md:block h-full relative'>
            <Image 
            className='object-contain ' 
            src={DogHero} 
            alt="Cachorro" 
            fill 
            sizes="(max-width: 768px) 0vw , 50vw"
            quality={100}
            priority
            />
            
          </div>
        </article>
      </div>
    </section>
  )
}
            


