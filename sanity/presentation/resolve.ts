import {defineLocations, type PresentationPluginOptions} from 'sanity/presentation'

// Talar om för Presentation var ett case visas på sajten, så att Studion kan
// öppna rätt sida och lista den under "Used on" i dokumentet.
export const resolve: PresentationPluginOptions['resolve'] = {
  locations: {
    case: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (doc) => ({
        locations: doc?.slug ? [{title: doc.title || 'Untitled', href: `/project/${doc.slug}`}] : [],
      }),
    }),
  },
}
