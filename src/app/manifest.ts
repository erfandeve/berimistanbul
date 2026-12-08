import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "بریم استانبول",
    short_name: "بریم استانبول",
    description: "رزرو آنلاین تور، تفریحات، هتل و اجاره خودرو در استانبول",
    start_url: "/",
    display: "standalone",
    dir: "rtl",
    lang: "fa",
    background_color: "#f5f7fb",
    theme_color: "#0b7a85",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
