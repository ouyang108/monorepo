import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./index.ts"],
  format: "esm",
  dts: true, //生成声明文件
  clean: true,
  platform: "neutral",
});
