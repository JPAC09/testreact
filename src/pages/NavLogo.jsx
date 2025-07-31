function NavLogo({ logo, alt }) {
  return (
    <div className="navlogo bgblue fontwhite">
      <img src={logo} alt={alt} width="80%" />
    </div>
  );
}

export default NavLogo;
