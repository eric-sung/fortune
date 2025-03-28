import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <!-- Google tag (gtag.js) -->
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-GDWPP92DP7"></script>
      <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      
        gtag('config', 'G-GDWPP92DP7');
      </script>
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5289681693639345"
     crossorigin="anonymous"></script>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Link href="/">
            <Image src="/logo.svg" alt="Predictive Fortune Logo" width={40} height={40} />
          </Link>
          <Link href="/" className="text-xl font-bold gradient-text">Predictive Fortune</Link>
        </div>
        <nav className="hidden md:flex gap-8">
          <Link href="/#features" className="text-gray-700 hover:text-primary transition-colors">Features</Link>
          <Link href="/#how-it-works" className="text-gray-700 hover:text-primary transition-colors">How It Works</Link>
          <Link href="/#testimonials" className="text-gray-700 hover:text-primary transition-colors">Testimonials</Link>
          <Link href="/fortune-calculation" className="text-gray-700 hover:text-primary transition-colors">Calculation</Link>
          {/* <Link href="/#pricing" className="text-gray-700 hover:text-primary transition-colors">Pricing</Link> */}
          <Link href="/#faq" className="text-gray-700 hover:text-primary transition-colors">FAQ</Link>
        </nav>
        <div className="flex gap-4">
          {/* <Link href="/#contact" className="btn-secondary hidden md:block">Login</Link> */}
          <Link href="/fortune-calculation" className="btn-primary">StartCalculation</Link>
        </div>
      </div>
    </header>
  );
}
