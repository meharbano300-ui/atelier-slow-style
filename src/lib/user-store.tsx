import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

export type Address = {
  id: string;
  label: string;
  name: string;
  line1: string;
  city: string;
  zip: string;
  country: string;
  phone: string;
  isDefault: boolean;
};

export type Card = {
  id: string;
  brand: string;
  last4: string;
  exp: string;
  name: string;
  isDefault: boolean;
};

export type OrderItem = { name: string; qty: number; price: number; image?: string };

export type Order = {
  id: string;
  date: string;
  total: number;
  status: "Processing" | "In Transit" | "Delivered" | "Cancelled";
  items: OrderItem[];
};

export type Appointment = {
  id: string;
  date: string;
  time: string;
  location: string;
  note: string;
};

export type Profile = {
  name: string;
  email: string;
  phone: string;
  dob: string;
  language: string;
  currency: string;
  memberSince: string;
  twoFactor: boolean;
};

type State = {
  profile: Profile | null;
  addresses: Address[];
  cards: Card[];
  orders: Order[];
  appointments: Appointment[];
  notifications: Record<string, boolean>;
  isLoggedIn: boolean;

  signIn: (p: Partial<Profile> & { email: string }) => void;
  signOut: () => void;
  updateProfile: (p: Partial<Profile>) => void;
  deleteAccount: () => void;

  addAddress: (a: Omit<Address, "id">) => void;
  updateAddress: (id: string, a: Partial<Address>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  addCard: (c: Omit<Card, "id" | "last4"> & { number: string }) => void;
  removeCard: (id: string) => void;
  setDefaultCard: (id: string) => void;

  placeOrder: (items: OrderItem[], total: number) => Order;
  cancelOrder: (id: string) => void;

  bookAppointment: (a: Omit<Appointment, "id">) => void;
  cancelAppointment: (id: string) => void;

  setNotification: (key: string, on: boolean) => void;
};

const Ctx = createContext<State | null>(null);
const KEY = "maison_account_v1";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}

function rid() {
  return Math.random().toString(36).slice(2, 9).toUpperCase();
}

const DEFAULT_ADDRESSES: Address[] = [];
const DEFAULT_CARDS: Card[] = [];
const DEFAULT_ORDERS: Order[] = [];

export function UserProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [addresses, setAddresses] = useState<Address[]>(DEFAULT_ADDRESSES);
  const [cards, setCards] = useState<Card[]>(DEFAULT_CARDS);
  const [orders, setOrders] = useState<Order[]>(DEFAULT_ORDERS);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [notifications, setNotifications] = useState<Record<string, boolean>>({
    orders: true,
    arrivals: true,
    events: true,
    promos: false,
    styling: false,
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const d = load();
    if (d) {
      setProfile(d.profile ?? null);
      setAddresses(d.addresses ?? []);
      setCards(d.cards ?? []);
      setOrders(d.orders ?? []);
      setAppointments(d.appointments ?? []);
      setNotifications(d.notifications ?? notifications);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(
      KEY,
      JSON.stringify({ profile, addresses, cards, orders, appointments, notifications }),
    );
  }, [profile, addresses, cards, orders, appointments, notifications, ready]);

  const value = useMemo<State>(
    () => ({
      profile,
      addresses,
      cards,
      orders,
      appointments,
      notifications,
      isLoggedIn: !!profile,

      signIn: (p) => {
        setProfile((prev) => ({
          name: p.name ?? prev?.name ?? "Maison Member",
          email: p.email,
          phone: p.phone ?? prev?.phone ?? "",
          dob: p.dob ?? prev?.dob ?? "",
          language: p.language ?? prev?.language ?? "English (UK)",
          currency: p.currency ?? prev?.currency ?? "EUR · €",
          memberSince: prev?.memberSince ?? "2016",
          twoFactor: prev?.twoFactor ?? false,
        }));
      },
      signOut: () => {
        setProfile(null);
        toast("Signed out of your salon");
      },
      updateProfile: (p) =>
        setProfile((prev) => (prev ? { ...prev, ...p } : prev)),
      deleteAccount: () => {
        localStorage.removeItem(KEY);
        setProfile(null);
        setAddresses([]);
        setCards([]);
        setOrders([]);
        setAppointments([]);
        toast("Your account has been deleted");
      },

      addAddress: (a) => {
        setAddresses((prev) => {
          const id = rid();
          const next = a.isDefault ? prev.map((x) => ({ ...x, isDefault: false })) : prev;
          return [...next, { ...a, id, isDefault: a.isDefault || prev.length === 0 }];
        });
        toast.success("Address saved");
      },
      updateAddress: (id, a) =>
        setAddresses((prev) =>
          prev.map((x) => (x.id === id ? { ...x, ...a } : a.isDefault ? { ...x, isDefault: false } : x)),
        ),
      removeAddress: (id) => {
        setAddresses((prev) => prev.filter((x) => x.id !== id));
        toast("Address removed");
      },
      setDefaultAddress: (id) =>
        setAddresses((prev) => prev.map((x) => ({ ...x, isDefault: x.id === id }))),

      addCard: ({ number, ...rest }) => {
        const last4 = number.replace(/\s+/g, "").slice(-4);
        setCards((prev) => {
          const id = rid();
          const next = rest.isDefault ? prev.map((x) => ({ ...x, isDefault: false })) : prev;
          return [...next, { ...rest, last4, id, isDefault: rest.isDefault || prev.length === 0 }];
        });
        toast.success("Card added to your wallet");
      },
      removeCard: (id) => {
        setCards((prev) => prev.filter((x) => x.id !== id));
        toast("Card removed");
      },
      setDefaultCard: (id) =>
        setCards((prev) => prev.map((x) => ({ ...x, isDefault: x.id === id }))),

      placeOrder: (items, total) => {
        const order: Order = {
          id: `MV ${Math.floor(20000 + Math.random() * 9000)}`,
          date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }),
          total,
          status: "Processing",
          items,
        };
        setOrders((prev) => [order, ...prev]);
        toast.success("Order placed", { description: order.id });
        return order;
      },
      cancelOrder: (id) => {
        setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: "Cancelled" } : o)));
        toast("Order cancelled");
      },

      bookAppointment: (a) => {
        setAppointments((prev) => [{ ...a, id: rid() }, ...prev]);
        toast.success("Appointment booked", { description: `${a.date} at ${a.time}` });
      },
      cancelAppointment: (id) => {
        setAppointments((prev) => prev.filter((a) => a.id !== id));
        toast("Appointment cancelled");
      },

      setNotification: (key, on) => setNotifications((prev) => ({ ...prev, [key]: on })),
    }),
    [profile, addresses, cards, orders, appointments, notifications],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useUser() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useUser must be inside UserProvider");
  return c;
}
