import { CartView } from "@/components/cart/cart-view";
import { pageMetadata } from "@/lib/metadata";
import { container } from "@/lib/ui";

export const metadata = {
  ...pageMetadata({ title: "Your cart", description: "The pieces you have chosen, ready to send to us on WhatsApp.", path: "/cart" }),
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className={container}>
      <CartView />
    </div>
  );
}
