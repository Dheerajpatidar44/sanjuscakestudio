import { GiCakeSlice, GiHeartNecklace, GiCupcake, GiPartyPopper } from "react-icons/gi";
import { FaCamera, FaBorderAll } from "react-icons/fa";

const categories = [
  { name: "Birthday Cakes", icon: GiPartyPopper },
  { name: "Anniversary Cakes", icon: GiHeartNecklace },
  { name: "Bento Cakes", icon: GiCupcake },
  { name: "Theme Cakes", icon: GiCakeSlice },
  { name: "Photo Cakes", icon: FaCamera },
  { name: "All Cakes", icon: FaBorderAll },
];

export default categories;
