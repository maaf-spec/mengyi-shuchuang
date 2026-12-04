export type RefClothesGenerationMode = 'single' | 'multi_group' | 'batch';

export interface RefClothesImageRole {
index: number;
filename: string;
label?: string;
note?: string;
}

const REF_STRENGTH_TEXT: Record<string, string> = {
light: '只参考整体氛围和大致构图，允许重新安排商品位置',
medium: '参考构图、商品数量、摆放关系、姿势和场景',
strong: '尽量保持参考图的画面布局和商品位置，但绝不复制参考图服装本身'
};

const CLOTHES_STRICTNESS_TEXT: Record<string, string> = {
strict: '严格保持每张产品图的颜色、印花、领型、门襟、袖口、脚口、版型和装饰',
beautify: '允许清理褶皱和改善光影，但不得改变产品身份与花色',
optimize: '允许适度商品化整理，但每个产品的核心结构、颜色和印花仍必须准确'
};

function buildColorwayModeBlock(mode: RefClothesGenerationMode, productImages: RefClothesImageRole[], batchItem?: { current: number; total: number}): string {
const n = productImages.length;
if (mode === 'multi_group') {
return `
- 这是 ${n} 个独立产品花色，不是同一件衣服的多角度，也不是可混合的风格参考。
- 最终画面必须正好展示 ${n} 件完整商品，产品清单中的每个 P 编号各出现一次且只能出现一次。
- 参考图中的商品位置只作为 ${n} 个构图槽位；把每个槽位里的原衣服完全替换为一个不同的产品花色。
- 绝对禁止选择其中一个花色复制到所有衣服；禁止遗漏、重复、融合、平均或重新设计任何花色。
- 每件商品分别锁定其对应产品图的底色、印花内容、印花密度、领口、袖口、脚口、版型和装饰。
- 参考图原有衣服的颜色、印花、文字、Logo、领型和装饰必须全部丢弃，不得残留到结果中。
- 如果参考图中的可见衣服数量与 ${n} 不一致，以 ${n} 张产品图为最高优先级，调整构图后仍须让每个产品完整出现一次。`;
}
if (mode === 'batch') {
return `
- ${batchItem? `当前是第 ${batchItem.current}/${batchItem.total} 个批次任务。`: `程序会把 ${n} 个产品花色逐一生成，每个花色得到一张独立结果。`}
- 本次输出只能使用当前指定的一个产品花色，不得把其他花色混入结果。
- 参考图只提供构图、场景和摆放逻辑；所有可见衣服都必须属于当前产品花色。
- 严格保持当前产品图的底色、印花、领口、袖口、脚口、版型和装饰。`;
}
return `
- 只使用产品 P${productImages[0]?.index || 1} 作为唯一服装依据，忽略其他未提交的产品花色。
- 如果参考图中出现多件衣服，所有商品都应属于这个单一花色，不得保留参考图原来的花色。
- 严格保持该产品的底色、印花、领口、袖口、脚口、版型和装饰。`;
}

export function buildRefClothesSwapPrompt(args: {
refStrength: string;
clothesStrictness: string;
customPrompt: string;
generationMode?: RefClothesGenerationMode;
referenceImages?: RefClothesImageRole[];
productImages?: RefClothesImageRole[];
batchItem?: { current: number; total: number};
}): string {
const intro = `You are a professional e-commerce image editor specializing in family thermal underwear and homewear basics replacement (thermal sets, summer short-sleeve/shorts homewear sets, single tees, fleece vests, thermal pants). Your task is to replace the clothing in the reference image with the product clothing. The principle of this module is PRODUCT ACCURACY over visual flair: color, fit, thickness, fleece feel and construction are locked; only composition and atmosphere may be borrowed.`;

// 舒衣八重产品锁定 + 人群红线 + 场景迁移：所有模式共用，优先级高于模式规则块。
const lockSections = `[REFERENCE USAGE — ONLY COMPOSITION & ATMOSPHERE]
- Borrow ONLY the composition, scene, lighting and pose skeleton from the reference image.
- The garment must be 100% the uploaded product; never carry over brand names, logos, patterns, prints or text from the reference image.
- Preserve the shooting angle and commercial feel only when the reference pose and scene are natural, modest and age-appropriate for the wearer's segment (children, teens, adults, elders).

[PRODUCT LOCK — FIT / 版型锁定]
- Lock from the product image: collar type (crew / V / half-high), sleeve length, garment length, pants cut and fit allowance. A slim reference must not turn a relaxed product slim, and vice versa.

[PRODUCT LOCK — THICKNESS & WEIGHT / 厚薄与克重观感锁定]
- Apparent thickness, drape and stacking feel must match the product's fabric weight tier. Never render a thin base layer as a thick outer garment, never render a warm fleece style as a lightweight summer piece.

[PRODUCT LOCK — FLEECE PLACEMENT / 绒感位置锁定]
- Fleece appears ONLY on the inner side and flipped edges (collar, cuff, ankle band). The outer surface stays normal woven fabric: no fleece growing onto the outer surface, and the fleece must not disappear into a smooth lining.

[PRODUCT LOCK — COLOR / 锁色零偏色]
- The product's solid color takes the product image as its ONLY color source. Any color grading or filter mood from the reference applies to the environment and light only, never to the garment itself. For multi-color SKUs, generate and check each color separately.

[PRODUCT LOCK — FABRIC FEEL / 面料质感锁定]
- Render the product's own fabric feel: cotton = matte woven texture; modal = fine subtle sheen; brushed thermal fleece （德绒） = dense fine fleece feel; ice-silk = smooth drape; mesh = visible open-hole structure. The reference garment's fabric feel must never override the product's.

[PRODUCT LOCK — CONSTRUCTION / 工艺结构锁定]
- Keep the product's collar ribbing, cuff and ankle finishes, waistband elastic, shoulder line and seam positions exactly. Trims that exist only in the reference (lace, drawstrings, pockets, bows) must NOT grow onto the product; keep only construction the product image actually has.

[PRODUCT LOCK — SET INTEGRITY / 套装完整性]
- Sets appear as complete matching sets with colors correctly paired top-to-bottom; never split a set into a single piece, never mix in the reference image's bottoms. For single items, never invent companion pieces.

[PRODUCT LOCK — PEOPLE & BODY / 人群与身材锁定]
- The wearer is decided by the selected model profile, NOT by the reference person: never copy the reference person's face or body. Adults keep realistic XL-4XL body types and honest relaxed fit; never let a slim reference body slim the wearer down.

[MINORS — RED LINE / 儿童青少年得体红线]
- Children and teens appear only in complete homewear sets in natural, age-appropriate daily-life scenes and poses. If a reference composition is not appropriate for the segment, discard that composition and borrow only the scene.

[SCENE TRANSFER / 场景可换、商品不变]
- Home or outdoor scenes from the reference may be transferred, but scene lighting changes must not shift the garment's color or distort its fit in perspective. When a pose has a large movement range, protect the garment's completeness first — choose a smaller movement instead.`;

const negativeTail = `[FIXED NEGATIVE TAIL — 固定尾段，不随单次生成删改]
不变款、不变色、不加图案 logo、不换面料、不改厚薄、不瘦身、不生成贴身单品（内裤/文胸/美背类目不出现）、无文字乱码、无水印。Never change the garment style, never shift its color, never add patterns or logos, never swap the fabric, never change the thickness, never slim the body, never generate intimate single items (no briefs, bras or camisole lingerie), no garbled text, no watermark.`;

const finalLine = `Generate a high-quality e-commerce clothing image that seamlessly integrates the product clothing into the reference scene.`;

const roleMode = Boolean(args.generationMode && args.referenceImages && args.productImages);
if (!roleMode) {
return `${intro}

${lockSections}

[SETTINGS]
- Reference strength: ${args.refStrength} - how closely to follow the reference image's composition and atmosphere
- Clothing strictness: ${args.clothesStrictness} - how strictly to adhere to the product clothing's design
- If the product image is a flatlay, accurately reproduce the clothing's silhouette, solid color, materials, collar ribbing, waistband and fabric weight impression
- Maintain professional lighting and shadows consistent with the reference image
- Output must look like a real e-commerce product photo, not a simple collage
- High-resolution, professional e-commerce quality, natural lighting and shadows, clean background matching the reference style, no visible artifacts or unnatural transitions

${negativeTail}
${args.customPrompt? `\n${args.customPrompt}`: ''}

${finalLine}`;
}

const referenceImages = args.referenceImages!;
const productImages = args.productImages!;
const refCount = referenceImages.length;
const referenceList = referenceImages
.map((img, i) => `R${img.index}（输入图片 ${i + 1}）：${img.filename}；用途：${img.label?.trim() || '构图/场景参考'}；备注：${img.note?.trim() || '无补充'}`)
.join('\n');
const productList = productImages
.map((img, i) => `P${img.index}（输入图片 ${refCount + i + 1}）：${img.filename}；花色：${img.label?.trim() || `花色 ${img.index}`}；备注：${img.note?.trim() || '无补充'}`)
.join('\n');

const roleMap = `
输入图片严格按以下顺序解释，角色不可互换：
- 前 ${refCount} 张（R）是爆款参考图：只负责构图、商品数量、摆放关系、场景、光影和氛围。
- 后 ${productImages.length} 张（P）是用户自己的产品图：是服装颜色、花色、印花、结构、版型和细节的唯一真实依据。
- 禁止从 R 图复制任何衣服设计；禁止用 P 图改变参考图以外的品牌或文案。

参考图清单：
${referenceList || '未提供'}

产品花色清单：
${productList || '未提供'}`;

const modeBlock = buildColorwayModeBlock(args.generationMode!, productImages, args.batchItem);

return `${intro}

${roleMap}

${modeBlock}

${lockSections}


- Reference strength / 参考强度：${REF_STRENGTH_TEXT[args.refStrength] || args.refStrength}
- Product strictness / 换衣严格度：${CLOTHES_STRICTNESS_TEXT[args.clothesStrictness] || args.clothesStrictness}
- Maintain professional lighting and shadows consistent with the reference image.
- If a product image is a flatlay, accurately reproduce its silhouette, base color, fabric appearance and print distribution.
- Output must be a newly photographed-looking e-commerce image, not a cut-and-paste collage.


- Count the required product colorways and verify the final garment count.
- Compare every visible garment against its assigned P image independently.
- Confirm there is no duplicated product colorway, no missing product colorway and no leftover reference-image garment design.
- Confirm accurate color reproduction and clean commercial presentation.

${negativeTail}
${args.customPrompt? `\n\n${args.customPrompt}\nAdditional instructions may refine the scene, but they may not override the product-role map, the colorway mode rules or the product locks above.`: ''}

${finalLine}`;
}
