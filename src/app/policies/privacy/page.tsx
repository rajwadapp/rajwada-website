import { PolicyPage, Section } from "@/components/policy-page";
import { contactLinks, site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: `What ${site.name} receives when you message us on WhatsApp, how we use it, and how to ask for a copy or have it deleted.`,
  path: "/policies/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy policy"
      current="/policies/privacy"
      intro={`This page explains what ${site.name} ("we") receives when you use this website or message us on WhatsApp, and what we do with it.`}
    >
      <Section title="This website">
        <p>
          This website has no accounts and takes no payments, and it does not use cookies, advertising or tracking. The search box and filters
          work inside your browser. Your cart is saved only in your own browser, on your device, until you clear it. If you type your name, city
          or a note on the cart page, it goes into the WhatsApp message you send us and is not saved on this website. The company that hosts the website may keep short
          technical records of visits, such as IP addresses, to keep it running and secure.
        </p>
      </Section>
      <Section title="When you message us on WhatsApp">
        <p>We receive:</p>
        <ul>
          <li>your WhatsApp name and phone number</li>
          <li>the pieces in your cart and the details you typed with them, if you send them</li>
          <li>the messages, photos and other files you send us</li>
          <li>anything you choose to tell us for an order, such as a delivery address</li>
        </ul>
        <p>We use this to answer you and to handle your orders. We do not sell it.</p>
      </Section>
      <Section title="Where your messages are kept">
        <p>
          Messages travel through WhatsApp, which belongs to Meta, and{" "}
          <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            WhatsApp&apos;s own privacy policy<span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          applies there. We keep our copy in the shop&apos;s customer-chat system, which runs on the servers of hosting providers. They store it
          for us so that we can read and answer your messages.
        </p>
      </Section>
      <Section title="Offers and news">
        <p>
          We send offers on WhatsApp only to people who have agreed to receive them. To stop them at any time, reply <strong>STOP</strong>.
          You can still message us about your orders after that.
        </p>
      </Section>
      <Section title="Ask for a copy, a correction or deletion">
        <p>You can ask us for a copy of the information we hold about you, ask us to correct it, or ask us to delete it:</p>
        <ul>
          <li>
            message us on{" "}
            <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            from the number you use with us
          </li>
          <li>
            call <a href={contactLinks.phone}>{site.phone}</a>
          </li>
          <li>visit the shop: {site.addressLine}</li>
        </ul>
        <p>If the law requires us to keep a record, such as a bill, we will tell you and keep only that.</p>
      </Section>
      <Section title="Changes">
        <p>If we change how we handle your information, we will update this page and the date at the top.</p>
      </Section>
    </PolicyPage>
  );
}
