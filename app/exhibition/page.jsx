import React from 'react'
import Exhibition from './Exhibition'


export const metadata = {
  title: "Virtual Exhibition on Google for Suppliers | Inquiry Bazaar",
  description:
    "Showcase your products on Google 24/7 without stall or travel costs. Target buyers by state or city and get relevant business inquiries with Inquiry Bazaar.",
alternates: {
  canonical: "https://inquirybazaar.com/exhibition",
},
  }

export default function page  (){
  return (
    <>
    <Exhibition></Exhibition>
    </>
  )
}
