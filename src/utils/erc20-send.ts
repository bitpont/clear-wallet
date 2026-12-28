import { MaxUint256, parseUnits } from "ethers"

export function checkTokenAmount(text: string, decimals: bigint, balance: bigint) {
    if (typeof text !== "string" || !/^(?:\d+\.?\d*|\.\d+)$/.test(text) ||
        typeof decimals !== "bigint" || typeof balance !== "bigint" ||
        balance < 0n || balance > MaxUint256) {
        throw new Error("Invalid token amount or balance")
    }
    const value = parseUnits(text, decimals)
    if (value <= 0n || value > MaxUint256) throw new Error("Invalid token amount")
    return { value, insufficient: value > balance }
}
