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

// Hosted market links never contain addresses, amounts or transfer data.
export function baseFundingLinks(enabled: boolean, transfer: {
    chainId: number, token: string, decimals: bigint, insufficient: boolean
}) {
    if (!enabled || !transfer.insufficient || transfer.chainId !== 8453 ||
        transfer.decimals !== 6n ||
        transfer.token.toLowerCase() !== "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913") return
    return {
        swap: "https://www.bitpont.com/swap/base/usdbc/usdc/#swap-workspace",
        bridge: "https://www.bitpont.com/bridge/polygon/usdc/base/usdc/#bridgeTicket",
    }
}
