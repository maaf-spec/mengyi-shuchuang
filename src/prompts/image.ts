import type { Ratio } from '../types';
import { resolveDetailPreset, type DetailPreset, type DetailPresetScreen } from './catalog';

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
    print: 'EXTREME CLOSE-UP of the print/pattern area. Show exact color accuracy, pattern repeat, line quality, motif details. Fill frame.',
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

  if (args.mode === '3d') {
    return `[GARMENT 3D SHOWCASE PHOTOGRAPHY]
TECHNIQUE: Ghost mannequin / invisible body technique. Garment appears worn and dimensional but NO mannequin visible.
LOOK: Natural garment volume, realistic shoulder and sleeve shape, fabric weight and depth. Soft natural drop shadow beneath garment.
PRODUCT FIDELITY: Reproduce exact fabric texture, color, print pattern, construction details, hardware, seams, topstitching and trims from the reference.
NO human body, NO visible mannequin, NO hands.
BACKGROUND: ${bgMap[args.scene] || bgMap.studio}
QUALITY: Commercial fashion editorial photography. Ultra-sharp product details. 8K equivalent. Color-accurate for ecommerce. Aspect ratio: ${args.ratio}.${effect3d}${styleBlock}${extra}${detail}`;
  }

  if (args.mode === 'atmosphere') {
    return `[GARMENT ATMOSPHERE STILL LIFE PHOTOGRAPHY]
OBJECTIVE: Create an editorial ecommerce atmosphere shot using the uploaded garment as the hero product.
PRODUCT FIDELITY: keep exact garment color, print, fabric texture, silhouette, buttons, zippers, pockets, seams, collar, cuff and hem.
METHOD: ${atmosphereMethod}
BACKGROUND: ${bgMap[args.scene] || bgMap.home}
PROP DISCIPLINE: use only tasteful small props that match the selected mood; props must never cover key garment details.
COMPOSITION: refined commercial styling, clear product readability, enough negative space for ecommerce use.
QUALITY: high-end fashion still life photography, realistic fabric, clean depth and premium visual hierarchy. Aspect ratio: ${args.ratio}.${styleBlock}${extra}${detail}`;
  }

  if (args.mode === 'flatlay') {
    return `[PRODUCT RETOUCHING TASK - FLAT LAY PHOTOGRAPHY]
OBJECTIVE: Extract exact product from reference image. Recreate as flawless flat lay product photograph.
PRODUCT FIDELITY: strictly maintain uploaded reference: exact fabric, color, print, construction, seams, topstitching, hardware and trim details.
RETOUCHING RULES: garment must be completely flat, neat, ironed; remove all wrinkles, creases and fold shadows caused by placement; keep intentional structural pleats only.
VIEW: ${viewMap[args.view] || viewMap.front}
BACKGROUND: ${bgMap[args.scene] || bgMap.studio}
QUALITY: Shot on Hasselblad H6D-400C, 120mm macro lens, studio strobe lighting. Ultra-sharp, perfectly flat and neat e-commerce catalog grade. Aspect ratio: ${args.ratio}.${styleBlock}${extra}${detail}`;
  }

  return `[GARMENT RETOUCHING & PRECISION FLATLAY TASK]
OBJECTIVE: Retouch and precisely flatten the uploaded garment to luxury e-commerce catalog standard.
PRODUCT FIDELITY: garment shape, construction, angle and layout MUST exactly match the reference. Replicate exact weave texture, material weight, sheen, color, print motif, scale and position.
FLATTENING & ALIGNMENT: maximum flatness, professional-grade steam iron effect, remove all wrinkles, creases, fold lines and fabric bunching. Camera exactly 90-degree top-down. Garment perfectly centered and orthogonally aligned.
NO human, NO mannequin, NO hands, NO model.
BACKGROUND: ${bgMap[args.scene] || bgMap.studio}
QUALITY: Shot on Hasselblad H6D-400C, 120mm macro lens, studio strobe lighting. Ultra-sharp, perfectly flat and neat e-commerce catalog grade. Aspect ratio: ${args.ratio}.${styleBlock}${extra}${detail}`;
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
    studio: 'professional baby apparel studio, seamless soft backdrop, softbox key light, clean warm commercial set, age-appropriate safe posing surface',
    apartment: 'bright nursery or family living room, soft window light, clean play mat, safe rounded props, realistic parent-child home atmosphere',
    showroom: 'premium baby clothing showroom, neat low racks, soft textured wall, warm controlled lighting, no unsafe displays',
    cafe: 'quiet parent-child lifestyle space, warm practical lights, safe seating and rounded props, natural family atmosphere',
    kids: 'clean baby studio or playful nursery set, soft safe props, warm daylight, parent-friendly ecommerce tone'
  };
  const realismMap: Record<string, string> = {
    commercial: 'realistic baby/toddler commercial photography, usable for ecommerce hero images',
    natural: 'natural baby/toddler candid feeling, age-appropriate relaxed movement, real camera imperfections kept subtle',
    editorial: 'premium baby apparel editorial mood, refined composition, gentle age-appropriate pose and styling',
    ecommerce: 'clear product-first ecommerce image, garment readability and accurate fit are highest priority'
  };
  const model = args.modelProfile.trim() || 'use a realistic 0-3-year-old Asian baby or toddler matching the garment size; age-appropriate head-to-body ratio, face, hands, movement and posture; never adult-like';
  const custom = args.customPrompt.trim() ? `\nADDITIONAL DIRECTION: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const fit = args.fitPrompt ? `\n\n${args.fitPrompt}` : '';
  const grid = args.mode === 'grid9'
    ? '\nOUTPUT FORMAT: one single 3x3 grid contact sheet, nine different age-appropriate indoor poses/camera framings in separate panels, same baby/toddler, same garment, consistent face/body/proportions, no text labels.'
    : '\nOUTPUT FORMAT: one complete high-end baby apparel indoor photograph.';

  return `[INDOOR REALISTIC BABY APPAREL SHOOT TASK]
Use the uploaded garment/product reference as the visual authority.
GARMENT CONSISTENCY: preserve exact category, color, fabric texture, print, pattern scale, silhouette, trims, buttons, zipper, stitching, collar, cuff, hem and all visible construction details.
MODEL CONTROL: ${model}
SCENE: ${sceneMap[args.scene] || sceneMap.studio}
REALISM: ${realismMap[args.realism] || realismMap.commercial}
LIGHTING: realistic indoor lighting, correct shadows, no plastic skin, no distorted hands, no extra limbs, no watermark, no platform logo.
  BABY SAFETY: match posture to the visible age and development stage. Newborns must not stand; crawlers and toddlers must use stable, safe actions. No sharp objects, tiny detachable props, long loose cords or adult styling.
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
    street: 'quiet parent-child community street, clean storefronts, stroller-friendly walkway, natural baby lifestyle photography',
    garden: 'safe garden or park lawn, soft greenery, controlled natural daylight, fresh parent-child atmosphere',
    campus: 'kindergarten entrance or parent-child courtyard, clean architecture, safe daily outing setting',
    resort: 'family resort garden or calm beach-side walkway, bright relaxed parent-child mood, wind controlled gently',
    trail: 'flat safe grass path, soft natural texture, age-appropriate toddler activity context, breathable daylight'
  };
  const realismMap: Record<string, string> = {
    commercial: 'commercial baby apparel outdoor realism, polished but believable',
    natural: 'natural parent-child snapshot feeling, age-appropriate relaxed movement and real-world lighting',
    editorial: 'baby apparel editorial outdoor story, gentle cinematic depth and refined composition',
    ecommerce: 'product-first outdoor ecommerce image, garment details remain readable'
  };
  const model = args.modelProfile.trim() || 'use a realistic 0-3-year-old Asian baby or toddler matching the garment size; age-appropriate body proportions, gait, face and hands; never adult-like';
  const custom = args.customPrompt.trim() ? `\nADDITIONAL DIRECTION: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const fit = args.fitPrompt ? `\n\n${args.fitPrompt}` : '';
  const grid = args.mode === 'grid9'
    ? '\nOUTPUT FORMAT: one single 3x3 grid contact sheet, nine safe outdoor shot variations with different full-body, half-body and detail framings, same baby/toddler and garment across all panels, no text labels.'
    : '\nOUTPUT FORMAT: one complete high-end baby apparel outdoor photograph.';

  return `[OUTDOOR BABY APPAREL LOCATION SHOOT TASK]
Use the uploaded garment/product reference as the visual authority.
GARMENT CONSISTENCY: preserve exact category, color, fabric texture, print, pattern scale, silhouette, trims, buttons, zipper, stitching, collar, cuff, hem and all visible construction details.
MODEL CONTROL: ${model}
LOCATION: ${sceneMap[args.scene] || sceneMap.street}
REALISM: ${realismMap[args.realism] || realismMap.commercial}
LIGHTING: believable outdoor light, correct ambient shadows, no over-processed HDR, no distorted hands, no extra limbs, no watermark, no platform logo.
  BABY SAFETY: use only age-appropriate standing, walking, sitting or supported poses. No traffic exposure, climbing, running hazards, sharp objects, tiny detachable props or adult styling.
  COMPOSITION: show the garment in real baby/toddler wearing conditions while keeping product features clear; avoid excessive blur or crop.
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
    replace: 'baby/toddler model replacement or model-worn reconstruction: keep the garment design exactly, place it on a realistic age-appropriate 0-3-year-old model while preserving fit logic, seams, print and fabric behavior.',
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
QUALITY: high-end baby apparel ecommerce retouching, clean commercial lighting, age-appropriate baby/toddler anatomy, natural hands and feet, refined fabric drape, no adultized proportions, no watermark, no platform logo.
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
  const category = args.category.trim() || '0-3-year-old baby garment';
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
      return `0-3-year-old baby apparel series extension task. Reference garments are provided.
Analyze uploaded references for style DNA, color palette, fabric feeling, silhouette language, decorative elements, pattern motifs, trims, and design vocabulary.
Design a new ${category} that clearly belongs to the same series but is not a direct copy.
STRICT VISUAL MATCHING: if references are flat-lay, output flat-lay; if references show models wearing garments, output model-worn fashion. Do not mix formats.
Keep collection identity, color harmony, material feeling and design language. No text, no labels, no logo, no watermark. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'inspiration':
      return `Baby apparel inspiration design board task for ages 0-3. Reference inspiration images are provided.
Extract transferable inspiration: color palette, material texture, shape silhouette, curve rhythm, motifs, structural logic, cultural mood and emotional tone.
Translate these into a NEW original ${category} fashion design instead of copying the source object.
Create a professional concept board: main area with model or product, side modules for inspiration translation, fabric/trim suggestions, color palette and styling suggestions. Use concise Chinese labels only where useful. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'styling':
      return `0-3-year-old baby apparel styling plan generation task. One garment reference is provided.
Create a complete styling outfit around the uploaded garment. The uploaded garment is the hero item and must remain recognizable.
Build a full outfit with matching pieces, shoes, bag/accessories, hair/makeup mood and background. Add clean Chinese graphic copy titled "搭配思路" in 1-2 concise lines. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'linesketch':
      return `Baby apparel technical flat drawing task. Reference garment provided.
STYLE: Clean black vector line drawing on pure white background. No color fill, no shading, no texture.
SHOW: seams, topstitching, darts, collar, cuffs, pockets, buttons or zippers, pleats, and all garment construction details. Front and back flat views side by side when possible. CAD-level precision. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'fabric':
      return `Fabric application design task. Apply the exact fabric style, texture, weave and color from the uploaded reference to ${category}.
Keep garment silhouette, cuts, seams, structure and proportions unchanged. Output a clean professional flat-lay image on pure white background. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'trim':
      return `Baby apparel trim application task. A trim or embellishment reference is provided. Avoid sharp, easily detached or unsafe small decorations.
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
      return `Baby apparel bestseller extension task for ages 0-3. Reference garment provided. Maintain about 85% similarity to the original garment and introduce only safe small creative variations in collar, cuff, pocket, placket, hem or snap treatment. White background, clean flat lay, professional baby clothing design quality. No sharp trims, long loose cords or detachable small parts. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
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
    baby_onesie: 'baby onesie / romper, full body coverage, snap closures at crotch, long sleeves',
    baby_oblique: 'baby oblique opening onesie with tie closure, traditional Chinese style, wrap front design',
    baby_bodysuit: 'baby bodysuit / onesie, short or long sleeves, snap crotch, envelope neckline',
    baby_set: 'baby two-piece set: top and pants, coordinated matching design',
    custom: args.customStyle.trim() || 'baby garment'
  };
  
  const patternMap: Record<string, string> = {
    no_pattern: 'no pattern, solid color only',
    cute_cartoon: 'cute cartoon characters, playful and fun designs',
    animal: 'animal prints and motifs, like bears, rabbits, elephants',
    floral: 'floral patterns, small flowers, delicate botanical designs',
    geometric: 'geometric patterns, circles, triangles, stripes',
    letter: 'letter/alphabet patterns, cute typography',
    striped: 'striped patterns, horizontal or vertical stripes',
    polka_dot: 'polka dot patterns, small or large dots',
    custom_pattern: args.customPattern.trim() || 'custom pattern design'
  };
  
  const similarityPercent = args.similarity.trim() || '85';
  const styleDesc = styleMap[args.style] || styleMap.custom;
  const patternDesc = patternMap[args.patternVariant] || patternMap.custom_pattern;
  const fabricDesc = args.fabric.trim() ? `Fabric: ${args.fabric.trim()}` : '';
  const weightDesc = args.fabricWeight.trim() ? `, Fabric weight: ${args.fabricWeight.trim()}g/m²` : '';
  
  return `[BABY GARMENT DESIGN TASK]
Design a baby garment based on the uploaded reference image.

GARMENT STYLE: ${styleDesc}
${fabricDesc}${weightDesc}
SIMILARITY CONTROL: Maintain approximately ${similarityPercent}% similarity to the original garment design. Introduce creative variations in the remaining ${100 - Number(similarityPercent)}% of details.
PATTERN VARIATION: ${patternDesc}

REFERENCE GUIDELINES:
- Carefully analyze the uploaded reference image for design elements
- Keep key design features that define the original garment
- Introduce creative changes in areas like collar, cuffs, pockets, placket, hem, or decorative elements
- Maintain the overall silhouette and fit of the reference
- Ensure the design is age-appropriate for babies (0-3 years)
- Use soft, gentle colors suitable for baby clothing

OUTPUT REQUIREMENTS:
- Clean professional flat-lay or product photography style
- White or soft neutral background
- High-end baby fashion quality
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
}): string {
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  const points = (args.sellingPoints || '').trim() ? `\nSelling points to highlight: ${(args.sellingPoints || '').trim()}` : '';
  const langRule = args.language === 'English' 
    ? 'English text only' 
    : args.language === 'Chinese primary + English subtitle'
    ? 'Chinese text with English subtitles'
    : 'Chinese text';
  
  if (args.mode === 'clone') {
    return `You are a world-class baby apparel brand creative director. Recreate and enhance the reference poster design.
Analyze reference poster visual DNA: layout structure, grid system, color palette, typography hierarchy, design motifs, decorative elements and mood.
Integrate uploaded product image(s) into this recreated design. Preserve layout, composition and visual hierarchy from reference, but write new contextual fashion copy. Language: ${langRule}.${points} Professional poster quality. Aspect ratio ${args.ratio}.${custom}`;
  }
  if (args.mode === 'window') {
    return `[PHYSICAL RETAIL WINDOW DISPLAY DESIGN TASK]
Design an atmospheric and festive physical store window display for: ${args.holiday || 'seasonal campaign'}.
Use real purchasable props, professional visual merchandising composition, clear focal point, layered depth, curated holiday color palette and realistic lighting. If product reference provided, showcase it prominently. ${points} Include holiday-appropriate signs inside the scene. ${langRule} on signage. Photorealistic frontal or bird's-eye complete window display. Aspect ratio ${args.ratio}.${custom}`;
  }
  return `[BABY APPAREL COMMERCIAL MAIN IMAGE DESIGN TASK]
Create a professional 0-3-year-old baby apparel main image using the uploaded product image(s) as the visual authority.
Product must remain recognizable and consistent. Build a professional composition with clean grid, premium typography, strong visual hierarchy, cinematic lighting, high-end background and elegant commercial aesthetic. ${points} ${langRule} for all text elements. The result must not look like amateur collage. Aspect ratio ${args.ratio}.${custom}`;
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
    'Hero banner: full-bleed baby apparel product or age-appropriate baby/toddler photo with large headline and tagline overlay.',
    'Style introduction: product story, design concept and three feature points.',
    'Product highlights: macro detail close-ups, callout boxes and feature annotations.',
    'Baby size/spec guide: month-age, height, weight and garment measurement table plus care instruction icons.',
    'Baby outfit pairing: age-appropriate home, crawling, walking or outing scene with product callouts and color swatches.',
    'Brand footer: atmospheric lifestyle photo plus brand story typography block.'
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

export function buildDetailPresetSlidePrompt(args: {
  presetId: string;
  preset?: DetailPreset;
  screenIndex: number;
  ratio: Ratio;
  customPrompt: string;
  language: string;
}): string {
  const preset = resolveDetailPreset(args.presetId, args.preset);
  const screen = preset.screens[args.screenIndex] || preset.screens[0];
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  return `
[DETAIL PAGE TEMPLATE GENERATION TASK]
Create one complete ecommerce detail page screen in ${args.language} with aspect ratio ${args.ratio}.

Preset name: ${preset.name}
Overall style: ${preset.overallStyle}
Suitable categories: ${preset.suitableCategories}
Color palette: ${preset.colorPalette}
Reference materials expected: ${preset.suggestedRefInfo}

Screen ${screen.index} / ${preset.screenCount}: ${screen.label}
- Style: ${screen.style}
- Design: ${screen.design}
- Copywriting: ${screen.copywriting}
- Layout: ${screen.layout}
- Display type: ${screen.displayType}

Base visual prompt:
${screen.generationPrompt}

Hard rules:
- The product/garment must stay identical to the uploaded reference.
- This product is for 0-3-year-old babies/toddlers. Any child shown must have age-appropriate proportions, posture, movement and a safe scene; never use an adult model or adultized styling.
- Size information must use supplied baby size, month-age, height, weight and garment measurements. Never replace it with S/M/L adult sizing and never invent numbers.
- Avoid medical, antibacterial, sleep-improving, therapy or absolute safety claims unless proven by a real uploaded label or document.
- Output should look like a real Chinese ecommerce detail page, not a plain product photo.
- Use professional layout, readable text, strong hierarchy and commercial conversion quality.
- No login, cloud backend, membership, recharge, order, machine-code binding, admin panel or update authorization content.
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
}): string {
  const preset = resolveDetailPreset(args.presetId, args.preset);
  const custom = args.customPrompt.trim() ? `\n补充要求：${args.customPrompt.trim()}` : '';
  return `
你是0-3岁宝宝服饰详情页设计总监，请基于本地详情页预设输出一份页面生产说明。
预设名称：${preset.name}
整体风格：${preset.overallStyle}
适用品类：${preset.suitableCategories}
色彩系统：${preset.colorPalette}
建议参考素材：${preset.suggestedRefInfo}
输出比例：${args.ratio}
计划页数：${args.pageCount}

请输出：
1. 详情页总主题
2. 页面结构
3. 核心卖点顺序
4. ${Math.max(1, args.pageCount)} 页页面清单，每页写“页面目标 + 关键文案 + 生成注意事项”
5. 需要补充的参考图
6. 风险检查清单
要求：只输出业务详情页内容，不要输出云端后台、会员、余额、订单、机器码或管理后台流程。${custom}
`.trim();
}

export function buildDetailLongImageAnalysisPrompt(): string {
  return `
You are an expert e-commerce visual designer and 0-3-year-old baby apparel detail-page template analyst.
Analyze the provided long detail page image slices from top to bottom and extract a reusable baby apparel business template as strict JSON.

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
- Analyze each visible screen/section top to bottom; do not invent cloud backend, login, membership, balance, order, machine-code or admin features.
- generationPrompt must be English and production-ready for recreating this template with a new baby apparel product.
- Adapt any adult model, adult sizing or adult styling from the source into age-appropriate 0-3 baby/toddler content while preserving only the reusable layout and visual system.
- Keep product replacement logic explicit: a new uploaded product should replace the original product while preserving the template layout.
- displayType must be one of: model, product, text, graphic.
- Return ONLY valid JSON. No markdown, no comments, no trailing explanation.
`.trim();
}
