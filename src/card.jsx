import React from 'react'
import { CButton, CCard, CCardBody, CCardImage, CCardText, CCardTitle } from '@coreui/react'


export const CardExample = ({ imageSrc, title, text, buttonHref, buttonText }) => {
  return (
    <CCard style={{ width: '18rem' }}>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7Ds9-v5s9JNTS7Bp9D8QEQq8mKvj5qLjhQw&s" alt="" />
      <CCardImage orientation="top" src={imageSrc} />
      <CCardBody>
        <CCardTitle>{title}</CCardTitle>
        <CCardText>{text}</CCardText>
        <CButton color="primary" href={buttonHref}>
          {buttonText}
        </CButton>
      </CCardBody>
    </CCard>
  )
}