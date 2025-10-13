"use client"


import useEmblaCarousel from 'embla-carousel-react'
import {ChevronLeft, ChevronRight, Syringe, Scissors, CarTaxiFront, Hotel, Clock } from 'lucide-react'
import Image from 'next/image'





const testimonials = [
  {
    content:
      "Desde que comecei a levar a Luna para banho e tosa aqui, ela nunca esteve tão feliz! O atendimento é impecável, os profissionais são super cuidadosos e sempre deixam minha peluda linda e cheirosa. Recomendo de olhos fechados!",
    author: "Mariana Souza",
    role: "Tutora da Luna (Golden Retriever)",
    image: "/tutor2.png",
  },
  {
    content:
      "O serviço de hotel para pets foi uma experiência incrível! Precisei viajar e fiquei tranquilo sabendo que o Thor estava sendo bem cuidado. Recebi fotos e atualizações diárias, e ele voltou para casa super feliz! Sem dúvida, o melhor petshop da região.",
    author: "Rafael",
    role: "Tutor do Thor (Bulldog Francês)",
    image: "/tutor1.png",
  },
  {
    content: "Meus gatos nunca gostaram de sair de casa, mas o atendimento nesse petshop fez toda a diferença. A equipe é muito paciente e cuidadosa, e o serviço de banho especializado para felinos foi maravilhoso! Agora sei onde confiar o cuidado deles.",
    author: "Camila fernandes",
    role: "Tutora da Mel e do Max",
    image: "/tutor2.png",
  },
]

export function Testimonials() {
 
 const [emblaRef, emblaApi] = useEmblaCarousel({
  loop: true
 })

 function scrollPrev(){
   emblaApi?.scrollPrev()
 }
 
 function scrollNext(){
   emblaApi?.scrollNext()
 }
 
  return (
    <section className='bg-[#ffd449] py-16'>
      
      <div className='container mx-auto px-4'>
        
        <div className='flex justify-center '>
          <h2 className=' text-3xl font-bold mb-12'>Depoimentos de Clientes</h2>
        </div>

        <div className='relative max-w-4xl mx-auto'>
           <div className='overflow-hidden' ref={emblaRef}>
           
              
            <div className='flex'>
              {testimonials.map((item, index) => (
                 <div key={index} className='flex-[0_0_100%]  min-w-0    px-3'>
                   
                   <article className='bg-[#1e293b] text-white rounded-2xl p-6 space-y-4 h-full flex flex-col'>
                      <div className='flex items-center justify-center flex-col space-y-4'>
                        <div className='relative w-24 h-24'>
                            <Image 
                            src={item.image} 
                            alt={item.author}
                            sizes='96px'
                            fill
                            className='object-cover rounded-full'
                            />
                        </div>

                        <p className='text-gray-200 px-3'> {item.content} </p>
                      
                       <div className='flex flex-col justify-center items-center'>
                          <p className='font-bold' >{item.author}</p>
                          <p className='text-sm text-gray-400'>{item.role}</p>
                       </div>
                      </div>
                        
                  </article>

            
                 
                 </div>
              ))}
            </div>
           </div>

           <button 
            onClick={scrollPrev} 
            className='absolute left-3 -translate-y-1/2 -translate-x-1/2 top-1/2 z-10 w-10 h-10  bg-gray-100 flex items-center justify-center rounded-full shadow-lg'>
               <ChevronLeft className='w-6 h-6 text-gray-600 ' />
          </button>
           
           <button 
            onClick={scrollNext} 
            className='absolute -right-6 -translate-y-1/2 -translate-x-1/2 top-1/2 z-10 w-10 h-10  bg-gray-100 flex items-center justify-center rounded-full shadow-lg'>
               <ChevronRight className='w-6 h-6 text-gray-600 ' />
          </button>
        </div>
  
      </div>
  
  </section>
)
}
  
  
              
 


