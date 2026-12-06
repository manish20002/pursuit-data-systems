export type Client = {
  name: string
  websites?: { label: string; href: string }[]
}

export const clients: Client[] = [
  {
    name: 'URSI Technologies Inc',
  },
  {
    name: 'Moore Infotech Inc',
  },
  {
    name: 'Tubman Technologies Inc',
  },
  {
    name: 'ZenSoft LLC',
    websites: [{ label: 'zensoftinc.com', href: 'https://zensoftinc.com/' }],
  },
  {
    name: 'Pursuit Inc',
    websites: [{ label: 'pursuit-it.com', href: 'https://pursuit-it.com' }],
  },
  {
    name: 'Aarna Priya Inc',
    websites: [{ label: 'aarnapriya.com', href: 'https://aarnapriya.com/' }],
  },
]
