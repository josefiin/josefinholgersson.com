import { draftMode } from 'next/headers';
import { VisualEditing } from 'next-sanity/visual-editing';
import Navigation from '@/compositions/Navigation';
import Footer from '@/compositions/Footer';
import { getNavPages } from '@/lib/fetchPages';
import { SanityLive } from '@/sanity/live';

// Standardramen för sajten: navigation, innehållsyta med marginaler och footer.
const SiteLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const pages = await getNavPages();
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <>
      <Navigation pages={pages} />
      <main className="px-4 md:px-10 mb-32 flex-grow">{children}</main>
      <Footer />
      <SanityLive />
      {/* Klickbara redigeringsramar, bara när sajten visas i Studions Presentation */}
      {isDraftMode && <VisualEditing />}
    </>
  );
};

export default SiteLayout;
