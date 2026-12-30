import Link from "next/link";
import { PolicyPage, Section } from "@/components/policy-page";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms",
  description: `Terms for using the ${site.name} website, which shows our jewellery and lets you send us a list of pieces on WhatsApp.`,
  path: "/policies/terms",
});

export default function TermsPage() {
  return (
    <PolicyPage title="Terms" current="/policies/terms" intro="A few plain points about using this website.">
      <Section title="What this website is for">
        <p>
          This website shows a selection of our jewellery. You can add pieces to a cart and send it to us on WhatsApp. That is a request, not
          a confirmed order, and you cannot pay on this website. An order is agreed only when we have settled the price and the details with you on
          WhatsApp, by phone or at the shop.
        </p>
      </Section>
      <Section title="Photos and availability">
        <p>
          Colours can look a little different on your screen, and some photos are close views of one part of a piece. A piece shown here may
          not be available when you ask. Please check the details with us before you buy.
        </p>
      </Section>
      <Section title="Our photos and name">
        <p>Please ask us before you use the photos, logo or text from this website anywhere else.</p>
      </Section>
      <Section title="Links to other services">
        <p>Links to WhatsApp, Instagram and Google Maps open services run by other companies, under their own terms.</p>
      </Section>
      <Section title="Questions">
        <p>
          See <Link href="/contact">Contact us</Link>.
        </p>
      </Section>
    </PolicyPage>
  );
}
