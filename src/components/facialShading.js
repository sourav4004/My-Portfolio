// Coordinates stay in model space while the smile morph and jaw move the face.
// Expression carries mouth opening, smile, brow raise and blink, respectively.
export const facialMotion = `
  if (position.y > .65) {
    vec3 f = position * 1000.;
    float x = abs(f.x);
    float front = smoothstep(42., 82., f.z);
    float brow = (1. - smoothstep(1.,12.,abs(f.y - 811.))) * (1. - smoothstep(40.,60.,x));
    transformed.y += .013 * smoothstep(802.,832.,f.y) * (1. - smoothstep(844.,911.,f.y));
    transformed.y += .0024 * front * brow * expression.z * (1. - .13 * sign(f.x));
    float eye = (1. - smoothstep(10.,18.,abs(x-32.))) * front;
    float lid = smoothstep(794.,801.,f.y) * (1. - smoothstep(802.,809.,f.y));
    transformed.y -= eye * lid * .0028 * expression.w;
    transformed.z += eye * (1. - smoothstep(1.,10.,abs(f.y - 798.))) * .0024;

    // The turned-up hem of the knit cap.
    float rib = smoothstep(826.,840.,f.y) * (1. - smoothstep(870.,876.,f.y));
    transformed.xz *= 1. + rib * .052;
  }
`;

export const skin = `
  float grain(vec2 p) {
    vec3 k = fract(vec3(p.xyx) * .1031);
    k += dot(k, k.yzx + 33.33);
    return fract((k.x + k.y) * k.z);
  }
  float spot(vec2 p, vec2 size) {
    vec2 d = p / size;
    return exp(-dot(d,d));
  }

  vec3 lips(vec3 skinTone, vec2 p) {
    float x = p.x;
    float smile = expression.y;
    float opening = expression.x;
    float width = 21.5 + smile * 1.5;
    float edge = 1. - smoothstep(width - 5., width + 1., x);
    float arch = max(0., 1. - pow(x / width, 2.));
    float cupid = .92 * spot(vec2(x - 5.,0.), vec2(3.8,1.));
    float y = p.y + .25 * cupid - .84 * smile * arch;
    float part = .4 + (2.08 * smile * smile * (1. - .96 * expression.w) + 1.46 * opening) * arch;
    float thickness = (y > 0. ? 3.45 + cupid : 4.65) * arch;
    float border = 1. - smoothstep(part + thickness - 1.4, part + thickness + 1.6, abs(y));
    vec3 tint = mix(vec3(.33,.084,.066),vec3(.235,.052,.046),smoothstep(-2.,2.,y));
    vec3 color = mix(skinTone, tint, border * edge * .57);
    color += vec3(.066,.035,.025) * spot(vec2(x,y + part + 2.),vec2(12.,1.1));

    // The upper teeth stay with the upper lip. Their lower edge moves less
    // than the jaw so a wider vowel exposes the darker mouth behind them.
    float enamel = smoothstep(.89,1.85,part) * (1. - smoothstep(12.,19.,x));
    enamel *= smoothstep(-1.2,.06,y - opening * .98 + .009 * x * x * smile);
    float seam = 1. - smoothstep(.02,.4,abs(mod(x + 4.,8.) - 4.));
    vec3 teeth = vec3(.53,.456,.39) * (1. - .155 * seam) * (.55 + .45 * arch);
    float space = (1. - smoothstep(part - .42,part + .46,abs(y))) * edge;
    color = mix(color, mix(vec3(.046,.009,.007),teeth,enamel), space);
    return color * (1. - smile * .24 * spot(vec2(x-width,y),vec2(3.2,2.6)));
  }

  vec3 eyes(vec3 skinTone, vec2 p, float detail) {
    float x = abs(p.x);
    float smile = expression.y;
    float u = (x - 32.) / 14.5;
    float arch = max(0.,1. - u*u);
    float y = p.y - 798.1 - u * 1.08;
    float lower = (-4.35 + 1.53 * smile) * arch;
    float upper = mix((4.55 + .47 * expression.z - .25 * smile) * arch, lower, expression.w);
    float orbit = (1. - smoothstep(.93,1.29,abs(u))) * (1. - smoothstep(5.,10.,abs(y)));
    vec3 lid = vec3(.32,.128,.074) * (.83 + .17 * smoothstep(-3.,6.,y));
    lid = mix(lid,vec3(.285,.106,.066),expression.w * .72);
    lid *= 1. - .21 * (1. - smoothstep(.1,1.6,abs(y - upper - 3.25))) * (1. - expression.w);
    float slit = smoothstep(-.68,.7, y - lower) * (1. - smoothstep(-.54,.55,y - upper));
    vec2 irisPos = vec2(p.x - sign(p.x) * 31.25, y) - gaze;
    float r = length(irisPos);
    float fibres = .8 + .22 * detail + .15 * smoothstep(0.,4.,-irisPos.y);
    vec3 iris = mix(vec3(.006,.004,.004),vec3(.105,.041,.013)*fibres,smoothstep(2.4,3.,r));
    iris *= 1. - .78 * smoothstep(4.4,5.6,r);
    vec3 white = vec3(.52,.46,.414) * (.63 + .37 * arch);
    vec3 eye = mix(iris,white,smoothstep(5.15,6.,r)) * (.51 + .49 * smoothstep(0.,4.,upper-y));
    eye += vec3(.78,.82,.86) * spot(irisPos - vec2(-1.68,1.36),vec2(.92,.79));
    eye += vec3(.11,.145,.16) * spot(irisPos - vec2(1.,-1.21),vec2(1.27,.55));
    lid = mix(lid,eye,slit * (1. - expression.w) * smoothstep(.0,.27,arch));
    lid *= 1. - .84 * (1. - smoothstep(.3,1.56,abs(y-upper))) * smoothstep(.0,.27,arch);
    vec3 color = mix(skinTone,lid,orbit);
    float brow = 1. - smoothstep(1.36,4.6,abs(p.y - 811.8 - 2.5 * (1. - u*u) + .66 * u));
    brow *= 1. - smoothstep(.88,1.36,abs(u));
    return mix(color,vec3(.027,.014,.008),brow * (.43 + .27 * detail));
  }

  vec3 faceColor(vec3 p, vec3 base) {
    float x = abs(p.x);
    float front = smoothstep(40.,83.,p.z);
    vec3 complexion = base * vec3(.86,.73,.66);
    if (front <= .0) return complexion;
    vec2 q = vec2(x,p.y);
    float detail = grain(floor(p.xy * vec2(1.3,.63) + p.z * .45));
    // Blend over the mirrored texture seam through the nose and chin.
    float center = (1. - smoothstep(.3,2.85,x)) * smoothstep(691.,717.,p.y) * (1. - smoothstep(750.,758.,p.y));
    vec3 skinTone = mix(complexion,vec3(.42,.147,.08),center * .74);
    float textureDetail = 1. - smoothstep(.65,1.6,length(fwidth(p.xy)));
    skinTone *= 1. + .045 * (detail - .5) * textureDetail;
    float cheek = spot(q - vec2(40.,763.),vec2(22.,18.));
    skinTone *= 1. + vec3(.088,-.036,-.023) * cheek * (.64 + expression.y);
    float fold = spot(vec2(x - (23. + (742.-p.y)*.44),p.y-739.),vec2(3.8,14.));
    skinTone *= 1. - .119 * expression.y * fold;
    skinTone *= 1. - .36 * spot(q - vec2(11.6,749.),vec2(4.,2.3));
    if (p.y > 705. && p.y < 743. && x < 29.) skinTone = lips(skinTone, q - vec2(0.,724.));
    if (p.y > 784. && p.y < 824. && x < 58.) skinTone = eyes(skinTone,p.xy,detail);
    return mix(complexion,skinTone,front);
  }
`;
