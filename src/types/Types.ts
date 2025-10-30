import type { Mode, ProductCategory, TabsEnum } from "./Constants";

export type ProductCategoryType = typeof ProductCategory[keyof typeof ProductCategory];
export type ModeType = typeof Mode[keyof typeof Mode];
export type TabsType = typeof TabsEnum[keyof typeof TabsEnum];