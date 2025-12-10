import type { AvatarPart, AvatarPartBBox } from "@/types/avatar";

export const removeAvatarNeck = (svgString: string): string => {
  const parser = new DOMParser();
  const xml = parser.parseFromString(svgString, "image/svg+xml");
  const firstG = xml.querySelector("g");
  if (firstG) {
    const paths = firstG.querySelectorAll("path");
    if (paths.length >= 2) {
      paths[0].remove();
      paths[1].remove();
    }
  }
  return new XMLSerializer().serializeToString(xml);
};

const PART_BBOX: Record<AvatarPart, AvatarPartBBox> = {
  mouth: { x: -20, y: 8, width: 100, height: 30 },
  nose: { x: -15, y: 8, width: 70, height: 30 },
  eyes: { x: 0, y: 0, width: 100, height: 40 },
  glasses: { x: 0, y: 0, width: 100, height: 40 },
  hair: { x: 0, y: 0, width: 120, height: 80 },
  eyebrows: { x: 10, y: 0, width: 130, height: 10 },
  ears: { x: -20, y: 0, width: 80, height: 50 },
  facialHair: { x: 0, y: 20, width: 60, height: 30 },
  shirt: { x: 0, y: 80, width: 120, height: 80 },
  base: { x: 0, y: 0, width: 120, height: 120 },
  earrings: { x: -20, y: 0, width: 80, height: 50 },
};

export const centerAvatarPart = (
  svgString: string,
  part: AvatarPart,
  flip: boolean
): string => {
  const parser = new DOMParser();
  const xml = parser.parseFromString(svgString, "image/svg+xml");
  const svg = xml.querySelector("svg")!;
  svg.style.overflow = "visible";

  // Get viewBox size
  const vb = svg.viewBox.baseVal;
  const svgWidth = vb.width;
  const svgHeight = vb.height;

  // Remove all empty g elements
  const groups = Array.from(svg.querySelectorAll(":scope > g"));

  groups.forEach((g) => {
    if (!g.querySelector("path, circle, rect , g")) {
      g.remove();
    }
  });

  // Only keep the g that contains the part
  const group = svg.querySelector("g")!;

  // Get the part bounding box from pre-defined values
  const bbox = PART_BBOX[part];

  // Compute scale to fit SVG
  const scale = Math.min(svgWidth / bbox.width, svgHeight / bbox.height);

  // Compute translation to center part
  const translateX = (svgWidth - bbox.width * scale) / 2 - bbox.x * scale;
  const translateY = (svgHeight - bbox.height * scale) / 2 - bbox.y * scale;

  // Apply transform
  if (group) {
    //This Math Logic Gained By so many Tests
    //dont change unless test passes
    //this is Gurranteed for Micah Collection
    //for any other collection , test before use
    group.setAttribute(
      "transform",
      `translate(${
        flip
          ? scale * 100 -
            translateX * 2 +
            (translateX >= 0 ? translateX : -translateX * 2) -
            (translateX > 80 ? translateX : 0) -
            (scale > 5 ? translateX * 2.2 : 0)
          : translateX
      }, ${translateY}) scale(${flip ? `-${scale}  ,${scale}` : scale})`
    );
  }

  // Serialize SVG
  const serializer = new XMLSerializer();
  return serializer.serializeToString(xml);
};
