import { AppBar, Avatar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import TranslateIcon from "@mui/icons-material/Translate";
import { useContent } from "../content/useContent";
import type { NavigationProps } from "../types/navigation";
import { panelLink } from "../pages";

interface HeaderProps extends NavigationProps {
  isPortrait: boolean;
  instant: boolean;
}

function Header({ activePanel, setActivePanel, isPortrait, instant }: HeaderProps) {
  const { language, setLanguage, uiText, profile } = useContent();
  const buttonWidth = 96;
  const gap = 24;
  const activeIndex = uiText.navigation.findIndex(
    (item) => item.value === activePanel,
  );

  if (isPortrait) {
    return (
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          color: "text.primary",
          backgroundColor: "#fff",
          "@media (max-height: 500px)": { position: "static" },
          borderBottom: "1px solid",
          borderColor: "divider",
          pt: "env(safe-area-inset-top, 0px)",
          zIndex: 1300,
        }}
      >
        <Toolbar
          sx={{
            minHeight: "64px !important",
            "@media (max-height: 500px)": { minHeight: "52px !important" },
            px: { xs: 2.5, sm: 4 },
            gap: 1.5,
            maxWidth: 760,
            width: "100%",
            boxSizing: "border-box",
            mx: "auto",
          }}
        >
          <Avatar
            sx={{ width: 32, height: 32, fontSize: 13, fontWeight: 800, bgcolor: "primary.main" }}
          >
            {profile.initials}
          </Avatar>
          <Typography sx={{
            fontWeight: 700,
            fontSize: "0.9375rem",
            lineHeight: 1.5,
            letterSpacing: 0,
            flexGrow: 1,
          }}>
            {profile.name}
          </Typography>
          <Button
            variant="outlined"
            disableRipple
            aria-label={uiText.language.switchLabel}
            lang={language === "en" ? "zh-CN" : "en"}
            onClick={() => setLanguage(current => current === "en" ? "zh-CN" : "en")}
            startIcon={<TranslateIcon sx={{ fontSize: "18px !important" }} />}
            sx={{
              minHeight: 44,
              minWidth: 82,
              px: 1.25,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.8125rem",
              whiteSpace: "nowrap",
              borderColor: "divider",
              color: "text.secondary",
            }}
          >
            {uiText.language.buttonLabel}
          </Button>
        </Toolbar>
      </AppBar>
    );
  }
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "white",
        boxShadow: "inset 0 -1px #e2e8f0",
        color: "text.primary",
        pt: { xs: 7, md: 0 },
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "center" }}>
          <Box
            sx={{
              position: "relative",
              display: "flex",
              "--nav-button-width": {
                xs: "min(96px, calc((100vw - 48px) / 5))",
                sm: "min(96px, calc((100vw - 64px) / 5))",
                md: `${buttonWidth}px`,
              },
              "--nav-gap": { xs: "4px", md: `${gap}px` },
              gap: "var(--nav-gap)",
              alignSelf: "stretch",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                left: 0,
                width: "var(--nav-button-width)",
                bottom: 0,
                height: "3px",
                borderRadius: 2,
                backgroundColor: "primary.main",
                transform: `translateX(calc(${activeIndex} * (var(--nav-button-width) + var(--nav-gap))))`,
                transition: "transform 300ms ease",
                zIndex: 0,
              }}
            />
            {uiText.navigation.map((item) => {
              return (
                <Button
                  key={item.value}
                  disableRipple={instant}
                  aria-current={activePanel === item.value ? "page" : undefined}
                  {...panelLink(item.value, setActivePanel)}
                  sx={{
                    width: "var(--nav-button-width)",
                    minWidth: 0,
                    flexShrink: 0,
                    height: "44px",
                    px: { xs: 0.5, md: 2 },
                    zIndex: 1,
                    color:
                      activePanel === item.value ? "primary.main" : "text.secondary",
                    textTransform: "none",
                    fontSize: { xs: "13px", sm: "14px", md: "16px" },
                    fontWeight: activePanel === item.value ? 700 : 500,
                    borderRadius: 2,
                    transition: "color 250ms ease",
                    "&:hover": {
                      color: "primary.main",
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>
        </Toolbar>
      </Container>
      <Button
        variant="outlined"
        disableRipple={instant}
        aria-label={uiText.language.switchLabel}
        lang={language === "en" ? "zh-CN" : "en"}
        onClick={() => setLanguage(current => current === "en" ? "zh-CN" : "en")}
        startIcon={<TranslateIcon />}
        sx={{
          position: "absolute",
          right: { xs: 16, sm: 24 },
          top: { xs: 8, md: "50%" },
          transform: { xs: "none", md: "translateY(-50%)" },
          width: 112,
          height: 40,
          borderRadius: 2,
          textTransform: "none",
          whiteSpace: "nowrap",
          fontWeight: 600,
          borderColor: "divider",
          color: "text.secondary",
        }}
      >
        {uiText.language.buttonLabel}
      </Button>
    </AppBar>
  );
}

export default Header;
