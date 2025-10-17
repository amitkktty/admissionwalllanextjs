import { removeDoubleQuotes, sanitizeEditorHtml } from "@/app/helperFuncions";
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
        <AccordionItem
          data-aos="fade-up"
          data-aos-delay={80 * index}
          value={`item-${index}`}
          defaultOpen
          key={index}
          className="mb-2 px-2 py-1 bg-white shadow-md border  rounded-lg"
        >
          <AccordionTrigger className="py-2">{item.question || item.title}</AccordionTrigger>
          <AccordionContent>
            <div
              className="custom-table prose-p:text-sm prose-h2:text-md prose-h1:text-lg prose-headings:font-semibold pro "
              dangerouslySetInnerHTML={{
                __html: sanitizeEditorHtml(item.answer ||item.description),
              }}
            />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default MajorAccordion;
