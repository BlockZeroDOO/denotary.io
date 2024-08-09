import React from "react";

type CustomCSSProperties = React.CSSProperties & {
  [key: string]: string | number;
};

export const testnetTheme: CustomCSSProperties = {
  '--activeColor': '#E54345'
}

export const mainnetTheme: CustomCSSProperties = {
  '--activeColor': '#0EA4F5'
}
