# keys-locked-excuse-line

One sentence, spoken by the keys themselves from inside the flat, with the
owner stuck at the door. `main.ts` (Node 22, standard library only)
validates the line — single sentence, 25–40 words, printable ASCII, story
beats in order, first-person keys throughout — writes it to `entry.txt`
under `MAKEFUN_OUTPUT_DIR` (default `./out`), verifies the readback
byte-for-byte, and prints it.

```sh
node main.ts
```

MIT — see [LICENSE](LICENSE).
