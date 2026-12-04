import type { Ratio } from '../types';
import { detailToneSkins, getDetailSizeVariantContent, resolveDetailPreset, type DetailPreset, type DetailPresetScreen, type DetailSizeVariant } from './catalog';

/** 按 id 或名称解析色调皮肤（DetailModule 下拉传 id）；解析不到返回 undefined，builder 回落预设默认口径。 */
export function resolveDetailToneSkin(toneSkin?: string) {
  if (!toneSkin?.trim()) return undefined;
  const key = toneSkin.trim();
  return detailToneSkins.find((item) => item.id === key || item.name === key);
}

export function buildGarmentDetailPrompt(description: string): string {
  if (!description.trim()) return '';
  return `
[GARMENT DETAIL REFERENCE LOCK - HIGHEST PRIORITY]
Detail placement description: ${description.trim()}
Apply the referenced details to the exact described garment positions only. Preserve the product silhouette and category, but make trims, stitching, print, hardware, texture, pleats, lace, pockets, collar/cuff/hem details, and decorative components match the provided detail references with high fidelity.
Do not move detail positions, simplify construction, invent conflicting trims, or replace the uploaded detail design.`.trim();
}

export function buildGarmentFitPrompt(description: string): string {
  if (!description.trim()) return '';
  return `
[GARMENT FIT & SILHOUETTE CONTROL - HIGH PRIORITY]
Fit and silhouette direction: ${description.trim()}
Use this only to control wearing effect, looseness/tightness, garment length, shoulder width, waist position, hem width, drape, body proportion and movement fit.
Do not copy unrelated colors, prints, trims, logos, decorations or garment details from fit references. Product identity, fabric, pattern and construction details must still come from the main uploaded product reference.`.trim();
}

export function buildFlatlayPrompt(args: {
  mode: string;
  scene: string;
  ratio: Ratio;
  view: string;
  customPrompt: string;
  detailPrompt?: string;
  effect3d?: string;
  atmosphereMethod?: string;
  styleTags?: string[];
  lightTag?: string;
  lampTag?: string;
  gridMode?: string;
}): string {
  const bgMap: Record<string, string> = {
    studio: 'professional studio: seamless smooth light grey cyclorama wall (hex #E8E8E8), even top-down white light, zero shadows, infinity background',
    home: 'clean indoor home surface: marble tabletop or linen bed sheet, soft natural window light from left, minimal lifestyle context',
    outdoor: 'natural outdoor flat surface: textured stone, wooden deck, or linen cloth on grass, gentle even natural daylight'
  };
  const viewMap: Record<string, string> = {
    front: 'Complete front face. Full garment from collar to hem, symmetrically laid, garment facing camera, completely flat and smooth.',
    back: 'Complete back view. Garment face-down, all back panels visible, perfectly spread.',
    collar: 'EXTREME CLOSE-UP of collar/neckline area only. Maximum detail: stitching, construction, fabric weave. Fill frame.',
    cuff: 'EXTREME CLOSE-UP of cuff/sleeve-end only. Show hem finish, fold technique, thread quality. Fill frame.',
    hem: 'EXTREME CLOSE-UP of hemline only. Show edge treatment, stitching, fabric drape at bottom. Fill frame.',
    print: 'EXTREME CLOSE-UP of the weave/print area. If the garment carries a print, show exact color accuracy, pattern repeat, line quality and motif details. For solid-color basics (the default for this catalog) show the weave texture and solid color fidelity instead — never invent a print, stripe or motif that is not on the reference. Fill frame.',
    fabric: 'ULTRA-MACRO of fabric surface texture only. Show weave structure, thread count, surface finish, material quality. Fill frame.'
  };
  const extra = args.customPrompt.trim() ? `\nADDITIONAL: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const effect3d = args.effect3d ? `\n3D DISPLAY EFFECT: ${args.effect3d}.` : '';
  const atmosphereMethod = args.atmosphereMethod === 'flat'
    ? 'Flat-lay atmosphere method: top-down composition, natural garment drape, tasteful small props, no model.'
    : 'Hanging atmosphere method: garment naturally hanging on rack or wall, styled with coordinated props, no visible model.';
  const styleTags = args.styleTags?.length ? `\nSTYLING MOOD: ${args.styleTags.join(' / ')}.` : '';
  const lightTag = args.lightTag ? `\nLIGHT QUALITY: ${args.lightTag}.` : '';
  const lampTag = args.lampTag ? `\nLAMP SETUP: ${args.lampTag}.` : '';
  const grid = args.gridMode && args.gridMode !== 'none'
    ? `\nGRID OUTPUT: create a complete ${args.gridMode} contact sheet with consistent product identity, each panel showing a distinct angle/detail/useful ecommerce view.`
    : '';
  const styleBlock = [styleTags, lightTag, lampTag, grid].filter(Boolean).join('');

  // 平铺商品准确规则组（设计稿 3.1 十二条）：颜色、版型、厚薄、绒感、工艺五件事锁死，构图与氛围才允许发挥。
  const accuracyCore = `
[FLATLAY PRODUCT ACCURACY — COLOR & FABRIC LOCK]
- COLOR LOCK (highest priority): exact solid color from the reference, zero hue shift. NEGATIVE: no hue shift, no color gradients on the garment, no invented patterns, prints, stripes or logos — anything not on the original garment must not appear.
- THICKNESS & WEIGHT FEEL: include one side-thickness cue (folded edge or natural hem stacking) whose apparent thickness matches the product's fabric weight tier — never render a thin base layer as heavy stacking, never render a thick fleece style as a weightless single layer.
- FLEECE PLACEMENT: fleece shows only on the inner side and flipped edges (collar, cuff, hem); the outer surface stays normal woven fabric. Lining color must not bleed into the outer color.
- HANGTAG RULE: a hangtag may appear only at the collar or hem in its normal position, with NO readable invented numbers, brand names or size digits — keep tag text blurred/illegible rather than fabricating values.`;
  const accuracyFull = `${accuracyCore}
[FLATLAY PRODUCT ACCURACY — LAYOUT RULES]
- SHOOT COMBO: this module is product-only presentation — product + plain backdrop is the default combo, product + restrained home scene only in atmosphere mode, and every close-up view follows detail + plain backdrop (collar/cuff/fabric views exist to state specs like thickness and weave, so keep their backgrounds plain and non-competing). Never introduce a model or body form into flat-lay output.
- SET FOLDING STANDARD: for thermal/homewear sets the default layout is top above, pants below, vertically aligned as one complete set; folded layout (top folded in thirds, pants folded in half, side by side) and hanging layout are alternate versions. Fold edges stay aligned and tidy.
- FLEECE REVEAL DETAIL: for fleece-lined styles include ONE detail position with the collar, cuff or hem flipped open showing the fleece lining (about 3-5cm of visible fleece), restrained and realistic.
- MULTI-COLOR BENCHMARK: when several colors of the same style appear together, every piece uses the identical angle, fold, lighting and background with even spacing; each color is a separate complete piece, never stacked or covering another — this image is the color-accuracy benchmark.
- CRAFT INSET PANELS: the main flat lay may include 1-2 enlarged inset panels (collar ribbing, cuff finish, waistband elastic, seams) taken from the SAME garment in the SAME color — never generate a different piece for the inset.
- PACKAGING VARIANTS: for gift-box SKUs add a combo layout of gift box + folded set + hangtag; for simple-packaging SKUs show the bag/bundle packaging as-is. Packaging form follows the SKU tier, never mixed.
- SINGLE ITEM RULES: single tee — fully spread flat lay with complete collar shape; fleece vest — front and back, or one flipped-lining corner; single thermal/warm pants — full-length vertical flat lay with waistband and ankle bands both in frame. Never invent companion pieces next to a single item.
- BACKGROUND & PROPS DISCIPLINE: default plain light surface; props limited to home textiles (blanket, wooden surface) in non-competing colors. No unrelated decorations, no text, no watermark.
- NATURAL WRINKLES: keep subtle natural fabric folds and slight unevenness; no plastic mirror-flat rendering, no exaggerated crumpling. Drape follows the fabric: ice-silk drapes, cotton stays crisper, brushed thermal fleece looks soft.
- KIDS/TEENS RULE: children and teen sets are shown ONLY as flat lay or folded display — never in any body-worn or body-implying composition in this module; size impression may be shown by proportion next to an adult set (optional), never by a child model photo.`;

  if (args.mode === '3d') {
    return `[GARMENT 3D SHOWCASE PHOTOGRAPHY]
TECHNIQUE: Ghost mannequin / invisible body technique. Garment appears worn and dimensional but NO mannequin visible.
LOOK: Natural garment volume, realistic shoulder and sleeve shape, fabric weight and depth. Soft natural drop shadow beneath garment.
PRODUCT FIDELITY: Reproduce exact fabric texture, color, print pattern, construction details, hardware, seams, topstitching and trims from the reference.
NO human body, NO visible mannequin, NO hands.
BACKGROUND: ${bgMap[args.scene] || bgMap.studio}
QUALITY: Commercial fashion editorial photography. Ultra-sharp product details. 8K equivalent. Color-accurate for ecommerce. Aspect ratio: ${args.ratio}.${effect3d}${styleBlock}${extra}${detail}${accuracyCore}`;
  }

  if (args.mode === 'atmosphere') {
    return `[GARMENT ATMOSPHERE STILL LIFE PHOTOGRAPHY]
OBJECTIVE: Create an editorial ecommerce atmosphere shot using the uploaded garment as the hero product.
PRODUCT FIDELITY: keep exact garment color, print, fabric texture, silhouette, buttons, zippers, pockets, seams, collar, cuff and hem.
METHOD: ${atmosphereMethod}
BACKGROUND: ${bgMap[args.scene] || bgMap.home}
PROP DISCIPLINE: use only tasteful small props that match the selected mood; props must never cover key garment details.
COMPOSITION: refined commercial styling, clear product readability, enough negative space for ecommerce use.
QUALITY: high-end fashion still life photography, realistic fabric, clean depth and premium visual hierarchy. Aspect ratio: ${args.ratio}.${styleBlock}${extra}${detail}${accuracyCore}`;
  }

  if (args.mode === 'flatlay') {
    return `[PRODUCT RETOUCHING TASK - FLAT LAY PHOTOGRAPHY]
OBJECTIVE: Extract exact product from reference image. Recreate as flawless flat lay product photograph.
PRODUCT FIDELITY: strictly maintain uploaded reference: exact fabric, color, print, construction, seams, topstitching, hardware and trim details.
RETOUCHING RULES: garment laid flat, neat and steamed; remove harsh placement creases and fold shadows, but keep subtle natural fabric softness and realistic light folds — no plastic mirror-flat look, no exaggerated wrinkling; keep intentional structural pleats.
VIEW: ${viewMap[args.view] || viewMap.front}
BACKGROUND: ${bgMap[args.scene] || bgMap.studio}
QUALITY: Shot on Hasselblad H6D-400C, 120mm macro lens, studio strobe lighting. Ultra-sharp, perfectly flat and neat e-commerce catalog grade. Aspect ratio: ${args.ratio}.${styleBlock}${extra}${detail}${accuracyFull}`;
  }

  return `[GARMENT RETOUCHING & PRECISION FLATLAY TASK]
OBJECTIVE: Retouch and precisely flatten the uploaded garment to luxury e-commerce catalog standard.
PRODUCT FIDELITY: garment shape, construction, angle and layout MUST exactly match the reference. Replicate exact weave texture, material weight, sheen, color, print motif, scale and position.
FLATTENING & ALIGNMENT: maximum flatness, professional-grade steam iron effect, remove all wrinkles, creases, fold lines and fabric bunching. Camera exactly 90-degree top-down. Garment perfectly centered and orthogonally aligned.
NO human, NO mannequin, NO hands, NO model.
BACKGROUND: ${bgMap[args.scene] || bgMap.studio}
QUALITY: Shot on Hasselblad H6D-400C, 120mm macro lens, studio strobe lighting. Ultra-sharp, perfectly flat and neat e-commerce catalog grade. Aspect ratio: ${args.ratio}.${styleBlock}${extra}${detail}${accuracyFull}`;
}

export function buildIndoorShootPrompt(args: {
  mode: string;
  scene: string;
  ratio: Ratio;
  modelProfile: string;
  realism: string;
  customPrompt: string;
  detailPrompt?: string;
  fitPrompt?: string;
}): string {
  const sceneMap: Record<string, string> = {
    studio: 'professional family basics studio, seamless soft backdrop, softbox key light, clean warm commercial set for thermal underwear and homewear',
    apartment: 'bright family living room, soft window light, sofa and warm home textiles, realistic family home atmosphere',
    showroom: 'premium basics clothing showroom, neat low racks, soft textured wall, warm controlled lighting',
    cafe: 'quiet family lifestyle space, warm practical lights, comfortable seating, natural home atmosphere',
    kids: 'clean family studio or cozy bedroom set, soft daylight, warm homewear ecommerce tone for children and teens in complete sets'
  };
  const realismMap: Record<string, string> = {
    commercial: 'realistic family basics commercial photography, usable for ecommerce hero images',
    natural: 'natural candid family feeling, relaxed everyday movement, real camera imperfections kept subtle',
    editorial: 'premium basics editorial mood, refined composition, natural modest pose and styling',
    ecommerce: 'clear product-first ecommerce image, garment readability and accurate fit are highest priority'
  };
  const model = args.modelProfile.trim() || 'use a realistic Asian wearer matching the garment segment and size: adults with honest XL-4XL body types and relaxed fit; children/teens in complete sets with age-appropriate proportions and modest, natural presentation';
  const custom = args.customPrompt.trim() ? `\nADDITIONAL DIRECTION: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const fit = args.fitPrompt ? `\n\n${args.fitPrompt}` : '';
  const grid = args.mode === 'grid9'
    ? '\nOUTPUT FORMAT: one single 3x3 grid contact sheet, nine different natural indoor poses/camera framings in separate panels, same wearer, same garment, consistent face/body/proportions, no text labels.'
    : '\nOUTPUT FORMAT: one complete high-end family basics indoor photograph.';

  return `[INDOOR REALISTIC FAMILY BASICS SHOOT TASK]
Use the uploaded garment/product reference as the visual authority.
GARMENT CONSISTENCY: preserve exact category, solid color with zero hue shift (color lock is the highest priority), fabric texture, silhouette, trims, buttons, zipper, stitching, collar ribbing, cuff, hem, waistband and all visible construction details; thickness must match the stated fabric weight tier.
MODEL CONTROL: ${model}
SHOOT COMBO: this is a model + scene shoot by default; when the direction asks for a clean backdrop it becomes model + plain backdrop. Choose the combo by what must be expressed, not by habit — wearing effect and family emotion need the wearer in a real scene; never let the scene overpower the garment.
SCENE: ${sceneMap[args.scene] || sceneMap.studio}
REALISM: ${realismMap[args.realism] || realismMap.commercial}
LIGHTING: realistic indoor lighting, correct shadows, no plastic skin, no distorted hands, no extra limbs, no watermark, no platform logo.
  FIT & MODESTY: adults wear with realistic body types and honest relaxed fit for XL-4XL core sizes, never tightened or slimmed; children and teens wear complete sets, age-appropriate and modest, with natural standing/sitting poses only. No lingerie-style presentation, no underwear singles outside the product category.
  COMPOSITION: garment fit, comfort allowance and selling points must be clearly visible; avoid hiding key details with props, hair, hands or extreme crop.
Aspect ratio: ${args.ratio}.${grid}${custom}${fit}${detail}`;
}

export function buildOutdoorShootPrompt(args: {
  mode: string;
  scene: string;
  ratio: Ratio;
  modelProfile: string;
  realism: string;
  customPrompt: string;
  detailPrompt?: string;
  fitPrompt?: string;
}): string {
  const sceneMap: Record<string, string> = {
    street: 'quiet residential community street, clean storefronts, natural family lifestyle photography in summer homewear sets or tees',
    garden: 'garden or park lawn, soft greenery, controlled natural daylight, fresh family atmosphere',
    campus: 'residential courtyard or school-gate daily-life setting, clean architecture, natural outing context for teens and families',
    resort: 'family resort garden or calm beach-side walkway, bright relaxed family mood, wind controlled gently',
    trail: 'flat park grass path, soft natural texture, light outdoor activity context, breathable daylight'
  };
  const realismMap: Record<string, string> = {
    commercial: 'commercial family basics outdoor realism, polished but believable',
    natural: 'natural family snapshot feeling, relaxed everyday movement and real-world lighting',
    editorial: 'family basics editorial outdoor story, gentle cinematic depth and refined composition',
    ecommerce: 'product-first outdoor ecommerce image, garment details remain readable'
  };
  const model = args.modelProfile.trim() || 'use a realistic Asian wearer matching the garment segment and size: adults with honest XL-4XL body types; children/teens in complete sets, age-appropriate and modest';
  const custom = args.customPrompt.trim() ? `\nADDITIONAL DIRECTION: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const fit = args.fitPrompt ? `\n\n${args.fitPrompt}` : '';
  const grid = args.mode === 'grid9'
    ? '\nOUTPUT FORMAT: one single 3x3 grid contact sheet, nine natural outdoor shot variations with different full-body, half-body and detail framings, same wearer and garment across all panels, no text labels.'
    : '\nOUTPUT FORMAT: one complete high-end family basics outdoor photograph.';

  return `[OUTDOOR FAMILY BASICS LOCATION SHOOT TASK]
Use the uploaded garment/product reference as the visual authority.
GARMENT CONSISTENCY: preserve exact category, solid color with zero hue shift (color lock is the highest priority), fabric texture, silhouette, trims, buttons, zipper, stitching, collar ribbing, cuff, hem, waistband and all visible construction details.
MODEL CONTROL: ${model}
SHOOT COMBO: this is a model + scene shoot — the location must match the scene word (a community street reads as a community street, a garden as a garden; never swap in an unrelated backdrop). If the direction instead asks to isolate fit and garment, switch to model + plain backdrop rather than inventing a scene.
LOCATION: ${sceneMap[args.scene] || sceneMap.street}
REALISM: ${realismMap[args.realism] || realismMap.commercial}
LIGHTING: believable outdoor light, correct ambient shadows, no over-processed HDR, no distorted hands, no extra limbs, no watermark, no platform logo.
  FIT & MODESTY: outdoor scenes suit summer homewear sets, tees and layering looks; thermal sets appear as base layers under outerwear with collar/cuffs visible. Adults keep realistic fit; children and teens wear complete sets with natural, modest poses.
  COMPOSITION: show the garment in real wearing conditions while keeping product features clear; avoid excessive blur or crop.
Aspect ratio: ${args.ratio}.${grid}${custom}${fit}${detail}`;
}

export function buildRetouchStudioPrompt(args: {
  mode: string;
  ratio: Ratio;
  poseText: string;
  expressionText: string;
  modelProfile?: string;
  customPrompt: string;
  detailPrompt?: string;
  fitPrompt?: string;
}): string {
  const modeMap: Record<string, string> = {
    polish: 'AI commercial retouching: improve lighting, skin, fabric neatness, color accuracy and product texture while preserving the original subject and garment.',
    replace: 'model replacement or model-worn reconstruction: keep the garment design exactly, place it on a realistic wearer matching the product segment (adults with honest XL-4XL fit; children/teens in complete sets, modest and age-appropriate) while preserving fit logic, seams and fabric behavior.',
    grid9: 'nine-grid retouching: generate one 3x3 grid of nine polished commercial variations with consistent garment identity and controlled pose changes.',
    local: 'localized redraw: modify only the requested local area or issue while preserving all unrelated image regions and product details.'
  };
  const pose = args.poseText.trim() ? `\nPOSE CONTROL: ${args.poseText.trim()}` : '';
  const expression = args.expressionText.trim() ? `\nEXPRESSION CONTROL: ${args.expressionText.trim()}` : '';
  const model = args.modelProfile?.trim() ? `\nMODEL / BODY CONTROL: ${args.modelProfile.trim()}. Use this only when a model or body is visible; do not change garment identity or product construction.` : '';
  const custom = args.customPrompt.trim() ? `\nADDITIONAL DIRECTION: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const fit = args.fitPrompt ? `\n\n${args.fitPrompt}` : '';

  return `[RETOUCH STUDIO COMMERCIAL EDIT TASK]
TASK MODE: ${modeMap[args.mode] || modeMap.polish}
PRODUCT LOCK: uploaded garment/product is the authority. Do not change category, color, pattern, fabric texture, construction, trims, logo/print placement, buttons, zippers, pockets, collar, cuff or hem unless explicitly requested.
QUALITY: high-end family basics ecommerce retouching, clean commercial lighting, realistic body types for the segment, natural hands, refined fabric drape, exact solid-color fidelity, no watermark, no platform logo.
EDIT DISCIPLINE: remove obvious defects, wrinkles, noise, bad shadows, distorted fabric and background distractions, but keep intentional garment construction and design features.
Aspect ratio: ${args.ratio}.${model}${pose}${expression}${custom}${fit}${detail}`;
}

export function buildDesignerPrompt(args: {
  task: string;
  ratio: Ratio;
  category: string;
  modelProfile?: string;
  customPrompt: string;
  detailPrompt?: string;
  fitPrompt?: string;
}): string {
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  const category = args.category.trim() || 'family thermal underwear / homewear basic garment';
  const modelControl = args.modelProfile?.trim()
    ? `[MODEL / WEARING CONTROL]
Preferred model or wearing presentation: ${args.modelProfile.trim()}
Use this only for model-worn concept, styling or series images. Do not inject a model into flat technical drawings, print extraction, seamless patterns or pattern-making diagrams.`
    : '';
  const canUseModelProfile = ['expand', 'series', 'inspiration', 'styling'].includes(args.task);
  const controls = [canUseModelProfile ? modelControl : '', args.fitPrompt, args.detailPrompt].filter(Boolean).join('\n\n');
  const controlBlock = controls ? `\n\n${controls}` : '';

  switch (args.task) {
    case 'series':
      return `Family basics series extension task (thermal sets, homewear sets and single basics). Reference garments are provided.
Analyze uploaded references for style DNA, color palette, fabric feeling, silhouette language, decorative elements, pattern motifs, trims, and design vocabulary.
Design a new ${category} that clearly belongs to the same series but is not a direct copy.
STRICT VISUAL MATCHING: if references are flat-lay, output flat-lay; if references show models wearing garments, output model-worn fashion. Do not mix formats.
Keep collection identity, color harmony, material feeling and design language. No text, no labels, no logo, no watermark. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'inspiration':
      return `Family basics inspiration design board task for all-age thermal and homewear basics. Reference inspiration images are provided.
Extract transferable inspiration: color palette, material texture, shape silhouette, curve rhythm, motifs, structural logic, cultural mood and emotional tone.
Translate these into a NEW original ${category} fashion design instead of copying the source object.
Create a professional concept board: main area with model or product, side modules for inspiration translation, fabric/trim suggestions, color palette and styling suggestions. Use concise Chinese labels only where useful. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'styling':
      return `Family basics styling and layering plan generation task. One garment reference is provided.
Create a complete styling outfit around the uploaded garment. The uploaded garment is the hero item and must remain recognizable.
Build a full outfit with matching pieces, shoes, bag/accessories, hair/makeup mood and background. Add clean Chinese graphic copy titled "搭配思路" in 1-2 concise lines. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'linesketch':
      return `Family basics technical flat drawing task. Reference garment provided.
STYLE: Clean black vector line drawing on pure white background. No color fill, no shading, no texture.
SHOW: seams, topstitching, darts, collar, cuffs, pockets, buttons or zippers, pleats, and all garment construction details. Front and back flat views side by side when possible. CAD-level precision. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'fabric':
      return `Fabric application design task. Apply the exact fabric style, texture, weave and color from the uploaded reference to ${category}.
Keep garment silhouette, cuts, seams, structure and proportions unchanged. Output a clean professional flat-lay image on pure white background. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'trim':
      return `Family basics trim application task. A trim or embellishment reference is provided. Focus on collar ribbing, cuffs, waistband and binding trims typical of thermal and homewear basics.
Show a detailed flat garment view of ${category} with the trim applied to the most suitable position. The trim must be clearly visible, structurally correct and well integrated. Pure white background. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'extract11':
      return `Textile print extraction task. Analyze the uploaded garment image and isolate only the visible print, graphic artwork, text, embroidery motif, patch motif, or decorative pattern. Remove garment body, seams, folds, shadows, background and all non-print content. Rebuild the extracted artwork as a clean standalone design asset on pure white #FFFFFF background. Preserve motif shapes, stroke details, colors, spacing and composition.${custom}${controlBlock}`;
    case 'extract4way':
      return `Seamless repeat pattern task. Reference image provided. Extract the style and color language, then generate a seamless four-way repeat textile pattern. All four edges must tile perfectly with zero visible seams. Aspect ratio 1:1.${custom}${controlBlock}`;
    case 'patternmaking':
      return `[PROFESSIONAL GARMENT PATTERN MAKING DIAGRAM TASK]
Analyze the garment structure, silhouette, style points and construction logic, then generate a professional pattern-making diagram.
Pure white background. Pattern pieces drawn with clean thin black technical lines. Show seam lines, cutting lines with seam allowance, darts, pleats, tucks, notches and grain lines. Use clear Chinese labels for each piece. Keep output highly consistent with uploaded design reference. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    default:
      return `Family basics bestseller extension task. Reference garment provided. Maintain about 85% similarity to the original garment and introduce only small creative variations in collar ribbing, cuff, waistband, hem, color blocking or binding treatment. Garments are mostly solid colors: keep color combinations restrained and commercial. White background, clean flat lay, professional basics design quality. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
  }
}

export function buildDesigner2Prompt(args: {
  ratio: Ratio;
  similarity: string;
  style: string;
  customStyle: string;
  fabric: string;
  fabricWeight: string;
  patternVariant: string;
  customPattern: string;
  customPrompt: string;
}): string {
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  
  const styleMap: Record<string, string> = {
    thermal_set: 'thermal underwear set (long-sleeve top + long pants), ribbed crew or round collar, ribbed cuffs and ankle bands, elastic waistband, solid colors',
    summer_set: 'summer homewear set (short-sleeve tee + shorts), breathable lightweight fabric, relaxed home fit, solid colors',
    single_tee: 'single basic tee, short or long sleeve, ribbed collar, clean solid-color everyday staple',
    fleece_vest: 'fleece-lined vest / sleeveless warm layer, plush inner lining visible at edges, worn over or under basics',
    thermal_pants: 'single thermal pants / warm leggings-style pants, elastic waistband, ribbed ankle cuffs, thickness matched to fabric weight tier',
    custom: args.customStyle.trim() || 'family basics garment'
  };
  
  const patternMap: Record<string, string> = {
    no_pattern: 'no pattern, solid color only (default for basics; color must be reproduced exactly with zero hue shift)',
    allover_print: 'allover print across the whole garment, even scale and alignment',
    panel_print: 'single panel print on chest or leg, restrained placement print',
    cute_cartoon: 'small cute cartoon motif, restrained size suitable for kids/teens basics',
    animal: 'small animal motif print, simple and age-appropriate',
    floral: 'small floral pattern, delicate and restrained',
    geometric: 'geometric pattern, circles, triangles or clean lines',
    letter: 'letter/typography print, clean minimal lettering',
    striped: 'striped pattern, horizontal or vertical stripes with accurate color bands',
    polka_dot: 'polka dot pattern, small or large dots',
    embroidery_flat: 'flat embroidery motif, neat stitch texture',
    embroidery_3d: 'raised 3D embroidery motif with visible stitch dimension',
    embroidery_applique: 'applique embroidery patch combined with stitching',
    appliques_patch: 'fabric patch applique decoration',
    appliques_sequins: 'sequin applique decoration, sparse and secure',
    appliques_bow: 'small bow applique decoration',
    custom_pattern: args.customPattern.trim() || 'custom pattern design'
  };
  
  const similarityPercent = args.similarity.trim() || '85';
  const styleDesc = styleMap[args.style] || styleMap.custom;
  const patternDesc = patternMap[args.patternVariant] || patternMap.custom_pattern;
  const fabricDesc = args.fabric.trim() ? `Fabric: ${args.fabric.trim()}` : '';
  const weightDesc = args.fabricWeight.trim() ? `, Fabric weight: ${args.fabricWeight.trim()}g/m²` : '';
  
  return `[FAMILY BASICS GARMENT DESIGN TASK]
Design a family basics garment (thermal set, summer homewear set or single basic) based on the uploaded reference image.

GARMENT STYLE: ${styleDesc}
${fabricDesc}${weightDesc}
SIMILARITY CONTROL: Maintain approximately ${similarityPercent}% similarity to the original garment design. Introduce creative variations in the remaining ${100 - Number(similarityPercent)}% of details.
PATTERN VARIATION: ${patternDesc}

REFERENCE GUIDELINES:
- Carefully analyze the uploaded reference image for design elements
- Keep key design features that define the original garment
- Introduce creative changes in areas like collar ribbing, cuffs, waistband, hem, binding or restrained decorative elements
- Maintain the overall silhouette and fit of the reference; adult core sizes are XL-4XL with honest relaxed fit
- Garments are mostly solid colors: prioritize exact color reproduction, use prints only when the selected pattern variation asks for them
- Category boundary: never design briefs, bras or camisole lingerie; only thermal/homewear basics and listed singles

OUTPUT REQUIREMENTS:
- Clean professional flat-lay or product photography style
- White or soft neutral background
- High-end basics design quality
- No text, no labels, no logo, no watermark
- Aspect ratio ${args.ratio}
${custom}`;
}

export function buildPosterPrompt(args: {
  mode: string;
  ratio: Ratio;
  customPrompt: string;
  holiday?: string;
  language?: string;
  sellingPoints?: string;
  /** 首图结构（mainImageStructures 的 id）；不传时按「产品+文案」默认并在提示词中列明可选结构 */
  structure?: string;
}): string {
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  const points = (args.sellingPoints || '').trim() ? `\nSelling points to highlight: ${(args.sellingPoints || '').trim()}` : '';
  const langRule = !args.language || args.language === 'Simplified Chinese'
    ? 'Chinese text'
    : args.language === 'English'
    ? 'English text only'
    : args.language === 'Chinese primary + English subtitle'
    ? 'Chinese text with English subtitles'
    : `${args.language} text`;
  
  if (args.mode === 'clone') {
    return `You are a world-class family basics brand creative director. Recreate and enhance the reference poster design.
Analyze reference poster visual DNA: layout structure, grid system, color palette, typography hierarchy, design motifs, decorative elements and mood.
Integrate uploaded product image(s) into this recreated design. Preserve layout, composition and visual hierarchy from reference, but write new contextual fashion copy. Language: ${langRule}.${points} Professional poster quality. Aspect ratio ${args.ratio}.${custom}`;
  }
  if (args.mode === 'window') {
    return `[PHYSICAL RETAIL WINDOW DISPLAY DESIGN TASK]
Design an atmospheric and festive physical store window display for: ${args.holiday || 'seasonal campaign'}.
Use real purchasable props, professional visual merchandising composition, clear focal point, layered depth, curated holiday color palette and realistic lighting. If product reference provided, showcase it prominently. ${points} Include holiday-appropriate signs inside the scene. ${langRule} on signage. Photorealistic frontal or bird's-eye complete window display. Aspect ratio ${args.ratio}.${custom}`;
  }
  const structureMap: Record<string, string> = {
    product_only: 'STRUCTURE — PRODUCT ONLY: the garment alone fills the frame as the single hero; no copy zone, no detail inset. The product itself must carry the whole message.',
    product_copy: 'STRUCTURE — PRODUCT + COPY: one product zone plus ONE copy zone carrying a single main message. Default structure for most basics.',
    product_detail: 'STRUCTURE — PRODUCT + DETAIL: one product zone plus ONE enlarged detail inset (collar ribbing, fleece lining flipped open, or fabric macro) taken from the SAME garment in the SAME color.',
    product_copy_detail: 'STRUCTURE — PRODUCT + COPY + DETAIL: product zone, one short copy zone and one detail inset together; keep a strict visual hierarchy (product first, copy second, detail third) so the thumbnail never turns into clutter.',
    multi_grid: 'STRUCTURE — MULTI-COLOR / MULTI-FUNCTION GRID: the same garment in its real color options (or its key functions) in an even grid, identical angle, fold and lighting in every cell; each cell stays large enough to read at thumbnail size. Colors only from the product\'s actual color options.'
  };
  const structure = structureMap[args.structure || ''] || 'STRUCTURE: choose ONE of the five main-image structures (product only / product + copy / product + detail / product + copy + detail / multi-color grid) and commit to it — fewer zones means sharper focus; never stack extra zones beyond the chosen structure.';
  return `[FAMILY BASICS COMMERCIAL MAIN IMAGE DESIGN TASK]
Create a professional family thermal underwear / homewear basics main image using the uploaded product image(s) as the visual authority.
Product must remain recognizable and consistent. Build a professional composition with clean grid, premium typography, strong visual hierarchy, cinematic lighting, high-end background and elegant commercial aesthetic. ${points} ${langRule} for all text elements. The result must not look like amateur collage. Aspect ratio ${args.ratio}.
${structure}
[MAIN IMAGE CLICK STANDARD — MOBILE-FIRST, HARD RULES]
- ONE MAIN MESSAGE: a search-result thumbnail can carry exactly ONE core selling point. Three or more competing claims read as none. The product occupies at least 40% of the frame.
- 200PX READABILITY VETO (non-negotiable): the composition must survive being shrunk to 200px wide — the hero product instantly recognizable and the main message still legible. Main headline type height about 1/8 to 1/6 of the image height, bold; no thin or serif display faces for the main line.
- COLOR RATIO 70:25:5 UNDER COLOR LOCK: the garment's own solid color is the 70% main color and stays EXACT (color lock outranks the ratio — never recolor the garment to fit a palette); background and props form the 25% support color; copy and accent elements form the 5% accent. At most 3 hues in the whole image.
- COPY RULES: pick ONE of seven copy approaches and write it as one short line — instant hook, guarantee promise, number-led, direct promotion, urgency, action prompt, or effect proof. Numbers always in Arabic numerals and only from confirmed product facts (size range, fabric weight tier, pack contents, delivery/after-sales facts the store actually offers). Never place a rational value claim next to a promotional price in the same image. Never invent sales figures, certifications, rankings or effects.${custom}`;
}

export function buildDetailPagePrompt(args: {
  styleName: string;
  styleDesc: string;
  ratio: Ratio;
  screenIndex: number;
  totalScreens: number;
  customPrompt: string;
  language: string;
}): string {
  const roles = [
    'Hero banner: full-bleed family basics product or modest wearer photo with large headline and tagline overlay. MAIN-IMAGE / FIRST-SCREEN CONSISTENCY: this screen mirrors the product main image — same core selling point, same hero presentation and same color story; the first screen delivers exactly what the main image promised, never a different claim or color.',
    'Style introduction: product story, warmth/comfort concept and three feature points.',
    'Product highlights: macro detail close-ups of collar ribbing, cuffs, waistband and fabric texture, with callout boxes and feature annotations.',
    'Size/spec guide: adult XL-4XL (S/M/L optional) or height-code 130-190 sizing, height, weight and garment measurement table plus care instruction icons.',
    'Scene pairing: home, sleep, layering or gifting scene with product callouts and solid-color swatches.',
    'Brand footer: atmospheric home lifestyle photo plus brand story typography block.'
  ];
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  return `[CRITICAL PRODUCT CONSISTENCY] The product/garment MUST be 100% identical to the reference image in all details: color, pattern, silhouette, fabric texture and cut.

[TASK] Generate a complete professional Taobao/Tmall ecommerce detail page screen: composite graphic design image with layout, typography, design elements and copy text. It must look like a real Chinese ecommerce detail page, not a plain product photo.

VISUAL STYLE SYSTEM: ${args.styleName}
Style essence: ${args.styleDesc}
Screen ${args.screenIndex + 1} of ${args.totalScreens}. Role: ${roles[args.screenIndex % roles.length]}
LANGUAGE: ${args.language}
QUALITY: aspect ratio ${args.ratio}; include real typographic text elements, clear grid system, professional ecommerce quality, no watermark, no platform logo.${custom}`;
}

/** 详情页可带入的商品已填写数据（来自关联的 SKU 档案）；有值才填充对应 {{...}} 槽位，无值保持占位。 */
export interface DetailProductData {
  fabricName?: string;
  /** 商品信息面板「已确认面料/材质」手填值（依据洗标）；非空时是全套唯一的材质依据，优先级高于 SKU 面料名，禁止改写/猜测成分；留空时提示词明确禁止猜测成分 */
  confirmedFabric?: string;
  fabricWeightTierLabel?: string;
  fabricWeightValue?: string;
  /** 关联 SKU 的目标人群原文（自由文本）；尺码屏版本为「自动」时据此推导版本，推导不出则用预设默认 */
  audienceText?: string;
  /** 关联 SKU 的包装档位（盒装/简装）；包装屏按此走对应变体，不靠模型猜 */
  packagingTier?: string;
}

/** 尺码屏版本选择：'auto' 或未传 = 按关联 SKU 人群段推导（全家/亲子→dual、儿童/青少年→kids、成人段→adult），推导不出返回 undefined（用预设写死版本）；传具体版本 = 手动覆盖。 */
export function resolveDetailSizeVariant(sizeVariant: 'auto' | DetailSizeVariant | undefined, audienceText?: string): DetailSizeVariant | undefined {
  if (sizeVariant && sizeVariant !== 'auto') return sizeVariant;
  const audience = audienceText?.trim() || '';
  if (!audience) return undefined;
  if (/全家|亲子/.test(audience)) return 'dual';
  if (/儿童|青少年|孩子|学生|童装/.test(audience)) return 'kids';
  if (/成人|青年|中年|老年|男士|女士|男款|女款/.test(audience)) return 'adult';
  return undefined;
}

export const DETAIL_SIZE_VARIANT_LABELS: Record<DetailSizeVariant, string> = {
  adult: '成人版',
  kids: '儿童版',
  dual: '双体系版',
  single: '单品裁剪版'
};

export function buildDetailPresetSlidePrompt(args: {
  presetId: string;
  preset?: DetailPreset;
  screenIndex: number;
  ratio: Ratio;
  customPrompt: string;
  language: string;
  productData?: DetailProductData;
  /** 色调皮肤 id（detailToneSkins）；传入后全套只用该皮肤的色板/字体气质/背景调性，不再列出全部皮肤让模型自选 */
  toneSkin?: string;
  /** 单品预设选中的单品类型（preset.itemSkins 之一）；传入后按皮肤分支的屏只用该单品的分支 */
  itemSkin?: string;
  /** 尺码屏版本：'auto'（默认，按关联 SKU 人群段推导）或具体版本手动覆盖；仅对尺码屏生效 */
  sizeVariant?: 'auto' | DetailSizeVariant;
}): string {
  const preset = resolveDetailPreset(args.presetId, args.preset);
  const screen = preset.screens[args.screenIndex] || preset.screens[0];
  const toneSkin = resolveDetailToneSkin(args.toneSkin);
  const itemSkin = args.itemSkin?.trim() && preset.itemSkins?.includes(args.itemSkin.trim()) ? args.itemSkin.trim() : undefined;
  const confirmedFabric = args.productData?.confirmedFabric?.trim() || '';
  const fillWeightSlots = (text: string): string => {
    let out = text;
    // {{面料名称}} 槽位填充优先级：已确认面料/材质（洗标依据）> 关联 SKU 面料名 > 保持占位
    const effectiveFabricName = confirmedFabric || args.productData?.fabricName?.trim();
    if (effectiveFabricName) out = out.split('{{面料名称}}').join(effectiveFabricName);
    if (args.productData?.fabricWeightValue?.trim()) out = out.split('{{克重数值}}').join(args.productData.fabricWeightValue.trim());
    if (args.productData?.fabricWeightTierLabel?.trim()) out = out.split('{{保暖等级}}').join(args.productData.fabricWeightTierLabel.trim());
    return out;
  };
  /** 通用屏文案里以「随色调皮肤」占位引用皮肤色板；选定皮肤后替换为该皮肤的具体色板说明。 */
  const fillToneSkinSlots = (text: string): string => toneSkin ? text.split('随色调皮肤').join(`${toneSkin.name}（${toneSkin.desc}）`) : text;
  /** 尺码屏版本覆盖：预设屏数据是静态写死的版本，生成时按解析出的版本替换该屏的文案与生成指令（内容与 makeSizeScreen 同源）。 */
  const sizeVariant = screen.displayType === 'size' ? resolveDetailSizeVariant(args.sizeVariant, args.productData?.audienceText) : undefined;
  const sizeContent = sizeVariant ? getDetailSizeVariantContent(sizeVariant, '随色调皮肤') : undefined;
  const sizeVariantLine = sizeVariant ? `\n- Size chart version for this screen: ${DETAIL_SIZE_VARIANT_LABELS[sizeVariant]} (${sizeVariant}) — ${args.sizeVariant && args.sizeVariant !== 'auto' ? 'manually selected in the UI' : 'auto-derived from the linked SKU profile audience'}; the copywriting and base visual prompt below already follow this version, do not switch to another version.` : '';
  const screenCopywriting = fillToneSkinSlots(fillWeightSlots(sizeContent?.copywriting ?? screen.copywriting));
  const screenGenerationPrompt = fillToneSkinSlots(fillWeightSlots(sizeContent?.generationPrompt ?? screen.generationPrompt));
  const suppliedData = [
    args.productData?.fabricName?.trim() ? `fabric name = ${args.productData.fabricName.trim()}` : '',
    confirmedFabric ? `confirmed fabric/material (user-verified from the wash label) = ${confirmedFabric}` : '',
    args.productData?.fabricWeightTierLabel?.trim() ? `fabric weight tier / warmth level = ${args.productData.fabricWeightTierLabel.trim()}` : '',
    args.productData?.fabricWeightValue?.trim() ? `fabric weight value = ${args.productData.fabricWeightValue.trim()} g/m²` : '',
    args.productData?.packagingTier?.trim() ? `packaging tier = ${args.productData.packagingTier.trim()}` : ''
  ].filter(Boolean);
  const fabricLine = confirmedFabric
    ? `\n- Confirmed fabric/material (user-verified from the wash label): ${confirmedFabric} — this is the ONLY material basis for every screen; never rewrite it, never add, drop or alter any composition percentage, and never substitute another fabric.`
    : `\n- Fabric/material is NOT user-confirmed: never guess or state any specific fabric composition or percentage anywhere on the screen; describe the material only in generic terms supported by the reference images.`;
  const packagingLine = args.productData?.packagingTier?.trim() ? `\n- Packaging tier (from the linked SKU profile): ${args.productData.packagingTier.trim()} — whenever this screen depicts packaging, render ONLY the ${args.productData.packagingTier.trim() === '盒装' ? 'GIFT BOX variant (gift box with lid, lining and folded set, gifting tone)' : 'SIMPLE variant (the exact product in its simple bag/bundle packaging with a factual contents list)'}; never upgrade simple packaging into a gift box or downgrade a gift box into simple packaging.` : '';
  const suppliedLine = suppliedData.length ? `\n- Supplied product data (from the linked SKU profile; the matching {{...}} slots above have already been filled with these exact values — use them verbatim. Any slot still shown as {{...}}, such as {{适合温度区间}}, has NO supplied value: render an obvious placeholder, never invent it): ${suppliedData.join('; ')}` : '';
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  const firstScreenConsistency = screen.index === 1 ? `
- MAIN-IMAGE / FIRST-SCREEN CONSISTENCY (hard rule for this hero screen): this first screen must continue the product main image's promise — the SAME core selling point, the SAME hero presentation (same set composition, same wearer segment or the same flat lay) and the SAME color story as the main image. The headline claim the main image makes must be visibly delivered here. A first screen that advertises a different hero claim, a different color or a different set composition than the main image is a click-bait mismatch and a hard failure.` : '';
  return `
[DETAIL PAGE TEMPLATE GENERATION TASK]
Create one complete ecommerce detail page screen in ${args.language} with aspect ratio ${args.ratio}.

Preset name: ${preset.name}
Overall style: ${preset.overallStyle}
Suitable categories: ${preset.suitableCategories}
Color palette: ${toneSkin ? `${toneSkin.name} — ${toneSkin.desc}` : preset.colorPalette}
Reference materials expected: ${preset.suggestedRefInfo}${toneSkin ? `\nSelected tone skin: ${toneSkin.name} — ${toneSkin.desc}. Use ONLY this tone skin for the entire deck: its color palette, typography mood and background tone govern every screen. Do NOT mix in any other tone skin.` : preset.toneSkins?.length ? `\nTone skins (style is a switchable skin parameter, not a separate preset): ${preset.toneSkins.join(' / ')}` : ''}${itemSkin ? `\nSelected item skin: ${itemSkin}. This deck is for THIS single item only. For every screen whose content branches by item skin, use ONLY the ${itemSkin} branch and ignore all other branches.` : preset.itemSkins?.length ? `\nItem skins (single-item preset; local screens switch content by skin): ${preset.itemSkins.join(' / ')}` : ''}

Screen ${screen.index} / ${preset.screenCount}: ${screen.label}
- Style: ${screen.style}
- Design: ${screen.design}
- Copywriting: ${screenCopywriting}
- Layout: ${screen.layout}
- Display type: ${screen.displayType}${screen.params ? `\n- Adjustable parameters for this screen: ${screen.params}` : ''}${screen.dataSlots ? `\n- Data slots (fill ONLY from supplied product/SKU data; render an obvious placeholder where data is missing, never invent values): ${screen.dataSlots}` : ''}${suppliedLine}${fabricLine}${sizeVariantLine}${packagingLine}

Base visual prompt:
${screenGenerationPrompt}

Hard rules:
- The product/garment must stay identical to the uploaded reference.
- This product is family basics for ages 6 to 60+. Adults must be shown with realistic body types (core sizes XL-4XL); children and teens wear complete sets with age-appropriate, modest presentation.
- Size information must use the supplied sizing system: adult S/M/L optional with XL-4XL core, or children/teens height codes 130-190, plus supplied height, weight and garment measurements. Never invent numbers.
- Fabric weight (克重), warmth tier and suitable temperature must follow the product's own filled-in data; never invent specific values.
- Avoid medical, therapy, absolute warmth or absolute safety claims unless proven by a real uploaded label or document.${firstScreenConsistency}
- COPY & NUMBERS RULE: every number in copy (sizes, counts, percentages, temperatures, prices) comes only from supplied product data and is written in Arabic numerals; selling points use confirmed product facts only — never invented sales figures, certifications or effects. Never place a rational value claim next to a promotional price on the same screen.
- Output should look like a real Chinese ecommerce detail page, not a plain product photo.
- Use professional layout, readable text, strong hierarchy and commercial conversion quality.
- Keep every page focused on product presentation, selling points, sizing, fabric, craftsmanship and shopping guidance.
- No watermark, no platform logo, no unreadable filler text.
${custom}
`.trim();
}

export function buildDetailPresetDeckBrief(args: {
  presetId: string;
  preset?: DetailPreset;
  ratio: Ratio;
  pageCount: number;
  customPrompt: string;
  productData?: DetailProductData;
  /** 色调皮肤 id（detailToneSkins）；传入后说明里全套统一使用该皮肤，不混用其他皮肤 */
  toneSkin?: string;
  /** 单品预设选中的单品类型（preset.itemSkins 之一） */
  itemSkin?: string;
  /** 尺码屏版本：'auto'（默认，按关联 SKU 人群段推导）或具体版本手动覆盖 */
  sizeVariant?: 'auto' | DetailSizeVariant;
}): string {
  const preset = resolveDetailPreset(args.presetId, args.preset);
  const toneSkin = resolveDetailToneSkin(args.toneSkin);
  const sizeVariant = resolveDetailSizeVariant(args.sizeVariant, args.productData?.audienceText);
  const itemSkin = args.itemSkin?.trim() && preset.itemSkins?.includes(args.itemSkin.trim()) ? args.itemSkin.trim() : undefined;
  const confirmedFabricBrief = args.productData?.confirmedFabric?.trim() || '';
  const suppliedData = [
    args.productData?.fabricName?.trim() ? `面料：${args.productData.fabricName.trim()}` : '',
    confirmedFabricBrief ? `已确认面料/材质：${confirmedFabricBrief}（依据洗标，全套唯一材质依据）` : '',
    args.productData?.fabricWeightTierLabel?.trim() ? `克重档位（保暖等级）：${args.productData.fabricWeightTierLabel.trim()}` : '',
    args.productData?.fabricWeightValue?.trim() ? `克重数值：${args.productData.fabricWeightValue.trim()} g/m²` : '',
    args.productData?.packagingTier?.trim() ? `包装档位：${args.productData.packagingTier.trim()}（包装屏按此档位走${args.productData.packagingTier.trim() === '盒装' ? '盒装' : '简装'}变体）` : ''
  ].filter(Boolean);
  const suppliedLine = suppliedData.length ? `\n商品已填写数据（来自关联SKU档案与商品信息面板）：${suppliedData.join('；')}。涉及面料、克重与保暖等级的页面只能引用这些已填写值；适合温度区间未填写，不得编造。` : '';
  const fabricBriefLine = confirmedFabricBrief
    ? `\n材质口径：已确认面料/材质「${confirmedFabricBrief}」是唯一材质依据，禁止改写、增减或猜测其他成分。`
    : `\n材质口径：面料/材质未经用户确认，禁止猜测任何具体成分或百分比，材质表述只用参考图可支持的泛称。`;
  const custom = args.customPrompt.trim() ? `\n补充要求：${args.customPrompt.trim()}` : '';
  return `
你是全家基础内衣/家居详情页设计总监，请基于本地详情页预设输出一份页面生产说明。
预设名称：${preset.name}
整体风格：${preset.overallStyle}
适用品类：${preset.suitableCategories}
色彩系统：${toneSkin ? `${toneSkin.name} — ${toneSkin.desc}` : preset.colorPalette}${toneSkin ? `\n色调皮肤：${toneSkin.name}（全套统一使用该皮肤的色板、字体气质与背景调性，不得混用其他皮肤）` : ''}${itemSkin ? `\n单品类型：${itemSkin}（本套只做这一个单品，按皮肤分支的页面只写该单品的分支）` : ''}
建议参考素材：${preset.suggestedRefInfo}${sizeVariant ? `\n尺码屏版本：${DETAIL_SIZE_VARIANT_LABELS[sizeVariant]}（${args.sizeVariant && args.sizeVariant !== 'auto' ? '界面手动覆盖' : '按关联 SKU 人群段自动'}，页面清单中尺码屏按此版本输出表结构）` : ''}${suppliedLine}${fabricBriefLine}
输出比例：${args.ratio}
计划页数：${args.pageCount}

请输出：
1. 详情页总主题
2. 页面结构
3. 核心卖点顺序
4. ${Math.max(1, args.pageCount)} 页页面清单，每页写“页面目标 + 关键文案 + 生成注意事项”
5. 需要补充的参考图
6. 风险检查清单（须含：主图与首屏一致性——首屏是否复现主图的核心卖点、主视觉与配色，是否承接主图承诺；文案数字是否全部来自商品已填写数据、是否阿拉伯数字；理性价值表述是否与促销价同屏并列）
要求：聚焦商品卖点、页面结构和视觉执行，所有内容必须服务于当前全家基础内衣/家居详情页生产；克重、保暖等级与适合温度只能引用商品已填写数据，不得编造具体数值。${custom}
`.trim();
}

export function buildDetailLongImageAnalysisPrompt(): string {
  return `
You are an expert e-commerce visual designer and family basics (thermal underwear / homewear) detail-page template analyst.
Analyze the provided long detail page image slices from top to bottom and extract a reusable family basics business template as strict JSON.

Return this exact JSON object shape:
{
  "name": "A short creative Chinese template name",
  "overallStyle": "Overall visual style in Chinese, 30-60 characters",
  "suitableCategories": "Suitable product categories in Chinese",
  "colorPalette": "Main palette in Chinese",
  "suggestedRefInfo": "Reference materials the user should provide in Chinese",
  "screenCount": 8,
  "screens": [
    {
      "index": 1,
      "label": "Short Chinese page label, e.g. 首图 — 品牌主视觉",
      "style": "Visual style of this screen",
      "design": "Layout, typography, colors, ornaments and visual hierarchy",
      "copywriting": "Copy structure and text placement",
      "layout": "Spatial layout description",
      "displayType": "one of: model | product | text | graphic",
      "generationPrompt": "English prompt for image generation. Start with 'Composite detail page.' and describe layout, text zones, product placement, style and composition precisely."
    }
  ]
}

Rules:
- Analyze each visible screen/section top to bottom and extract only reusable ecommerce detail-page content, layout and visual rules.
- generationPrompt must be English and production-ready for recreating this template with a new family basics product.
- Keep sizing systems as shown in the source (adult XL-4XL core or height codes 130-190); keep wearer presentation modest and segment-appropriate while preserving the reusable layout and visual system.
- Keep product replacement logic explicit: a new uploaded product should replace the original product while preserving the template layout.
- displayType must be one of: model, product, text, graphic.
- Return ONLY valid JSON. No markdown, no comments, no trailing explanation.
`.trim();
}

export function buildDetailAiAnalysisPrompt(args: {
presetName: string;
presetScreens: Array<{ index: number; label: string; displayType: string}>;
}): string {
const screensSummary = args.presetScreens.map(s => `${s.index}. ${s.label} (${s.displayType})`).join('\n');
return `
你是一位资深的电商详情页策划专家。请根据提供的产品参考图、Logo、尺码表等信息，为我制定一份完整的详情页生成方案。


- 产品：根据参考图识别产品品类、风格、特点
- 目标：给出适合该产品的详情页生成策略和建议
- 输出：结构化的分析报告 + 可直接使用的详情页模板 JSON


预设名称：${args.presetName}
屏幕结构：
${screensSummary}


请按以下结构输出分析结果：

一、产品核心判断
- 品类：识别产品属于哪一类（服装/鞋包/家居等）
- 风格：整体设计风格（简约/复古/运动/甜美等）
- 目标人群：适合的年龄层、性别、消费场景
- 主要卖点：从参考图中提取的核心卖点
- 适合强调的细节：哪些细节值得在详情页中突出展示

二、推荐详情页结构
- 首屏应该讲什么：如何吸引用户点击和停留
- 面料/细节屏应该讲什么：如何展示产品品质
- 尺码屏应该怎么呈现：如何让用户快速找到合适尺码
- 场景/上身效果是否需要：是否需要模特上身展示
- 结尾转化屏应该讲什么：如何促进用户下单

三、图片生成建议
- 哪些图适合生成平铺：展示产品版型和细节
- 哪些图适合生成模特图：展示穿着效果
- 哪些图适合做细节特写：突出工艺和质感
- 每张参考图该怎么被使用：给出具体使用建议

四、素材缺口
- 还缺什么图：当前素材缺少哪些角度或场景
- 哪些角度不够：哪些部位需要补充拍摄
- 尺码表是否完整：现有尺码数据是否充足
- Logo 是否适合放入成品：Logo 尺寸和风格是否匹配

五、可直接用于详情页生成的补充提示词
- 针对不同屏幕类型的补充提示词
- 风格统一的提示词建议
- 避免的常见错误提示


1. 第一部分：分析说明（给用户看）
- 使用清晰的 Markdown 格式
- 语言简洁专业
- 基于提供的参考图进行分析，不要凭空想象

2. 第二部分：详情页模板 JSON（必须在最后输出）
- JSON 必须用以下标记精确包裹：
DETAIL_TEMPLATE_JSON_START
{...JSON内容...}
DETAIL_TEMPLATE_JSON_END
- JSON 字段必须完整，不能缺失
- displayType 只能使用以下值之一：model, product, text, graphic, hero, detail, size, styling, brand


必须包含以下字段：
{
"name": "AI生成模板名称",
"overallStyle": "整体视觉风格描述",
"suitableCategories": "适用品类",
"colorPalette": "色彩系统描述",
"suggestedRefInfo": "建议参考素材",
"screens": [
{
"index": 1,
"label": "屏幕名称",
"style": "本屏视觉风格",
"design": "设计说明",
"copywriting": "本屏文案内容",
"layout": "布局说明",
"displayType": "hero",
"generationPrompt": "本屏图片生成提示词，包含详细的视觉描述"
}
]
}


- 必须生成 6-10 个屏幕，覆盖首屏、产品展示、细节特写、尺码表、场景穿搭、品牌结尾等
- generationPrompt 要详细，能直接用于 AI 图片生成
- JSON 必须是有效的，不能有语法错误
- 如果无法生成有效 JSON，请在分析说明中明确说明

开始分析：
`.trim();
}
