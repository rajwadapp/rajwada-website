import { AtSign, MapPin, MessageCircle, Phone } from "lucide-react";
import { PolicyPage } from "@/components/policy-page";
import { ProductVisual } from "@/components/product-visual";
import { photos } from "@/lib/brand-photos";
import { contactLinks, site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact us",
  description: `How to reach ${site.name}: WhatsApp and phone ${site.phone}, or visit ${site.addressLine}.`,
  path: "/contact",
});

const newTab = { target: "_blank", rel: "noopener noreferrer" };
const NewTabNote = () => <span className="sr-only"> (opens in a new tab)</span>;

const rows = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: (
      <a href={contactLinks.whatsapp} {...newTab}>
        Chat on WhatsApp
        <NewTabNote />
      </a>
    ),
  },
  {
    icon: Phone,
    label: "Phone",
    value: (
      <a href={contactLinks.phone} className="num">
        {site.phone}
      </a>
    ),
  },
  {
    icon: MapPin,
    label: "Shop",
    value: (
      <>
        <address className="not-italic">{site.addressLine}</address>
        <a href={contactLinks.map} {...newTab}>
          Open in Google Maps
          <NewTabNote />
        </a>
      </>
    ),
  },
  {
    icon: AtSign,
    label: "Instagram",
    value: (
      <a href={contactLinks.instagram} {...newTab} className="break-all">
        {site.instagram}
        <NewTabNote />
      </a>
    ),
  },
];

export default function ContactPage() {
  return (
    <PolicyPage title="Contact us" current="/contact" intro="Ask about a piece, a wholesale order or delivery. If you have seen something on this website, send us its code.">
      <dl className="divide-y divide-line rounded-3xl bg-ivory px-6 shadow-soft">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex gap-4 py-5">
            <Icon className="mt-0.5 size-5 shrink-0 text-clay" aria-hidden />
            <div>
              <dt className="text-sm font-semibold">{label}</dt>
              <dd className="mt-1 text-muted [&_a]:inline-block [&_a]:py-1 [&_a]:font-semibold [&_a]:text-clay [&_a]:underline-offset-4 hover:[&_a]:underline">
                {value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
      <ProductVisual
        name="Shelves of necklaces, earrings and bangles in the shop's glass display"
        image={photos.shopFront}
        sizes="(max-width: 480px) 100vw, 430px"
        className="aspect-[430/620] w-full max-w-[430px] rounded-3xl"
      />
    </PolicyPage>
  );
}
