import {ImageIcon} from '@sanity/icons'
import {defineType, defineField} from 'sanity'
import {captionFields} from './captionFields'

// Alt-text och bildtext ligger på varje bild, så att de två bilderna beskrivs var för sig
const imageFields = [
  defineField({
    name: 'alt',
    type: 'string',
    title: 'Alt-text',
  }),
  ...captionFields,
]

export const imageTwoCol = defineType({
  name: 'imageTwoCol',
  type: 'object',
  title: 'Images (two column)',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'imageLeft',
      type: 'image',
      title: 'Left image',
      options: {hotspot: true},
      fields: imageFields,
    }),
    defineField({
      name: 'imageRight',
      type: 'image',
      title: 'Right image (optional)',
      options: {hotspot: true},
      fields: imageFields,
    }),
    // Gammal gemensam alt-text, används som reserv tills bilderna fått egna. Syns bara om den är ifylld.
    defineField({
      name: 'alt',
      type: 'string',
      title: 'Alt-text (old, both images)',
      description: 'Replaced by the alt-text on each image. Used only when an image has none.',
      readOnly: true,
      hidden: ({value}) => !value,
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Two-column images',
        media: ImageIcon,
      }
    },
  },
})
