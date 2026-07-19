import { GiCakeSlice, GiHeartNecklace, GiCupcake, GiPartyPopper, GiCrown } from "react-icons/gi";
import { FaCamera, FaUserFriends, FaStar, FaRing, FaBirthdayCake } from "react-icons/fa";

const categories = [
  { name: "Birthday Cakes", icon: GiPartyPopper },
  { name: "Anniversary Cakes", icon: GiHeartNecklace },
  { name: "Wedding Cakes", icon: FaRing },
  { name: "Couple Cakes", icon: FaUserFriends },
  { name: "Doll Cakes", icon: GiCrown },
  { name: "Theme Cakes", icon: GiCakeSlice },
  { name: "Photo Cakes", icon: FaCamera },
  { name: "Designer Cakes", icon: FaStar },
  { name: "Bento Cakes", icon: GiCupcake },
  { name: "Custom Cakes", icon: FaBirthdayCake },
];

export default categories;
