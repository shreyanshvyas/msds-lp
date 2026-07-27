import edeptLogo from '@/assets/edept2.png';


export default function Footer() {
  return (
    <footer className="bg-slate-950 py-12 text-white/70">
      <div className="container-content grid gap-8 px-6 sm:px-10 lg:grid-cols-3 lg:px-16">
        <div>
          <img
            src={edeptLogo}
            alt="edept"
            className="h-10 w-auto"
            loading="lazy"
          />
         <p className="mt-4 max-w-xs text-base leading-8">
            Domestic Delivery, Global Competence. M.S. Data Science delivered
            with Mahindra University and Illinois Institute of Technology.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white/50">Program</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href="#program" className="hover:text-white">
                Program overview
              </a>
            </li>
            <li>
              <a href="#outcomes" className="hover:text-white">
                Graduate outcomes
              </a>
            </li>
            <li>
              <a href="#faqs" className="hover:text-white">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white/50">Contact</p>
          {/* TODO: replace with verified admissions contact details from the brochure. */}
          <ul className="mt-3 space-y-2 text-sm">
            <li>TODO: admissions email</li>
            <li>TODO: admissions phone number</li>
          </ul>
        </div>
      </div>

      <div className="container-content mt-10 border-t border-white/10 px-6 pt-6 text-xs text-white/40 sm:px-10 lg:px-16">
        <p>© {new Date().getFullYear()} edept. All rights reserved.</p>
      </div>
    </footer>
  );
}
