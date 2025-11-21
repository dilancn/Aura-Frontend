import Link from "next/link";
import Button from "@/components/ui/Button";
import AnimatedText from "@/components/ui/AnimatedText";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-24">
      <div className="text-center">
        <AnimatedText variant="fade">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 text-gradient">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-200">
            Page Not Found
          </h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link href="/">
            <Button size="lg">Go Home</Button>
          </Link>
        </AnimatedText>
      </div>
    </div>
  );
}

