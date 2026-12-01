import Footer from "@/components/Footer";

export const metadata = {
  title: "Projects | Atul Raj",
  description:
    "Selected projects by Atul Raj spanning 3D campus navigation, full-stack web development, AI automation, and more.",
};
export default function Layout({ children }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}