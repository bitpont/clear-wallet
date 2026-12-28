import { expect, test } from "bun:test"
import { checkTokenAmount } from "@/utils/erc20-send"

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
