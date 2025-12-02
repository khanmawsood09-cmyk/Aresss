import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"



const FAQS = () => {
    return ( 
        <div className="mt-12 md:mt-16 bg-[#f6f5f4] w-full rounded-3xl">
          <div className="py-8 md:py-10 px-6 md:px-10 max-w-4xl mx-auto">
            <div className="text-2xl md:text-4xl font-bold text-black">
              Have questions?
            </div>
            <div className="font-semibold text-xl md:text-3xl text-gradient bg-gradient-to-r from-emerald-600 to-blue-300 bg-clip-text text-transparent mb-4">
              Get answers.
            </div>
            <Accordion type="single" collapsible className="space-y-2">
    <AccordionItem value="item-1">
      <AccordionTrigger>What does Solution Enterprise do?</AccordionTrigger>
      <AccordionContent>
        We specialize in proxy and technical interviews, job and task support, assessment and certification support, and IT services like web, app, and software development.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionTrigger>How experienced are your resources?</AccordionTrigger>
      <AccordionContent>
        Our interview and support resources typically have 9 to 17+ years of hands-on experience across multiple technologies and domains, with fluent English communication.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-3">
      <AccordionTrigger>
    Do you support all technologies & timezones?
      </AccordionTrigger>
      <AccordionContent>
        Yes, we provide interview and job support across almost all major technologies and global timezones, with offline support centres in Ahmedabad, Hyderabad, and Mumbai for select stacks.
      </AccordionContent>
    </AccordionItem>
  
    <AccordionItem value="item-4">
      <AccordionTrigger>
    What guarantees do you offer?
        </AccordionTrigger>
      <AccordionContent>
        We offer a minimum 90–95% interview cracking guarantee for interview support and 100% passing guarantee for certification exam support, backed by experienced professionals.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
  
  
          </div>
        </div> );
}
 
export default FAQS;