export type Client = {
  name: string
  logo: string
  websites?: { label: string; href: string }[]
}

export const clients: Client[] = [
  {
    name: 'URSI Technologies Inc',
    logo: 'ursi_logo.png',
  },
  {
    name: 'Moore Infotech Inc',
    logo: 'moorinfotech_logo.png',
  },
  {
    name: 'Tubman Technologies Inc',
    logo: 'tubman_logo.png',
  },
  {
    name: 'ZenSoft LLC',
    logo: 'zensoft_logo.png',
    websites: [{ label: 'zensoftinc.com', href: 'https://zensoftinc.com/' }],
  },
  {
    name: 'Pursuit Inc',
    logo: 'pursiutit_logo.png',
    websites: [{ label: 'pursuit-it.com', href: 'https://pursuit-it.com' }],
  },
  {
    name: 'Aarna Priya Inc',
    logo: 'aarnapriya_logo.png',
    websites: [{ label: 'aarnapriya.com', href: 'https://aarnapriya.com/' }],
  },
]
