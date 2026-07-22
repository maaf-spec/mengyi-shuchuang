export function buildRefClothesSwapPrompt(args: {
  refStrength: string;
  clothesStrictness: string;
  customPrompt: string;
}): string {
  const basePrompt = `You are a professional e-commerce image editor specializing in clothing replacement and fashion photography. Your task is to replace the clothing in the reference image with the product clothing while maintaining the original composition, pose, scene, and atmosphere.

【Core Requirements】
- Only reference the composition, pose, scene, and atmosphere from the reference image
- Replace the clothing with the product clothing from the second image
- Do NOT copy any brand names, text, logos, or unique patterns from the original image
- Preserve the shooting angle and commercial feel of the reference image
- If the product image is a flatlay, accurately reproduce the clothing's silhouette, color, materials, and prints
- Output must look like a real e-commerce product photo, not a simple collage

【Technical Specifications】
- Reference strength: ${args.refStrength} - how closely to follow the reference image's composition and atmosphere
- Clothing strictness: ${args.clothesStrictness} - how strictly to adhere to the product clothing's design
- Maintain professional lighting and shadows consistent with the reference image
- Ensure proper fabric texture and material representation
- Keep natural body proportions and realistic clothing drape

【Quality Standards】
- High-resolution, professional e-commerce quality
- Natural lighting and shadows
- Accurate color reproduction
- Clean background matching the reference style
- No visible artifacts or unnatural transitions

${args.customPrompt ? `【Additional Instructions】\n${args.customPrompt}` : ''}

Generate a high-quality e-commerce clothing image that seamlessly integrates the product clothing into the reference scene.`;

  return basePrompt;
}
