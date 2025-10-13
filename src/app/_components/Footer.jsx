import React from 'react'
import Image from 'next/image'
import { FacebookLogoIcon, InstagramLogoIcon, YoutubeLogoIcon } from '@phosphor-icons/react/dist/ssr'

const brands = [
  { name: "Royal Canin", logo: "/royal.png" },
  { name: "Golden", logo: "/golden.png" },
  { name: "Primier", logo: "/primier.png" },
  { name: "Formula Natural", logo: "/natural.png"},
  { name: "Whiskas", logo: "/whiskas.png" },
  { name: "Golden", logo: "/golden.png" },
]

export function Footer() {
  return (
    <section className='bg-[#E84c3d] py-16 text-white '>
        <div className='container mx-auto px-4'>
            <div className='border-b border-white/20 pb-8'>
                 <h4 className='text-3xl font-semibold mb-8 text-center'>Marcas que trabalhamos</h4>

                 <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
                  {brands.map((item , index) => (
                      <div key={index} className='bg-white p-4 rounded-lg flex items-center justify-center'  >
                        <Image 
                        src={item.logo}
                        alt={item.name}
                        width={100}
                        height={50}
                        className='object-contain'
                        quality={100}
                        style={{
                          width: "auto",
                          height: "auto",
                        }}
                        />

                       
                      </div>
                  ))}
                 </div>
            </div>

            <footer className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md-12 mt-5'>
              <div>
                <h3 className='text-2xl font-semibold mb-2'>Pet Shop Dev</h3>
                <p className=' mb-4'>Cuidando do seu melhor amigo com dedicação</p>
                <a href='https://wa.me/' className='bg-green-500 px-4 py-1 rounded-md' >Contato via WhatsApp</a>
              </div>

              <div>
                 <h3 className='text-2xl font-semibold mb-2'>Contatos</h3>
                <p className=''>Email: testeDev@gmail.com</p>
                <p className=''>Telefone: (xx) 909090990</p>
                <p className=''>Rua x, Centro, Pelotas | RS </p>
               
              </div>

              <div>
                <h3 className='text-2xl font-semibold mb-2'>Redes Sociais</h3>
                <div className='flex gap-4'>
                  <a href="#" target='_blank' >
                    <FacebookLogoIcon className='w-7 h-7'/>
                  </a>
                  <a href="#" target='_blank'>
                    <InstagramLogoIcon className='w-7 h-7' />
                  </a>
                  <a href="#" target='_blank'>
                    <YoutubeLogoIcon className='w-7 h-7' />
                  </a>
                </div>
              </div>
            </footer>
        </div>

    </section>
  )
}

