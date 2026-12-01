import Footer from "@/components/Footer";

export const metadata = {
  title: "About | Atul Raj",
  description:
    "Atul Raj — 1st-year B.Tech CSE (AI & ML) student at Asansol Engineering College and Co-Founder of NexusForge, building web platforms, 3D campus navigation, and automation tools.",
};
export default function Layout({ children }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
