import { Stack } from "@mui/material";
import NavIcons from "../NavIcons";

const Footer = () => {
  return (
    <Stack sx={{
      mt: "auto", borderTop: "1px solid #ddd",
                    
      bgcolor: "background.paper",
    }}>
      <NavIcons />
    </Stack>
  );
};

export default Footer;
