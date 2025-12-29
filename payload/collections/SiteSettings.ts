import { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Oldal beállítások',
  access: {
    read: () => true, // Public read access
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      label: 'Oldal neve',
      defaultValue: 'Viva La Aviva',
    },
    {
      name: 'contactEmail',
      type: 'email',
      required: true,
      label: 'Kapcsolat email',
      defaultValue: 'hello@vivalaaviva.hu',
    },
    {
      name: 'phone',
      type: 'text',
      required: false,
      label: 'Telefonszám',
    },
    {
      name: 'address',
      type: 'text',
      required: false,
      label: 'Cím',
      defaultValue: 'Budapest, XI. kerület',
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Social media linkek',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'LinkedIn', value: 'linkedin' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}

