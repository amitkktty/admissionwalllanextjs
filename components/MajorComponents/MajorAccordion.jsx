import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const MajorAccordion = ({ object }) => {
  return (
    <Accordion type="single" collapsible>
      {object.map((item, index) => (
        <AccordionItem data-aos='fade-up' data-aos-delay={80*index} value={`item-${index}`} defaultOpen key={index} className="mb-2 px-2 py-1 bg-white shadow-md border  rounded-lg"> 
          <AccordionTrigger className='py-2' >{item.title}</AccordionTrigger>
          <AccordionContent>
           {item.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default MajorAccordion;
