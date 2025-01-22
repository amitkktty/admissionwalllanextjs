'use client'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"

const MoreDropDownMenu = ({object}) => {
  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }
  return (
    <DropdownMenu >
    <DropdownMenuTrigger asChild>
      <button className=" outline-none border-none font-bold font-sans text-[var(--active-color)] underline cursor-pointer"> +{object.length}</button>
    </DropdownMenuTrigger>
    <DropdownMenuContent className='max-h-[200px] bg-slate-50 overflow-auto'>
    {/* <DropdownMenuLabel>My Account</DropdownMenuLabel> */}
     {
         object.filter((_, index) => index !== 0).map((item,index)=>
            <DropdownMenuItem key={index} className='text-[var(--active-color)] bg-white shadow-md border mb-1 hover:text-white hover:bg-[var(--active-color)] cursor-pointer ' >{removeDoubleQuotes(item)}</DropdownMenuItem>
        
        )
     }
  </DropdownMenuContent>
  </DropdownMenu>
  )
}

export default MoreDropDownMenu