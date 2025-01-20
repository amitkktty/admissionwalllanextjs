'use client'
import useAppStore from '@/Store/useAppStore';
import CollegeCardSlide from '../MajorComponents/CollegeCardSlide'

const PopularCollegesFilled = () => {
    const {topColleges,fetchTopColleges } = useAppStore();
    
  return (
    <CollegeCardSlide object={topColleges} />
  )
}

export default PopularCollegesFilled