import { defineLive } from 'next-sanity/live';
import { client } from '@/sanity/client';

const token = process.env.SANITY_API_READ_TOKEN;

// Varnar i stället för att kasta: utan token fungerar sajten, bara förhandsvisningen av utkast saknas
if (!token) {
  console.warn('SANITY_API_READ_TOKEN saknas, draft mode kan inte visa utkast');
}

// browserToken skickas bara till webbläsaren i draft mode, så att utkast kan uppdateras live
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
});
