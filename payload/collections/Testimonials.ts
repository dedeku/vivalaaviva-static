import { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'title', 'order', 'updatedAt'],
  },
  access: {
    read: () => true, // Public read access
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Név',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Cím / Szerepkör',
      admin: {
        description: 'Pl: Tanfolyami résztvevő, Aviva oktató, stb.',
      },
    },
    {
      name: 'text',
      type: 'textarea',
      required: true,
      label: 'Vélemény szövege',
    },
    {
      name: 'order',
      type: 'number',
      required: true,
      label: 'Sorrend',
      defaultValue: 0,
      admin: {
        description: 'Alacsonyabb szám = előrébb jelenik meg',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Portré kép',
    },
  ],
  timestamps: true,
}

