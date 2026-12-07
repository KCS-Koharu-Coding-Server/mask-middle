# mask-middle

[![npm version](https://img.shields.io/npm/v/%40kcs-koharu-coding-server%2Fmask-middle)](https://www.npmjs.com/package/@kcs-koharu-coding-server/mask-middle)
[![npm downloads](https://img.shields.io/npm/dm/%40kcs-koharu-coding-server%2Fmask-middle)](https://www.npmjs.com/package/@kcs-koharu-coding-server/mask-middle)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Mask the middle of a string while keeping its beginning and ending visible.

## Install

```bash
npm install @kcs-koharu-coding-server/mask-middle
```

## Usage

```js
import maskMiddle from "@kcs-koharu-coding-server/mask-middle";

maskMiddle("1234567890");
// "123****890"

maskMiddle("Koharu");
// "K****u"

maskMiddle("hello@example.com", { start: 2, end: 3 });
// "he************com"

maskMiddle("1234567890", { mask: "#" });
// "123####890"
```

## API

### `maskMiddle(value, options?)`

Returns a string with the middle characters replaced by a mask.

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string | number` | Required | Value to mask |
| `options.start` | `number` | Adaptive | Number of characters to keep at the beginning |
| `options.end` | `number` | Same as `start` | Number of characters to keep at the end |
| `options.mask` | `string` | `"*"` | Replacement string |

The default keeps up to three characters on each side. Shorter values keep at least one character on each side when possible.

### Examples

```js
maskMiddle("1234567890", { start: 2, end: 2 });
// "12******90"

maskMiddle("1234567890", { start: 0, end: 0 });
// "**********"

maskMiddle("1234567890", { mask: "[hidden]" });
// "123[hidden][hidden][hidden][hidden]890"
```

## Notes

- Works with Unicode code points, including emoji.
- Does not modify the original value.
- Throws a `TypeError` for `null` or `undefined`.
- Throws a `RangeError` when visible character counts are invalid.
- This is a display-masking utility, not encryption or secure data storage.

## License

MIT
