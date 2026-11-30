import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {presentationTool} from 'sanity/presentation'
import {schemaTypes} from './schemaTypes'
import {resolve} from './presentation/resolve'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {ConfettiIcon, ProjectsIcon} from '@sanity/icons'

export default defineConfig({
  name: 'default',
  title: 'Portfolio',

  projectId: 'no50snex',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title('Content')
          .items([
            orderableDocumentListDeskItem({
              type: 'page',
              title: 'Pages',
              icon: ConfettiIcon,
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: 'case',
              title: 'Cases',
              icon: ProjectsIcon,
              S,
              context,
            }),
          ]),
    }),
    presentationTool({
      resolve,
      previewUrl: {
        // Lokal studio förhandsvisar mot den lokala sajten, den hostade mot produktion
        origin:
          typeof window !== 'undefined' && window.location.hostname === 'localhost'
            ? 'http://localhost:3000'
            : 'https://www.josefinholgersson.com',
        previewMode: {
          enable: '/api/draft-mode/enable',
        },
      },
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
