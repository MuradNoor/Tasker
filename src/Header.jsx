import LWSLogo from "./assets/lws-logo-en.svg";

const Header = () => {
  return (
    <>
      <nav className="py-6 md:py-8 top-0 fixed w-full bg-[#191D26]! z-50">
        <div className="container mx-auto flex items-center justify-between gap-x-6">
          <a href="/">
            <img className="h-11.25" src={LWSLogo} alt="LWS" />
          </a>
        </div>
      </nav>
    </>
  );
};

export default Header;
