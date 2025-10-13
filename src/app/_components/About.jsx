import Image from 'next/image'
import React from 'react'
import About1Img from '../../../public/about-1.png'
import About2Img from '../../../public/about-2.png'
import { Check, MapPin } from 'lucide-react'
import {WhatsappLogo} from '@phosphor-icons/react/dist/ssr'

export function About() {
  return (
    <section className='bg-[#FDF6ec] py-16'>

        <div className=' relative container mx-auto px-5'>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center '>

            <div className='relative'  data-aos="fade-up-right"  data-aos-delay="300">
             <div className='relative w-full h-[350px] rounded-3xl overflow-hidden '>
                <Image 
                  src={About1Img}
                  alt='foto do cachorro e um gato'
                  quality={100}
                  className='object-cover duration-300 transition-transform  hover:scale-110'
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 600px"
                 
                />
             </div>
            
             <div className='absolute w-35 h-35 rounded-lg right-4 -bottom-8 border-4 border-white overflow-hidden '>
                <Image 
                  src={About2Img}
                  alt='foto de um gato'
                  quality={100}
                  fill
                  sizes="150px"
    
                />
             </div>
            </div> 

            <div className='space-y-6 mt-10' data-aos="fade-up-left"  data-aos-delay="300" >
            <h2 className='text-4xl font-bold'>SOBRE</h2>
            
            <p>Cuidamos com carinho e dedicação da saúde e bem-estar do seu pet, oferecendo 
              atendimento de qualidade para garantir mais alegria e vida saudável ao seu melhor amigo.
            </p>

            <ul className='space-y-4'>
              <li className='flex items-center gap-2'> 
                <Check className='text-red-500'/> 
                Aberto desde 2006.
              </li>
              <li className='flex items-center gap-2'> 
                <Check className='text-red-500'/> 
                Equipe com mais de 10 veterinários.
              </li>
              <li className='flex items-center gap-2'> 
                <Check className='text-red-500'/> 
                Qualidade é nossa prioridade.
              </li>
            </ul>

            <div className='flex gap-2'>
               <a target='_blank' href="https://wa.me/" className='bg-[#E84C3D] text-white flex items-center justify-center gap-2 w-fit px-4 py-2 rounded-md '>
                <WhatsappLogo className='w-5 h-5 text-white'/>
                Contato via WhatsApp
               </a>
               <a href="#" className=' text-black flex items-center justify-center gap-2 w-fit px-4 py-2 rounded-md '>
                <MapPin className='w-5 h-5 text-black'/>
                Endereço da Clínica
               </a>
            </div>

            </div>
          </div>
            
        </div>

    </section>
  )
}

