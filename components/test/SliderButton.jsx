import Link from 'next/link';
import React from 'react'

const SliderButton = ({ buttons }) => {
    return buttons.map(({ id, link, text }) => (
      <Link target="_blank" key={id} href={link}>
        <span>{text}</span>
      </Link>
    ));
  };

export default SliderButton
