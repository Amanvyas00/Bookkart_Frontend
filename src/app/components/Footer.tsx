import { Clock, Facebook, HeadphonesIcon, Instagram, Shield, Twitter, Youtube } from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 ">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">ABOUT US</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about-us">About Us</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              USEFULL LINKS
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/how-it-works">How it works</Link>
              </li>
              <li>
                <Link href="/">Blog</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">POLICIES</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/terms-of-use">Terms Of Use </Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              STAY CONNECTED
            </h3>
            <div className="mb-4 flex space-x-4">
              <Link href="#" className="hover:text-white">
                <Facebook className="hover:text-white" />
              </Link>
              <Link href="#" className="hover:text-white">
                <Instagram className="hover:text-white" />
              </Link>
              <Link href="#" className="hover:text-white">
                <Youtube className="hover:text-white" />
              </Link>
              <Link href="#" className="hover:text-white">
                <Twitter className="hover:text-white" />
              </Link>
            </div>
            <p className="text-sm">
              `BookKart is a free platform where you can buy second hand books
              at very cheap prices. Buy used books online like college books,
              school books, much more near you.`
            </p>
          </div>
        </div>

        {/* feature section */}
        <section className="py-6">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="flex items-center gap-4 rounded-xl shadow-sm">
                <div className="rounded-full py-3">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Secure Payment</h3>
                  <p className="text-sm text-gray-500">
                    100% Secure Online Transaction
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl shadow-sm">
                <div className="rounded-full py-3">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Book-kart Trust</h3>
                  <p className="text-sm text-gray-500">
                    Money Transfered Safely after confirmation
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl shadow-sm">
                <div className="rounded-full py-3">
                  <HeadphonesIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Customer Support</h3>
                  <p className="text-sm text-gray-500">
                    Friendly Customer Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </footer>
  );
};

export default Footer;
