/**
 * Product categories and subcategories for Nikka Industrial
 * Based on the 12 major categories and 68 subcategories structure
 */

export interface ProductSubcategory {
  id: string;
  name: string;
  description?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  description: string;
  icon?: string;
  subcategories: ProductSubcategory[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "buckles",
    name: "Buckles",
    description: "Premium buckles for bags, belts, and accessories. Available in various finishes and materials including stainless steel.",
    subcategories: [
      { id: "side-release-buckles", name: "Side Release Buckles" },
      { id: "center-release-buckles", name: "Center Release Buckles" },
      { id: "magnetic-buckles", name: "Magnetic Buckles" },
      { id: "belt-buckles", name: "Belt Buckles" },
      { id: "adjustable-buckles", name: "Adjustable Buckles" },
      { id: "decorative-buckles", name: "Decorative Buckles" },
    ],
  },
  {
    id: "locks",
    name: "Locks",
    description: "High-security locks and clasps for luxury handbags and leather goods. Precision-engineered for reliability.",
    subcategories: [
      { id: "twist-locks", name: "Twist Locks" },
      { id: "push-locks", name: "Push Locks" },
      { id: "magnetic-locks", name: "Magnetic Locks" },
      { id: "combination-locks", name: "Combination Locks" },
      { id: "key-locks", name: "Key Locks" },
      { id: "turn-locks", name: "Turn Locks" },
    ],
  },
  {
    id: "chains",
    name: "Chains",
    description: "Elegant chains for handbag straps and decorative elements. Crafted with precision for luxury applications.",
    subcategories: [
      { id: "curb-chains", name: "Curb Chains" },
      { id: "cable-chains", name: "Cable Chains" },
      { id: "ball-chains", name: "Ball Chains" },
      { id: "rope-chains", name: "Rope Chains" },
      { id: "decorative-chains", name: "Decorative Chains" },
      { id: "shoulder-chains", name: "Shoulder Chains" },
    ],
  },
  {
    id: "rings",
    name: "Rings & D-Rings",
    description: "Versatile rings and D-rings for strap attachments and decorative purposes. Available in multiple sizes and finishes.",
    subcategories: [
      { id: "o-rings", name: "O-Rings" },
      { id: "d-rings", name: "D-Rings" },
      { id: "square-rings", name: "Square Rings" },
      { id: "oval-rings", name: "Oval Rings" },
      { id: "welded-rings", name: "Welded Rings" },
      { id: "split-rings", name: "Split Rings" },
    ],
  },
  {
    id: "rivets",
    name: "Rivets & Studs",
    description: "Decorative and functional rivets and studs for leather goods. Precision-crafted for consistent quality.",
    subcategories: [
      { id: "double-cap-rivets", name: "Double Cap Rivets" },
      { id: "rapid-rivets", name: "Rapid Rivets" },
      { id: "tubular-rivets", name: "Tubular Rivets" },
      { id: "decorative-studs", name: "Decorative Studs" },
      { id: "pyramid-studs", name: "Pyramid Studs" },
      { id: "dome-studs", name: "Dome Studs" },
    ],
  },
  {
    id: "snaps",
    name: "Snaps & Buttons",
    description: "High-quality snaps and buttons for closures and decorative elements. Engineered for durability.",
    subcategories: [
      { id: "press-studs", name: "Press Studs" },
      { id: "magnetic-snaps", name: "Magnetic Snaps" },
      { id: "spring-snaps", name: "Spring Snaps" },
      { id: "decorative-buttons", name: "Decorative Buttons" },
      { id: "covered-buttons", name: "Covered Buttons" },
      { id: "shank-buttons", name: "Shank Buttons" },
    ],
  },
  {
    id: "zippers",
    name: "Zippers & Pullers",
    description: "Premium zippers and custom pullers for luxury bags and accessories. Smooth operation guaranteed.",
    subcategories: [
      { id: "metal-zippers", name: "Metal Zippers" },
      { id: "nylon-zippers", name: "Nylon Zippers" },
      { id: "invisible-zippers", name: "Invisible Zippers" },
      { id: "custom-pullers", name: "Custom Pullers" },
      { id: "decorative-pullers", name: "Decorative Pullers" },
      { id: "zipper-sliders", name: "Zipper Sliders" },
    ],
  },
  {
    id: "hooks",
    name: "Hooks & Clasps",
    description: "Functional hooks and clasps for bag closures and strap connections. Built for strength and style.",
    subcategories: [
      { id: "swivel-hooks", name: "Swivel Hooks" },
      { id: "trigger-hooks", name: "Trigger Hooks" },
      { id: "lobster-clasps", name: "Lobster Clasps" },
      { id: "spring-hooks", name: "Spring Hooks" },
      { id: "carabiner-hooks", name: "Carabiner Hooks" },
      { id: "s-hooks", name: "S-Hooks" },
    ],
  },
  {
    id: "eyelets",
    name: "Eyelets & Grommets",
    description: "Precision eyelets and grommets for reinforcement and decoration. Available in various sizes.",
    subcategories: [
      { id: "plain-eyelets", name: "Plain Eyelets" },
      { id: "decorative-eyelets", name: "Decorative Eyelets" },
      { id: "grommets", name: "Grommets" },
      { id: "washer-eyelets", name: "Washer Eyelets" },
      { id: "self-piercing-eyelets", name: "Self-Piercing Eyelets" },
    ],
  },
  {
    id: "sliders",
    name: "Sliders & Adjusters",
    description: "Strap sliders and adjusters for functional and aesthetic strap management. Smooth adjustment mechanism.",
    subcategories: [
      { id: "strap-sliders", name: "Strap Sliders" },
      { id: "tri-glide-sliders", name: "Tri-Glide Sliders" },
      { id: "ladder-locks", name: "Ladder Locks" },
      { id: "cam-locks", name: "Cam Locks" },
      { id: "adjustable-sliders", name: "Adjustable Sliders" },
      { id: "decorative-sliders", name: "Decorative Sliders" },
    ],
  },
  {
    id: "feet",
    name: "Bag Feet & Corners",
    description: "Protective feet and corner protectors for luxury bags. Extends bag life while adding elegance.",
    subcategories: [
      { id: "round-feet", name: "Round Feet" },
      { id: "square-feet", name: "Square Feet" },
      { id: "decorative-feet", name: "Decorative Feet" },
      { id: "corner-protectors", name: "Corner Protectors" },
      { id: "bottom-studs", name: "Bottom Studs" },
    ],
  },
  {
    id: "labels",
    name: "Labels & Plates",
    description: "Custom metal labels and nameplates for brand identity. Precision engraving available.",
    subcategories: [
      { id: "metal-labels", name: "Metal Labels" },
      { id: "embossed-plates", name: "Embossed Plates" },
      { id: "engraved-plates", name: "Engraved Plates" },
      { id: "logo-plates", name: "Logo Plates" },
      { id: "brand-tags", name: "Brand Tags" },
      { id: "custom-nameplates", name: "Custom Nameplates" },
    ],
  },
];

/**
 * Get all product categories
 */
export function getAllCategories(): ProductCategory[] {
  return PRODUCT_CATEGORIES;
}

/**
 * Get category by ID
 */
export function getCategoryById(id: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((cat) => cat.id === id);
}

/**
 * Get all subcategories across all categories
 */
export function getAllSubcategories(): ProductSubcategory[] {
  return PRODUCT_CATEGORIES.flatMap((cat) => cat.subcategories);
}

/**
 * Get total count of categories and subcategories
 */
export function getProductCounts() {
  return {
    categories: PRODUCT_CATEGORIES.length,
    subcategories: getAllSubcategories().length,
  };
}
