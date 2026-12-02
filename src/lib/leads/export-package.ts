import { gzipSync } from "node:zlib";

export type PackageFile = { name: string; bytes: Buffer };

function octal(target: Buffer, start: number, length: number, value: number) {
  target.write(`${Math.max(0, value).toString(8).padStart(length - 1, "0")}\0`, start, length, "ascii");
}

export function createTarGzip(files: PackageFile[]) {
  const blocks: Buffer[] = [];
  for (const file of files) {
    const name = file.name.replace(/[^a-zA-Z0-9._/-]/g, "_").slice(0, 100);
    if (!name || name.startsWith("/") || name.split("/").includes("..")) throw new Error("invalid_package_path");
    const header = Buffer.alloc(512);
    header.write(name, 0, 100, "utf8");
    octal(header, 100, 8, 0o644); octal(header, 108, 8, 0); octal(header, 116, 8, 0); octal(header, 124, 12, file.bytes.length); octal(header, 136, 12, Math.floor(Date.now() / 1000));
    header.fill(0x20, 148, 156); header[156] = 0x30; header.write("ustar\0", 257, 6, "ascii"); header.write("00", 263, 2, "ascii");
    const checksum = header.reduce((sum, byte) => sum + byte, 0);
    header.write(`${checksum.toString(8).padStart(6, "0")}\0 `, 148, 8, "ascii");
    blocks.push(header, file.bytes);
    const padding = (512 - (file.bytes.length % 512)) % 512;
    if (padding) blocks.push(Buffer.alloc(padding));
  }
  blocks.push(Buffer.alloc(1024));
  return gzipSync(Buffer.concat(blocks));
}
