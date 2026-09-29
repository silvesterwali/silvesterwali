export interface Sponsor {
  name: string;
  url: string;
  dofollow?: boolean;
}

export function useSponsors() {
  const items = ref<Sponsor[]>([
    { name: "Bit and Stack", url: "https://bitandstack.my.id", dofollow: true },
  ]);
  return { items };
}
