import { CollectionConfig } from 'payload'

export const FAQItems: CollectionConfig = {
  slug: 'faq-items',
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'order', 'updatedAt'],
  },
  access: {
    read: () => true, // Public read access
  },
  fields: [
    {
      name: 'question',
      type: 'text',
      required: true,
      label: 'Kérdés',
    },
    {
      name: 'answer',
      type: 'richText',
      required: true,
      label: 'Válasz',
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
  ],
  timestamps: true,
}

