export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b">
      <h1 className="text-xl font-bold">
        Derek Lin
      </h1>

      <ul className="flex gap-6 text-sm font-medium">
        <li>
          <a href="#about" className="hover:text-black-500">
            About
          </a>
        </li>

        <li>
          <a href="#projects" className="hover:text-black-500">
            Projects
          </a>
        </li>

         <li>
          <a href="#Resume" className="hover:text-black-500">
            Resume
          </a>
        </li>

         <li>
          <a href="#Skills" className="hover:text-black-500">
            Skills
          </a>
        </li>

        <li>
          <a href="#contact" className="hover:text-black-500">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}