"use client";

import { Instagram, Facebook, Twitter } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);


  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {year} Barba & Navalha. Todos os direitos reservados.
          </p>
        </div>
        <div className="flex items-center gap-4">
        <Link
  href="https://www.instagram.com/8ight.digital"
  target="_blank"
  rel="noreferrer"
  aria-label="Instagram"
>
  <Instagram className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
</Link>

<Link
  href="https://www.instagram.com/8ight.digital"
  target="_blank"
  rel="noreferrer"
  aria-label="Facebook"
>
  <Facebook className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
</Link>

<Link
  href="https://www.instagram.com/8ight.digital"
  target="_blank"
  rel="noreferrer"
  aria-label="Twitter"
>
  <Twitter className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
</Link>
        </div>
      </div>
    </footer>
  );
}
