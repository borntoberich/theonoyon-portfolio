import { ogAlt, ogSize, renderHomeOgImage, toJpeg } from "@/lib/og"

export const alt = ogAlt
export const size = ogSize
export const contentType = "image/jpeg"

export default async function Image() {
  return toJpeg(await renderHomeOgImage())
}
