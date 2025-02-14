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
        <AccordionItem data-aos='fade-up' data-aos-delay={80*index} value={`item-${index}`} defaultOpen key={index} className="mb-2 bg-white shadow-md border px-4 rounded-lg"> 
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>
           {item.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default MajorAccordion;
