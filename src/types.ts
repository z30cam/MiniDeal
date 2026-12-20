export type Share = {
    ticker: string;
    name: string;
    pricePence: number;
    changePence: number;
    description: string;
};

export type Holding = {
    ticker: string;
    quantity: number;
};

export type Order = {
    ticker: string;
    side: "buy" | "sell";
    quantity: number;
};