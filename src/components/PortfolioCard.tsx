import { Paper, type PaperProps } from "@mui/material";
import { PORTRAIT_LAYOUT } from "../theme/portrait";

export default function PortfolioCard({ sx = [], ...props }: PaperProps) {
  return (
    <Paper
      {...props}
      elevation={0}
      sx={[
        {
          boxSizing: "border-box",
          height: "clamp(474px, calc(92svh - 136px), min(76svh + 14px, 894px))",
          overflowY: "auto",
          scrollbarWidth: "thin",
          scrollbarColor: "#cbd5e1 transparent",
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: "20px",
          boxShadow: "0 16px 40px -16px rgba(15,23,42,.16), 0 3px 8px rgba(15,23,42,.04)",
          p: { md: 3, lg: 4 },
          [PORTRAIT_LAYOUT]: {
            height: "auto",
            overflow: "visible",
            p: { xs: 2.5, sm: 3.5 },
            borderRadius: "16px",
            boxShadow: "0 6px 18px rgba(15,23,42,.05)",
            "& .MuiTypography-h4": { fontSize: "1.625rem" },
            "& .MuiTypography-h6": { fontSize: "1.0625rem" },
            "& .MuiTypography-body1": { fontSize: "0.9375rem" },
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  );
}
