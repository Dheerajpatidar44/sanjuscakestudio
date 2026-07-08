import { GiCakeSlice } from "react-icons/gi";
import { FaClipboardList, FaShoppingBag } from "react-icons/fa";

const steps = [
  {
    number: 1,
    title: "Choose Cake",
    description: "Browse our menu and pick your favourite cake or tell us your custom idea.",
    icon: GiCakeSlice,
  },
  {
    number: 2,
    title: "Share Details",
    description: "Share the date, flavour, design, and any special requirements via WhatsApp.",
    icon: FaClipboardList,
  },
  {
    number: 3,
    title: "Confirm & Pickup",
    description: "Confirm your order, and pick up your freshly baked cake on the scheduled day.",
    icon: FaShoppingBag,
  },
];

export default steps;
