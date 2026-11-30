import { LenisProvider } from "@/components/LenisProvider";
import { LandingPage } from "@/components/landing/LandingPage";

export default function HomePage() {
  return (
    <LenisProvider>
      <LandingPage />
    </LenisProvider>
  );
}
