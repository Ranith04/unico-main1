import { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Contact Us - Unico',
  description: 'Get in touch with Unico International. We\'re here to help with your business needs and answer any questions you may have.',
}

export default function Contact() {
  return <ContactClient />
}