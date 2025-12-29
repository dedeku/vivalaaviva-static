import { CollectionConfig } from 'payload'

export const Courses: CollectionConfig = {
  slug: 'courses',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'courseType', 'price', 'updatedAt'],
  },
  access: {
    read: () => true, // Public read access
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Tanfolyam neve',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'URL slug',
      admin: {
        description: 'URL-barát azonosító (pl: alaptanfolyam, gyakorlo, gatizom, ovulacios)',
      },
    },
    {
      name: 'courseType',
      type: 'select',
      required: true,
      label: 'Tanfolyam típusa',
      options: [
        { label: 'Alaptanfolyam', value: 'alaptanfolyam' },
        { label: 'Gyakorló óra', value: 'gyakorlo' },
        { label: 'Gátizomtorna', value: 'gatizom' },
        { label: 'Ovulációs torna', value: 'ovulacios' },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
      label: 'Leírás',
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      required: true,
      label: 'Rövid leírás',
      admin: {
        description: 'Rövid összefoglaló a tanfolyam listázáshoz',
      },
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      label: 'Ár (Ft)',
    },
    {
      name: 'duration',
      type: 'text',
      required: true,
      label: 'Időtartam',
      admin: {
        description: 'Pl: 4 óra, 6 hét, stb.',
      },
    },
    {
      name: 'schedule',
      type: 'textarea',
      required: false,
      label: 'Időpont',
      admin: {
        description: 'Mikor zajlik a tanfolyam',
      },
    },
    {
      name: 'features',
      type: 'array',
      required: true,
      label: 'Jellemzők / Mit tartalmaz',
      fields: [
        {
          name: 'feature',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Kép',
    },
    {
      name: 'benefits',
      type: 'array',
      required: false,
      label: 'Előnyök',
      fields: [
        {
          name: 'benefit',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
  timestamps: true,
}

