import { useLocation, useNavigate } from "react-router-dom";

// Returns goTo("#about"): on the homepage it scrolls smoothly to the section;
// on any other page (e.g. a case study) it goes to the homepage at that section.
export function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (href) => {
    if (pathname === "/") {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/${href}`);
    }
  };
}
