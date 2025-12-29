import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  BadgeCheck,
  MapPin,
  Phone,
  Clock,
  ShoppingBag,
  UtensilsCrossed,
  Instagram,
  Mail,
  Search,
} from "lucide-react";

const ADDRESS_LINE = "2300 Hennepin Ave, Minneapolis, MN 55405";
const MAPS_EMBED_SRC =
  "https://www.google.com/maps?q=2300%20Hennepin%20Ave%2C%20Minneapolis%2C%20MN%2055405&output=embed";

type MenuItem = {
  name: string;
  desc: string;
  tag: string;
};

export default function UrbanEatsSite() {
  const [search, setSearch] = useState<string>("");

  const menu = useMemo<MenuItem[]>(
    () => [
      {
        name: "Chicken Shawarma Wrap",
        desc: "Garlic sauce, pickles, lettuce. Served in a warm wrap.",
        tag: "Best seller",
      },
      {
        name: "Beef Suqaar Plate",
        desc: "Tender sautéed beef, rice, and salad. House sauce on the side.",
        tag: "Hearty",
      },
      {
        name: "Falafel Wrap",
        desc: "Crispy falafel, tahini, cucumber, tomato, and herbs.",
        tag: "Vegetarian",
      },
      {
        name: "Urban Rice Bowl",
        desc: "Choice of chicken or beef, seasoned rice, salad, and sauce.",
        tag: "Buildable",
      },
      {
        name: "Fries (Add-on)",
        desc: "Crispy fries — optional add-on for any item.",
        tag: "Add-on",
      },
      {
        name: "Side Salad",
        desc: "Fresh greens, cucumber, tomato, and light dressing.",
        tag: "Light",
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return menu;
    return menu.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.desc.toLowerCase().includes(q) ||
        m.tag.toLowerCase().includes(q)
    );
  }, [menu, search]);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Top Bar */}
      <div className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-zinc-900 text-white grid place-items-center font-black tracking-tight">
              UE
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-lg">Urban Eats</div>
              <div className="text-xs text-zinc-500 flex items-center gap-1">
                <BadgeCheck className="h-4 w-4" />
                <span>حلال • Halal-friendly</span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm">
            <a className="hover:text-zinc-600" href="#menu">
              Menu
            </a>
            <a className="hover:text-zinc-600" href="#about">
              About
            </a>
            <a className="hover:text-zinc-600" href="#locations">
              Location
            </a>
            <a className="hover:text-zinc-600" href="#contact">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Button asChild className="rounded-2xl">
              <a href="#order">
                <ShoppingBag className="h-4 w-4 mr-2" /> Order
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-zinc-700">
              <UtensilsCrossed className="h-4 w-4" />
              Street flavor • Clean ingredients • Fast pickup
            </div>
            <h1 className="mt-4 text-4xl md:text-5xl font-black tracking-tight">
              City-style eats.
              <span className="block">
                Made{" "}
                <span className="underline decoration-4 underline-offset-4">
                  halal
                </span>
                .
              </span>
            </h1>
            <p className="mt-4 text-zinc-600 text-base md:text-lg">
              Urban Eats brings bold, comforting flavors with a simple menu that
              travels well. Quick pickup, easy catering, and a vibe that fits the
              city.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-2xl">
                <a href="#menu">View menu</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-2xl">
                <a href="#contact">Book catering</a>
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-zinc-600">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> 11am–10pm (Daily)
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> {ADDRESS_LINE}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> (612) 555‑0123
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Today’s Quick Picks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {menu.slice(0, 3).map((m) => (
                  <div
                    key={m.name}
                    className="flex items-start justify-between gap-3 rounded-2xl border p-4"
                  >
                    <div>
                      <div className="font-semibold">{m.name}</div>
                      <div className="text-sm text-zinc-600 mt-1">{m.desc}</div>
                    </div>
                    <div className="text-xs rounded-full border px-2 py-1 text-zinc-700 whitespace-nowrap">
                      {m.tag}
                    </div>
                  </div>
                ))}
                <div className="rounded-2xl bg-zinc-50 border p-4 text-sm text-zinc-700">
                  <div className="font-semibold">Add-ons that travel well</div>
                  <div className="mt-1 text-zinc-600">
                    Fries are optional so your order stays fresh. Ask for extra
                    sauce on the side.
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="bg-zinc-50 border-y">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black tracking-tight">Menu</h2>
              <p className="mt-2 text-zinc-600">
                Simple, bold, and designed for pickup & delivery.
              </p>
            </div>
            <div className="w-full md:w-[360px]">
              <div className="relative">
                <Search className="h-4 w-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search menu (wrap, bowl, vegetarian…)"
                  className="pl-9 rounded-2xl"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((m) => (
              <Card key={m.name} className="rounded-3xl">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg">{m.name}</CardTitle>
                    <div className="text-xs rounded-full bg-white border px-2 py-1 text-zinc-700">
                      {m.tag}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-zinc-600">{m.desc}</p>
                  <div className="mt-4 flex gap-2">
                    <Button className="rounded-2xl" size="sm" asChild>
                      <a href="#order">Add to order</a>
                    </Button>
                    <Button
                      className="rounded-2xl"
                      size="sm"
                      variant="outline"
                      asChild
                    >
                      <a href="#contact">Ask a question</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle>About Urban Eats</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-600 space-y-3">
              <p>
                I built Urban Eats to bring street-style comfort food with halal
                options and a clean, modern vibe. The menu is focused on items
                that keep their quality during travel.
              </p>
              <p>
                Want a custom setup for an event? I can do trays, bowls, wraps,
                and sauce bars.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs border rounded-full px-3 py-1">Halal</span>
                <span className="text-xs border rounded-full px-3 py-1">Pickup</span>
                <span className="text-xs border rounded-full px-3 py-1">Delivery</span>
                <span className="text-xs border rounded-full px-3 py-1">Catering</span>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle>Why it works</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-600">
              <ul className="space-y-3 list-disc pl-5">
                <li>
                  <span className="font-medium text-zinc-800">
                    Travel-friendly builds
                  </span>{" "}
                  — sauces on the side, crisp stays crisp.
                </li>
                <li>
                  <span className="font-medium text-zinc-800">Fast prep</span> —
                  easy to scale for busy rushes.
                </li>
                <li>
                  <span className="font-medium text-zinc-800">City branding</span>
                  — clean logo + bold type.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Order */}
      <section id="order" className="bg-zinc-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h2 className="text-3xl font-black tracking-tight">Order & Pickup</h2>
              <p className="mt-2 text-white/70">
                Replace the buttons below with your real ordering links (Square,
                Toast, DoorDash, UberEats).
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button className="rounded-2xl" size="lg" asChild>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Order online
                  </a>
                </Button>
                <Button className="rounded-2xl" size="lg" variant="secondary" asChild>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Catering inquiry
                  </a>
                </Button>
              </div>
              <div className="mt-6 text-sm text-white/70">
                Tip: put your real phone number and address in the header so
                customers can find you fast.
              </div>
            </div>

            <Card className="rounded-3xl bg-white text-zinc-900">
              <CardHeader>
                <CardTitle>Pickup details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-zinc-700">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <div>
                    <div className="font-medium text-zinc-900">Address</div>
                    <div>{ADDRESS_LINE}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 mt-0.5" />
                  <div>
                    <div className="font-medium text-zinc-900">Hours</div>
                    <div>Daily • 11:00 AM – 10:00 PM</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5" />
                  <div>
                    <div className="font-medium text-zinc-900">Phone</div>
                    <div>(612) 555‑0123</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section id="locations" className="mx-auto max-w-6xl px-4 py-12">
        <Card className="rounded-3xl">
          <CardHeader>
            <CardTitle>Location</CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-600">
            <p>
              Here’s your location embedded (you can swap this for a Google
              Business Profile embed later if you want):
            </p>

            <div className="mt-4 rounded-2xl border bg-zinc-50 p-4 text-sm overflow-hidden">
              <div className="font-semibold text-zinc-800">Map</div>
              <div className="mt-3 aspect-[16/9] w-full overflow-hidden rounded-2xl border bg-white">
                <iframe
                  title="Urban Eats Map"
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={MAPS_EMBED_SRC}
                />
              </div>
              <div className="mt-3 text-zinc-600">{ADDRESS_LINE}</div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-zinc-50 border-t">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-sm text-zinc-700">Name</label>
                    <Input className="rounded-2xl" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-zinc-700">Phone</label>
                    <Input className="rounded-2xl" placeholder="(###) ###‑####" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-zinc-700">Email</label>
                  <Input className="rounded-2xl" placeholder="you@email.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-zinc-700">Message</label>
                  <Textarea
                    className="rounded-2xl min-h-[120px]"
                    placeholder="Catering size, date, pickup time, questions…"
                  />
                </div>
                <Button
                  className="rounded-2xl"
                  onClick={() =>
                    alert(
                      "Hook this to your form service (Formspree, Google Forms, etc.)."
                    )
                  }
                >
                  Send message
                </Button>
                <div className="text-xs text-zinc-500">
                  Note: This demo form doesn’t send yet. I can wire it to
                  Formspree or a Google Form.
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle>Social</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-zinc-600">
                <div className="flex items-center justify-between rounded-2xl border p-4">
                  <div className="flex items-center gap-2">
                    <Instagram className="h-4 w-4" />
                    <div>
                      <div className="font-medium text-zinc-900">Instagram</div>
                      <div className="text-sm">@urbaneats</div>
                    </div>
                  </div>
                  <Button variant="outline" className="rounded-2xl" asChild>
                    <a href="#" onClick={(e) => e.preventDefault()}>
                      Open
                    </a>
                  </Button>
                </div>
                <div className="flex items-center justify-between rounded-2xl border p-4">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <div>
                      <div className="font-medium text-zinc-900">Email</div>
                      <div className="text-sm">hello@urbaneats.com</div>
                    </div>
                  </div>
                  <Button variant="outline" className="rounded-2xl" asChild>
                    <a href="mailto:hello@urbaneats.com">Email</a>
                  </Button>
                </div>
                <div className="rounded-2xl bg-zinc-50 border p-4 text-sm">
                  Want me to match this to your logo style (colors/fonts)? Tell
                  me your colors + send your logo file.
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-4 py-10 text-sm text-zinc-500">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <span className="font-semibold text-zinc-700">Urban Eats</span> • حلال
          </div>
          <div className="flex flex-wrap gap-4">
            <a className="hover:text-zinc-700" href="#menu">
              Menu
            </a>
            <a className="hover:text-zinc-700" href="#order">
              Order
            </a>
            <a className="hover:text-zinc-700" href="#contact">
              Contact
            </a>
          </div>
        </div>
        <div className="mt-4 text-xs">
          © {new Date().getFullYear()} Urban Eats. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

/*
  Co-located tests (Vitest + Testing Library)
  - If your project doesn’t use Vitest, you can delete this block.
*/
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const __vitest: any = (import.meta as any).vitest;

if (__vitest) {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const ReactLib = require("react");
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { render, screen } = require("@testing-library/react");

  const { describe, it, expect } = __vitest;

  describe("UrbanEatsSite", () => {
    it("renders the brand and halal text", () => {
      render(ReactLib.createElement(UrbanEatsSite));
      expect(screen.getByText("Urban Eats")).toBeTruthy();
      expect(screen.getAllByText(/حلال/i).length).toBeGreaterThan(0);
    });

    it("shows the location address and embeds a maps iframe", () => {
      render(ReactLib.createElement(UrbanEatsSite));
      expect(screen.getAllByText(ADDRESS_LINE).length).toBeGreaterThan(0);
      const iframe = screen.getByTitle("Urban Eats Map");
      expect(iframe).toBeTruthy();
      expect(iframe.getAttribute("src")).toContain("google.com/maps");
    });

    it("filters menu items by search", async () => {
      render(ReactLib.createElement(UrbanEatsSite));
      const input = screen.getByPlaceholderText(/search menu/i);
      input.focus();
      input.value = "falafel";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      expect(screen.getByText(/Falafel Wrap/i)).toBeTruthy();
    });
  });
}
