import PageHero from "@/components/ui/PageHero";
import { galleryItems, galleryCats, galleryIntro } from "@/lib/data/gallery";
import GalleryGrid from "./GalleryGrid";

export default function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="فضای دفتر و پرتره"
        title="گالری"
        desc={galleryIntro}
        crumbs={[{ href: "/", label: "خانه" }, { label: "گالری" }]}
        note={`${galleryItems.length.toLocaleString("fa-IR")} قاب منتخب`}
      />
      <section className="section">
        <GalleryGrid items={galleryItems} categories={galleryCats} />
      </section>
    </>
  );
}
