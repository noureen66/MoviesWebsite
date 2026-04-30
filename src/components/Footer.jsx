import { styled } from "@mui/system";

const FooterContainer = styled("footer")({
  width: "100%",
  padding: "16px",
  textAlign: "center",
  color: "white",
  background: "linear-gradient(90deg, #111, #1f1f1f)",
  fontSize: "14px",
  letterSpacing: "1px",
  marginTop: "auto",
});

function Footer() {
  return <FooterContainer>© 2026 Movies App</FooterContainer>;
}

export default Footer;
