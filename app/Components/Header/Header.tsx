import Link from "next/link";

export default function Header() {
  return (
    <header >
      <nav >
        <div>
          <ul className="flex space-x-6">
            <li>
              <Link
                href="/contact"
                className="hover:text-gray-300 transition-colors duration-200"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-gray-300 transition-colors duration-200"
              >
                About
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
