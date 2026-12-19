import { Share, Order } from "@/types";

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomDelay(): number {
    const delay = 300 + Math.random() * 500
    return delay
}

function maybeFail(): void {
if (Math.random() < 0.1) {
  throw new Error("Network error, please try again");
}
}

const shares: Share[] = [
  {
    ticker: "TSCO",
    name: "Tesco",
    pricePence: 481,
    changePence: -11,
    description: "UK's biggest supermarket",
  },
  {
    ticker: "BP",
    name: "BP",
    pricePence: 522,
    changePence: 7,
    description: "Oil and gas",
  },
  {
    ticker: "LLOY",
    name: "Lloyds Banking Group",
    pricePence: 113,
    changePence: 1,
    description: "UK high-street bank",
  },
  {
    ticker: "RR",
    name: "Rolls-Royce Holdings",
    pricePence: 1337,
    changePence: 23,
    description: "Aircraft engines and power",
  },
  {
    ticker: "AZN",
    name: "AstraZeneca",
    pricePence: 13506,
    changePence: 124,
    description: "Pharmaceuticals",
  },
  {
    ticker: "VOD",
    name: "Vodafone",
    pricePence: 99,
    changePence: -1,
    description: "Mobile and broadband",
  },
  {
    ticker: "SBRY",
    name: "Sainsbury's",
    pricePence: 296,
    changePence: -7,
    description: "Supermarket",
  },
  {
    ticker: "BATS",
    name: "British American Tobacco",
    pricePence: 4591,
    changePence: -116,
    description: "Tobacco and nicotine products",
  },
];

export async function getShares(): Promise<Share[]> {
  await wait(randomDelay());
  maybeFail();
  return shares;
}

export async function getQuote(ticker: string): Promise<Share> {
    await wait(randomDelay());
    maybeFail();
    const share = shares.find((s) => ticker === s.ticker);
    if (share === undefined) {
        throw new Error("Share not found")
    }
    return share
}

export async function placeOrder(order: Order): Promise<void> {
    await wait(randomDelay());
    maybeFail();
    if (order.quantity <= 0) {
     throw new Error("Can't place order for 0 or negative")
    }
}