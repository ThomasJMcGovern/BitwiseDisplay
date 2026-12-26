# Bitwise Display

A C exercise I wrote in 2021 to see how a mask changes an integer, one bit at a time. The program prints groups of eight bits so you can line up the input, the mask and the result.

## Try it

From the repository root, use a C compiler such as Clang or GCC.

```sh
cc -std=c11 BitwiseDisplay_AND_OR/bitwise.c -o bitwise
printf '12\n12\n10\n12\n10\n' | ./bitwise
```

The first input displays 12 in binary. The next two pairs use 12 and 10 for AND and OR. Here are the last four bits of each value.

| Value | Binary | Decimal |
| --- | --- | --- |
| Input | `1100` | 12 |
| Mask | `1010` | 10 |
| AND | `1000` | 8 |
| OR | `1110` | 14 |

AND keeps the bits that are set in both numbers. OR keeps those set in either number.

[Read the original C source](./BitwiseDisplay_AND_OR/bitwise.c)
