import React from 'react'
import Contactus from './Contactus'

export async function generateMetadata() {
  return {
    title: "Contact Us | Inquiry Bazaar –B2B Portal in India",
    description: "Contact Inquiry Bazaar for business inquiries, supplier support, partnerships and platform help. Call +91 7303486777 or email care@inquirybazaar.com.",
  alternates: {
  canonical: "https://inquirybazaar.com/contact-us",
},
  };
  
}

export default function page() {
  return (
    <>
    <Contactus/>
    </>
  )
}
