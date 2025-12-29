export const BlogPosts = {
  slug: 'blog-posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', 'updatedAt'],
  },
  access: {
    read: () => true, // Public read access
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Cím',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'URL slug',
      admin: {
        description: 'URL-barát azonosító (pl: stressz-kortizol)',
      },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      label: 'Kivonat',
      admin: {
        description: 'Rövid összefoglaló a blog listázáshoz',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Tartalom',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Kiemelt kép',
    },
    {
      name: 'category',
      type: 'select',
      required: false,
      label: 'Kategória',
      options: [
        { label: 'Stressz', value: 'stressz' },
        { label: 'Kutatás', value: 'kutatas' },
        { label: 'Gyakorlatok', value: 'gyakorlatok' },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      required: true,
      label: 'Publikálás dátuma',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
  ],
  timestamps: true,
}

