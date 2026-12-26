# Bitwise Display

**[Flip the switches](https://thomasjmcgovern.github.io/BitwiseDisplay/)** · [Read the original C program](./BitwiseDisplay_AND_OR/bitwise.c)

I wrote this exercise in C in 2021. I built a little switchboard so you can see how a mask changes an integer, one bit at a time.

[![Try the switchboard with 12 AND 10 and compare the result with the original C output](./assets/preview.jpg)](https://thomasjmcgovern.github.io/BitwiseDisplay/)

## Start with 12 and 10

1. Look at the two orange switches in the column worth 8. It’s the only column where both switches are on, so **AND** gives you 8.
2. Choose **OR**. The columns worth 4 and 2 light up too. Now you have 14.
3. Turn on the last switch in the mask. The result goes up by 1. Switch back to **AND** and see why it drops back to 8.

You can also type a decimal value from 0 to 255. Use Tab to move between controls, Space to flip a bit and the arrow keys to change operations when the selector has focus. **Reset** returns to the original example.

The browser recreates the selected output block from the C program. The switches control the last eight bits of a 32-bit unsigned integer. The first three groups stay at zero.

## Run the original exercise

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

## Check the browser version

The [logic tests](./logic.test.mjs) compare both operations with truth tables for all 65,536 input and mask pairs. They also check the switch weights, decimal input and the spacing in the original C output.

From the repository root, run the tests with Node.js 20 or newer and start a local web server.

```sh
node --test
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [localhost on port 8080](http://127.0.0.1:8080/). The switchboard runs in your browser with no packages to install.

[Outfit](./assets/outfit-OFL.txt) is included under the SIL Open Font License.
