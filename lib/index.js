import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "卫生间改造";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "bath_reno",
    description: "卫生间改造：返回适老化改造建议。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  return { output: { tips: ["淋浴椅（坐着洗防滑）", "防滑地垫+扶手", "浴缸改淋浴（跨入危险）", "恒温龙头（防烫）", "门口无障碍（轮椅）"] , note: "适老卫生间：淋浴椅+扶手+防滑垫+恒温龙头（防烫伤）；浴缸跨入是高风险动作（改淋浴）。" } };
})(args),
  }));
}

export { apply, inject, name };
