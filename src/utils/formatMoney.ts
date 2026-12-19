export function formatMoney(num: number): string {
    const pounds = num / 100
    return pounds.toLocaleString("en-GB", { style: "currency", currency: "GBP" })
}
