import { Box, Typography } from "@mui/material";
import { useContent } from "../content/useContent";
import { PORTRAIT_LAYOUT } from "../theme/portrait";

function Footer() {
  const { profile, uiText } = useContent();
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        borderTop: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        [PORTRAIT_LAYOUT]: {
          px: 3,
          py: 2,
        },
      }}
    >
      <Typography
        variant="body2"
        color="textSecondary"
        sx={{
          textAlign: "center",
          [PORTRAIT_LAYOUT]: { fontSize: "0.75rem", lineHeight: 1.6 },
        }}
      >
        © {new Date().getFullYear()} {profile.name}. {uiText.footer.rightsReserved}
      </Typography>
    </Box>
  );
}

export default Footer;
