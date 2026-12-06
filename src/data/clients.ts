import aarnaPriyaLogo from '../assets/client-logos/aarna-priya.svg'
import ursiLogo from '../assets/client-logos/ursi-technologies.png'
import zensoftLogo from '../assets/client-logos/zensoft-llc.png'

export type Client = {
  name: string
  logo?: string
  websites?: { label: string; href: string }[]
}

export const clients: Client[] = [
  {
    name: 'URSI Technologies Inc',
    logo: ursiLogo,
  },
  {
    name: 'Moore Infotech Inc',
  },
  {
    name: 'Tubman Technologies Inc',
  },
  {
    name: 'ZenSoft LLC',
    logo: zensoftLogo,
    websites: [{ label: 'zensoftinc.com', href: 'https://zensoftinc.com/' }],
  },
  {
    name: 'Pursuit Inc',
    websites: [{ label: 'pursuit-it.com', href: 'https://pursuit-it.com' }],
  },
  {
    name: 'Aarna Priya Inc',
    logo: aarnaPriyaLogo,
    websites: [{ label: 'aarnapriya.com', href: 'https://aarnapriya.com/' }],
  },
]
