import harbour from "../assets/koper-harbour.jpg";
import ship from "../assets/blog-container-ship.webp";
import yard from "../assets/blog-container-yard.webp";
import type { BlogPost } from "./blog";
export function blogImage(post: BlogPost) {
  if (post.artwork === "port") return { src: harbour, alt: "Container ship MSC HARMONY III at the Port of Koper", width: 1280, height: 841 };
  if (post.slug === "container-shipping-china-to-koper") return { src: ship, alt: "Container ship carrying freight by sea", width: 1920, height: 1279 };
  return { src: yard, alt: "Container terminal with a cargo vessel and loading cranes", width: 1824, height: 1365 };
}
