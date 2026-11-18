import type { Certificate } from "@/types/certificate";

export function useCertificates() {
  const items = ref<Certificate[]>([
    {
      title: "Legacy Responsive Web Design v8",
      issuer: "freeCodeCamp",
      issueDate: "2022-07",
      certificateUrl:
        "https://www.freecodecamp.org/certification/silvesterlhwali123@gmail.com/responsive-web-design",
      imageUrl: "/certificates/responsive-web-design.webp",
    },
    {
      title: "Back End Development and APIs",
      issuer: "freeCodeCamp",
      issueDate: "2022-01",
      certificateUrl:
        "https://www.freecodecamp.org/certification/silvesterlhwali123@gmail.com/back-end-development-and-apis",
      imageUrl: "/certificates/back-end-development.webp",
    },
  ]);

  return { items };
}
