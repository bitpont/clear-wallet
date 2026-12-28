import { expect, test } from "bun:test"
import { baseFundingLinks, checkTokenAmount } from "@/utils/erc20-send"

test("compares the entered token amount with the exact on-chain balance", () => {
    expect(checkTokenAmount("2", 6n, 1000000n).insufficient).toBe(true)
    expect(checkTokenAmount("0.1", 6n, 1000000n).insufficient).toBe(false)
    expect(checkTokenAmount("1", 6n, 1000000n)).toEqual({ value: 1000000n, insufficient: false })
    expect(checkTokenAmount("9007199254.740993", 6n, 9007199254740992n).insufficient).toBe(true)
    expect(checkTokenAmount("9007199254.740992", 6n, 9007199254740993n).insufficient).toBe(false)
})

test("invalid inputs stop before preparing a transfer", () => {
    for (const text of ["", "0", "-1", "1e9", "0.0000001", "1.2.3", "9".repeat(80)]) {
        expect(() => checkTokenAmount(text, 6n, 1n)).toThrow()
    }
    expect(() => checkTokenAmount("1", 0n, -1n)).toThrow()
})

test("funding is opt-in and limited to a confirmed native USDC shortfall on Base", () => {
    const short = { chainId: 8453, token: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
        decimals: 6n, insufficient: true }
    expect(baseFundingLinks(false, short)).toBeUndefined()
    for (const change of [{ chainId: 1 }, { insufficient: false }, { decimals: 18n },
        { token: "0xd9aaec86b65d86f6a7b5b1b0c42ffa531710b6ca" }]) {
        expect(baseFundingLinks(true, { ...short, ...change })).toBeUndefined()
    }
    expect(baseFundingLinks(true, short)).toEqual({
        swap: "https://www.bitpont.com/swap/base/usdbc/usdc/#swap-workspace",
        bridge: "https://www.bitpont.com/bridge/polygon/usdc/base/usdc/#bridgeTicket",
    })
})
