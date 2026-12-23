export interface RouteItemType {
    label: string;
    path: string;
}

export const getRouteItems = (t: (key: string) => string): RouteItemType[] => [
    { label: t("navigation.HOW_TO_START"), path: "#howtostart" },
    { label: t("navigation.FORUM"), path: "https://gta5grand.com/forum/" },
    { label: t("navigation.TECHNICAL_SUPPORT"), path: "https://gta5grand.com/forum/technical/en/" },
]