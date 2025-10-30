export const ProductCategory = {
        Smartphones: 'smartphones',
        TVs: 'tvs',
        Audio: 'audio',
        Computers: 'computers',
        Video: 'video',
} as const;

export const Mode = {
        PRODUCT: 'product',
        ARRIVAL: 'arrival',
} as const;

export const TabsEnum = {
        ARRIVAL: 'ARRIVAL',
        PRODUCT: 'PRODUCT',
} as const;

export const mapLocale = (lang: string): string => {
        switch (lang) {
                case "ua":
                        return "uk-UA";
                case "en":
                        return "en-GB";
                default:
                        return lang;
        }
};