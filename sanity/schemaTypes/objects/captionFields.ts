import {defineField} from 'sanity'

// Delas av bildblocken. Bildtexten döljs tills den slås på, så formuläret hålls kort.
export const captionFields = [
  defineField({
    name: 'showCaption',
    type: 'boolean',
    title: 'Show caption',
    initialValue: false,
  }),
  defineField({
    name: 'caption',
    type: 'string',
    title: 'Caption',
    hidden: ({parent}) => !parent?.showCaption,
  }),
]
