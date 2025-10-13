"use client"


import useEmblaCarousel from 'embla-carousel-react'
import {ChevronLeft, ChevronRight, Syringe, Scissors, CarTaxiFront, Hotel, Clock } from 'lucide-react'
import {WhatsappLogo} from '@phosphor-icons/react'
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr'

const services = [
  {
    title:"Banho & Tosa",
    description: "Inclui banho com produtos específicos para o tipo de pelagem e pele do animal, corte de unhas , limpeza das orelhas e tosa personalizada (higiênica ou estilizada).",
    duration:"1h",
    price:"R$ 50,00",
    icon: <Scissors/>,
    linkText: "Olá, vi no site sobre Banho e Tosa e gostaria de mais informações"
  },
  {
    title:"Consulta Veterinária",
    description: "Oferecemos atendimento clínico básico ou especializado para cuidar da saúde do animal. Inclui diagnóstico de doença eaplicação de vacinas.",
    duration:"1h",
    price:"R$ 45,00",
    icon: <Syringe/>,
    linkText: "Olá, vi no site sobre Consulta Veterinária e gostaria de mais informações"
  },
  {
    title:"Táxi Pet",
    description: "Serviço de transporte para levar e buscar os pets no petshop, clínicas veterinárias ou outros locais. Idela para tutores que não tem tempo ou transporte adequado para locomover os animais.",
    duration:"2h",
    price:"R$ 80,00",
    icon: <CarTaxiFront/>,
    linkText: "Olá, vi no site sobre Táxi Pet e gostaria de mais informações"
  },
  {
    title:"Hotel para pets",
    description: "Serviço de hospedagem para animais de estimação, ideal para quando os tutores precisam viajar ou se ausentar por alguns dias. Os pets ficam acomodados em espaçoes seguros e confortáveis.",
    duration:"1h",
    price:"R$ 60,00",
    icon: <Hotel/>,
    linkText: "Olá, vi no site sobre Hotel e gostaria de mais informações"
  }
]


export function Services() {
 
 const [emblaRef, emblaApi] = useEmblaCarousel({
  loop: false,
  align: "start",
  slidesToScroll: 1,
  breakpoints:{
    "(min-width: 768px)": {slidesToScroll:3}
  }
 })

 function scrollPrev(){
   emblaApi?.scrollPrev()
 }
 
 function scrollNext(){
   emblaApi?.scrollNext()
 }
 
  return (
    <section className='bg-white py-16'>
      <div className='container mx-auto px-4'>
        <div>
          <h2 className='text-4xl font-bold mb-12'>Serviços</h2>
        </div>

        <div className='relative'>
           <div className='overflow-hidden' ref={emblaRef}>
            <div className='flex'>
              {services.map((item, index) => (
                 <div key={index} className='flex-[0_0_100%]  min-w-0  md:flex-[0_0_calc(100%/3)]  px-3'>
                   
                   <article className='bg-[#1e293b] text-white rounded-2xl p-6 space-y-4 h-full flex flex-col'>
                      <div className='flex-1 flex items-start justify-between'>
                        <div className='flex gap-3'>
                          <span className='text-3xl'>{item.icon}</span>
                          
                          <div className='select-none'>
                            <h3 className='font-bold text-xl my-1'>{item.title}</h3>
                            <p className='text-gray-400 text-sm '>{item.description}</p>
                          </div>
                        </div>
                      </div>

                      <div className='border-t pt-4 border-gray-400 border-dashed flex justify-between items-center'>
                        <div className='flex gap-2 items-center text-sm'>
                          <Clock className='w-4 h-4'/>
                          <span>{item.duration}</span>
                        </div>

                        
                          <a className='py-1 px-4 rounded-md hover:bg-green-600 duration-300 flex items-center gap-2' target='_blank' href="https://wa.me/">Entrar em contato
                            <WhatsappLogo className='w-5 h-5' /> </a>
                    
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
  
  
              
 
