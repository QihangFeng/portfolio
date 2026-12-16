import { Box, Paper, type PaperProps } from "@mui/material";
import { PORTRAIT_LAYOUT } from "../theme/portrait";

// A silver bevel outside the scroll area keeps the edge still as the text moves.
function LiquidGlassCard({ children, sx = [], ...paperProps }: PaperProps) {
  return (
    <Box
      data-liquid-glass-card="true"
      sx={{
        "--bevel": "7px",
        minWidth: 0,
        borderRadius: "calc(18px + var(--bevel))",
        padding: "var(--bevel)",
        background: `linear-gradient(140deg,
          rgba(255,255,255,.92), rgba(177,197,216,.48) 26%,
          rgba(245,252,255,.62) 52%, rgba(142,166,189,.52) 84%, rgba(233,246,255,.8))`,
        boxShadow: `0 18px 42px -14px rgba(38,69,102,.24), 0 3px 8px rgba(38,69,102,.09),
          inset 1px 1px 1px white, inset -1px -2px 2px rgba(78,102,129,.22)`,
        // Only desktop samples the backdrop. Touch layouts use a static tint.
        backdropFilter: "blur(12px) saturate(115%)",
        WebkitBackdropFilter: "blur(12px) saturate(115%)",
        '[data-lightweight="true"] &': {
          "--bevel": "4px",
          backdropFilter: "none",
          WebkitBackdropFilter: "none",
          background: "linear-gradient(145deg, #fff, #dce8f4 55%, #c9d9e8)",
          boxShadow: "0 6px 18px rgba(38,69,102,.09), inset 0 1px 1px white",
        },
        "@media (max-width: 599px)": { "--bevel": "3px" },
      }}
    >
      <Paper
        {...paperProps}
        elevation={0}
        sx={[
          {
            boxSizing: "border-box",
            height: "clamp(460px, calc(92svh - 150px), min(76svh, 880px))",
            overflowY: "auto",
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(80,108,140,.35) transparent",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,.88)",
            p: { md: 3, lg: 3.5 },
            color: "#172940",
            background: `linear-gradient(138deg,
              rgba(255,255,255,.88), rgba(255,255,255,.56) 43%, rgba(245,251,255,.66))`,
            boxShadow: `0 0 0 1px rgba(83,115,147,.13), inset 2px 2px 6px rgba(255,255,255,.7),
              inset -2px -3px 6px rgba(100,130,160,.09)`,
            '[data-lightweight="true"] &': {
              background: "linear-gradient(140deg, #fff, #f2f7fd 60%, #f6fbfc)",
              boxShadow: "0 0 0 1px rgba(83,115,147,.1)",
            },
            [PORTRAIT_LAYOUT]: {
              height: "auto",
              overflow: "visible",
              p: { xs: 2, sm: 3 },
              "& .MuiTypography-h4": { fontSize: "1.75rem", lineHeight: 1.25 },
            },
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        {children}
      </Paper>
    </Box>
  );
}

export default LiquidGlassCard;
