import React from 'react'
import Marquee from '../ui/marquee'
import PopularCity from '../PopularCity'

const PopularCitySlide = ({object}) => {
  const speed = object.length*5
  return (
    <Marquee pauseOnHover className={`[--duration:${speed}s]`}>
    {object.map((city, index) => (
      <PopularCity key={index} object={city} />
    ))}
  </Marquee>
  )
}

export default PopularCitySlide
