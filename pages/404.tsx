import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

import Head from "components/Head/Head";
import Search from "components/Home/Search";
import Footer from "components/Footer/Footer";
import Wordmark from "components/Logo/Logo";

const NotFound = () => {
  const { asPath } = useRouter();
  return (
    <main id="main-content" className="background">
      <Head title="No setlists found | GigPlayList" />
      <header className="w-full max-w-5xl">
        <Link href="/" aria-label="GigPlayList home">
          <Wordmark className="text-2xl" />
        </Link>
      </header>
      <div className="w-full max-w-5xl flex-1 py-20">
        <h1 className="display text-6xl sm:text-7xl">No setlists here</h1>
        <p className="mb-8 mt-6 max-w-md text-lg text-white/80">
          setlist.fm has no recent shows under this name. Check the spelling, or
          pick the artist from the suggestions.
        </p>
        {/* Another failed search lands on this same page, so the key gives it
            a fresh box instead of one still showing the spinner. */}
        <Search key={asPath} />
      </div>
      <Footer />
    </main>
  );
};

export default NotFound;
