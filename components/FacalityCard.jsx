import { Mail, Phone, Linkedin,BookOpen } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"


const FacalityCard = ({ name, designation, department, expertise })=> {
    return (
      <Card data-aos='fade-right' className="w-full overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-800 flex flex-row justify-between items-center text-white p-4 py-2">
          <div>
          <h2 className="text-lg font-bold">{name}</h2>
          <p className="text-sm text-blue-100">{designation}</p>
          </div>
          <BookOpen className='h-10 w-10'/>
        </CardHeader>
        <CardContent className="p-4 pb-0">
          <div className="mb-2">
            {expertise.map((skill, index) => (
              <Badge key={index} variant="secondary" className="mr-1 mb-1 text-xs">
                {skill}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
            {department}
          </p>
          <div className="flex justify-center space-x-2 mb-3">
            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
              <Mail className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
              <Linkedin className="h-4 w-4" />
            </Button>
          </div>
          {/* <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-1 px-2 rounded-full transition-colors duration-300">
            View Profile
          </Button> */}
        </CardContent>
      </Card>
    )
  }

export default FacalityCard
