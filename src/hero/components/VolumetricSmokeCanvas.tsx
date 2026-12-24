import React, { useEffect, useRef } from 'react';
import {
  computeSmokeResolution,
  type SmokeUniformState,
} from '../utils/cyberEffects';

const SMOKE_TEXTURE_URL =
  '/assets/aistudio/Gemini_Generated_Image_p4teqjp4teqjp4te__1__70aa4df9.webp';

interface VolumetricSmokeCanvasProps {
  smokeLayerRef?: React.RefObject<HTMLDivElement | null>;
  uniformsRef: React.MutableRefObject<SmokeUniformState>;
  className?: string;
  showVignette?: boolean;
}

const VERTEX_SHADER_GL2 = `#version 300 es
  in vec2 a_pos;
  out vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

/**
 * WebGL2 Animated Photorealistic Smoke & Volumetric Mist Shader
 * - Uses the real high-resolution blue/red smoke texture (uSmokeTex) as a live GPU texture
 * - Animates tendrils continuously via smooth multi-octave FBM fluid-flow UV warping
 *   + a counter-drifting volumetric depth layer so the smoke breathes & billows at 60fps
 * - Multi-tap neighborhood alpha softening + FBM edge wisp dissolution completely melts
 *   any cutout halo along the top silhouette into silky obsidian mist
 * - Synchronized with GSAP uniforms (uReveal, uBurst, uExpansion, uMouse) for a sudden,
 *   high-impact upward/inward eruption and subtle cursor-reactive drift
 */
const FRAGMENT_SHADER_GL2 = `#version 300 es
  precision highp float;

  in vec2 v_uv;
  out vec4 fragColor;

  uniform sampler2D uSmokeTex;
  uniform float uTexReady;
  uniform vec2 uTexSize;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uReveal;
  uniform float uBurst;
  uniform float uExpansion;
  uniform vec2 uMouse;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm4(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p = rot * p * 2.02 + vec2(3.1, 7.4);
      amp *= 0.5;
    }
    return value;
  }

  // Bottom-anchored cover UV mapping so the smoke always hugs the bottom edge without distortion
  vec2 bottomCoverUv(vec2 uv, float viewAspect, float texAspect) {
    vec2 outUv = uv;
    if (viewAspect > texAspect) {
      float scaleY = texAspect / viewAspect;
      outUv.y = uv.y * scaleY;
    } else {
      float scaleX = viewAspect / texAspect;
      outUv.x = (uv.x - 0.5) * scaleX + 0.5;
    }
    return outUv;
  }

  // Samples the real smoke texture with wide neighborhood alpha softening to melt away
  // any noisy cutout fringe at the upper silhouette while keeping inner tendrils razor-sharp
  vec4 sampleCleanSmoke(vec2 uv, float wispNoise) {
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      return vec4(0.0);
    }

    vec4 center = texture(uSmokeTex, uv);

    // 9-tap soft neighborhood alpha average to erode harsh cutout halo & produce velvety mist edge
    vec2 r1 = vec2(0.016, 0.024);
    vec2 r2 = vec2(0.034, 0.052);
    float a = center.a * 0.20;
    a += texture(uSmokeTex, clamp(uv + vec2( r1.x,  0.0),  0.0, 1.0)).a * 0.10;
    a += texture(uSmokeTex, clamp(uv + vec2(-r1.x,  0.0),  0.0, 1.0)).a * 0.10;
    a += texture(uSmokeTex, clamp(uv + vec2( 0.0,   r1.y), 0.0, 1.0)).a * 0.10;
    a += texture(uSmokeTex, clamp(uv + vec2( 0.0,  -r1.y), 0.0, 1.0)).a * 0.10;
    a += texture(uSmokeTex, clamp(uv + vec2( r2.x,  r2.y), 0.0, 1.0)).a * 0.10;
    a += texture(uSmokeTex, clamp(uv + vec2(-r2.x,  r2.y), 0.0, 1.0)).a * 0.10;
    a += texture(uSmokeTex, clamp(uv + vec2( r2.x, -r2.y), 0.0, 1.0)).a * 0.10;
    a += texture(uSmokeTex, clamp(uv + vec2(-r2.x, -r2.y), 0.0, 1.0)).a * 0.10;

    // Smoothly feather the upper boundary using organic FBM mist modulation
    float softEdge = smoothstep(0.46 - wispNoise * 0.18, 0.98, a);
    // Keep bottom ground floor rich and continuous
    float groundKeep = 1.0 - smoothstep(0.0, 0.16, uv.y);
    float mask = max(softEdge, groundKeep * center.a);

    // Suppress desaturated grey/white fringe pixels right along the eroded edge
    float maxC = max(center.r, max(center.g, center.b));
    float minC = min(center.r, min(center.g, center.b));
    float chroma = maxC - minC;
    float fringeClean = smoothstep(0.04, 0.22, chroma + uv.y * -0.05 + (1.0 - smoothstep(0.0, 0.36, uv.y)) * 0.35);

    vec3 rgb = center.rgb * mix(0.35, 1.0, fringeClean) * mask;
    return vec4(rgb, mask);
  }

  vec3 sampleVolumetricPass(vec2 originUv, vec2 flowCoord, float n1, float n2, float uvY) {
    vec2 fluidOffset = (vec2(n1, n2) - 0.5) * vec2(0.036, 0.044);
    fluidOffset *= (0.35 + 0.85 * smoothstep(0.0, 0.55, uvY));

    // Layer 1: Primary real smoke texture gently curling & breathing
    vec2 uv1 = originUv + fluidOffset;
    vec4 layer1 = sampleCleanSmoke(uv1, n1);

    // Layer 2: Counter-drifting translucent depth mist layer for true 3D volumetric life
    vec2 depthFlow = (vec2(
      fbm4(flowCoord * 1.4 + vec2(-uTime * 0.075, -uTime * 0.145) + 3.1),
      fbm4(flowCoord * 1.4 + vec2(uTime * 0.06, -uTime * 0.125) + 8.4)
    ) - 0.5) * vec2(0.052, 0.065);
    vec2 uv2 = vec2(
      (originUv.x - 0.5) * 0.94 + 0.5,
      originUv.y * 0.92 - 0.025
    ) + depthFlow;
    vec4 layer2 = sampleCleanSmoke(uv2, n2);

    // Layer 3: Soft billowing atmospheric haze glow rising slightly above the real smoke wisps
    float hazeNoise = fbm4(flowCoord * 1.1 + vec2(uTime * 0.04, -uTime * 0.08));
    vec2 uvHaze = vec2(originUv.x, originUv.y * 0.84 - 0.04) + fluidOffset * 1.45;
    vec4 hazeSample = sampleCleanSmoke(uvHaze, hazeNoise);

    vec3 outColor = layer1.rgb * 0.96;
    outColor = outColor + layer2.rgb * (1.0 - outColor * 0.65) * 0.34;
    outColor += hazeSample.rgb * (0.16 + 0.14 * hazeNoise) * smoothstep(0.06, 0.45, uvY);
    return outColor;
  }

  void main() {
    if (uReveal <= 0.001) {
      fragColor = vec4(0.0);
      return;
    }

    float viewAspect = uResolution.x / max(uResolution.y, 1.0);
    float texAspect = uTexSize.x / max(uTexSize.y, 1.0);
    vec2 uv = v_uv;

    // Slow, silky lateral inflow progress (0 -> 1) with cubic ease curve in shader space
    float rawExp = clamp(uExpansion, 0.0, 1.0);
    float expFactor = 1.0 - pow(1.0 - rawExp, 2.2);
    float driftRemain = 1.0 - expFactor;

    // Base cover UVs anchored cleanly to the bottom edge
    vec2 baseUv = bottomCoverUv(uv, viewAspect, texAspect);

    // Smooth continuous fluid-flow UV distortion so smoke tendrils breathe organically
    vec2 flowCoord = vec2(uv.x * viewAspect, uv.y) * 2.05;
    float n1 = fbm4(flowCoord + vec2(uTime * 0.048, -uTime * 0.088));
    float n2 = fbm4(flowCoord + vec2(4.7 - uTime * 0.042, 1.9 - uTime * 0.078));

    // Independent FBM-warped lateral mist fronts rolling slowly inward from left and right sides
    float wispCurlL = (n1 - 0.5) * 0.28 + (n2 - 0.5) * 0.12;
    float wispCurlR = (n2 - 0.5) * 0.28 - (n1 - 0.5) * 0.12;

    float leftAdvance = mix(-0.34, 0.86, expFactor);
    float rightAdvance = mix(1.34, 0.14, expFactor);

    float leftFront = 1.0 - smoothstep(leftAdvance - 0.42, leftAdvance + 0.10, uv.x + wispCurlL - uv.y * 0.09);
    float rightFront = smoothstep(rightAdvance - 0.10, rightAdvance + 0.42, uv.x + wispCurlR + uv.y * 0.09);

    float leftZone = 1.0 - smoothstep(0.45, 0.59, uv.x);
    float rightZone = smoothstep(0.41, 0.55, uv.x);

    float leftMask = leftZone * leftFront;
    float rightMask = rightZone * rightFront;

    vec3 smokeColor = vec3(0.0);

    if (uTexReady > 0.5) {
      vec3 leftFinal = vec3(0.0);
      vec3 rightFinal = vec3(0.0);

      if (leftMask > 0.002) {
        vec2 leftUv = vec2(baseUv.x + driftRemain * 0.34, baseUv.y);
        vec3 leftSample = sampleVolumetricPass(leftUv, flowCoord, n1, n2, uv.y);
        float leadVeilL = leftFront * (1.0 - leftFront) * 1.65 * driftRemain;
        vec3 veilColorL = vec3(0.02, 0.48, 1.0) * leadVeilL * (0.28 + 0.48 * n1) * (1.0 - smoothstep(0.04, 0.48, uv.y));
        leftFinal = leftSample * leftMask + veilColorL * leftZone;
      }

      if (rightMask > 0.002) {
        vec2 rightUv = vec2(baseUv.x - driftRemain * 0.34, baseUv.y);
        vec3 rightSample = sampleVolumetricPass(rightUv, flowCoord + vec2(3.7, 1.3), n2, n1, uv.y);
        float leadVeilR = rightFront * (1.0 - rightFront) * 1.65 * driftRemain;
        vec3 veilColorR = vec3(1.0, 0.12, 0.28) * leadVeilR * (0.28 + 0.48 * n2) * (1.0 - smoothstep(0.04, 0.48, uv.y));
        rightFinal = rightSample * rightMask + veilColorR * rightZone;
      }

      smokeColor = leftFinal + rightFinal * (1.0 - leftFinal * 0.45);
    } else {
      // Smooth side-drifting fallback mist before texture upload completes
      float m = fbm4(flowCoord + vec2(0.0, -uTime * 0.08));
      float bottomMask = (1.0 - smoothstep(0.0, 0.54, uv.y)) * smoothstep(0.18, 0.85, m);
      vec3 leftBlue = vec3(0.0, 0.467, 1.0) * leftMask;
      vec3 rightRed = vec3(0.851, 0.016, 0.161) * rightMask;
      smokeColor = (leftBlue + rightRed) * bottomMask * 0.62;
    }

    // Smooth upper-frame dissolution so face & split headings stay razor-sharp
    float upperFade = 1.0 - smoothstep(0.42, 0.72, uv.y);
    vec2 faceDelta = vec2((uv.x - 0.5) * viewAspect * 1.1, (uv.y - 0.60) * 1.15);
    float faceClear = smoothstep(0.22, 0.52, length(faceDelta));

    smokeColor *= upperFade * faceClear;

    // Silky gradual illumination without any sudden harsh flash
    float ignition = clamp(uReveal, 0.0, 1.0) * clamp(uBurst, 0.0, 1.15);
    smokeColor *= ignition * 0.96;

    // Filmic roll-off into obsidian black so highlights stay luminous without clipping
    smokeColor = smokeColor / (1.0 + smokeColor * 0.24);
    float alpha = clamp(max(smokeColor.r, max(smokeColor.g, smokeColor.b)) * 1.15, 0.0, 1.0);
    fragColor = vec4(smokeColor, alpha);
  }
`;

// Graceful WebGL1 fallback
const VERTEX_SHADER_GL1 = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_GL1 = FRAGMENT_SHADER_GL2
  .replace('#version 300 es', '')
  .replace('in vec2 v_uv;', 'varying vec2 v_uv;')
  .replace('out vec4 fragColor;', '')
  .replace(/texture\(/g, 'texture2D(')
  .replace(/fragColor\s*=/g, 'gl_FragColor =');

function compileShader(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Lightweight, 60fps WebGL2 Volumetric Smoke Renderer driven by the user's real
 * high-resolution blue/red smoke asset, animated in real time with multi-layer
 * FBM fluid UV displacement, edge-halo softening, cursor turbulence, and GSAP burst uniforms.
 */
export const VolumetricSmokeCanvas: React.FC<VolumetricSmokeCanvasProps> = ({
  smokeLayerRef,
  uniformsRef,
  className = 'z-[6]',
  showVignette = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const contextOpts: WebGLContextAttributes = {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    };

    const gl2 = canvas.getContext('webgl2', contextOpts);
    const isWebGL2 = Boolean(gl2);
    const gl: WebGL2RenderingContext | WebGLRenderingContext | null =
      gl2 || canvas.getContext('webgl', contextOpts);

    if (!gl) {
      canvas.dataset.smokeEngine = 'unavailable';
      return;
    }

    canvas.dataset.smokeEngine = isWebGL2 ? 'webgl2' : 'webgl1';
    canvas.dataset.smokeTexture = 'loading';

    let program: WebGLProgram | null = null;
    let vertShader: WebGLShader | null = null;
    let fragShader: WebGLShader | null = null;
    let buffer: WebGLBuffer | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let smokeTexture: WebGLTexture | null = null;

    let texLoc: WebGLUniformLocation | null = null;
    let texReadyLoc: WebGLUniformLocation | null = null;
    let texSizeLoc: WebGLUniformLocation | null = null;
    let timeLoc: WebGLUniformLocation | null = null;
    let resLoc: WebGLUniformLocation | null = null;
    let revealLoc: WebGLUniformLocation | null = null;
    let burstLoc: WebGLUniformLocation | null = null;
    let expansionLoc: WebGLUniformLocation | null = null;
    let mouseLoc: WebGLUniformLocation | null = null;

    let texReady = 0;
    let texWidth = 1600;
    let texHeight = 900;
    let disposed = false;

    const uploadImageToTexture = (img: HTMLImageElement) => {
      if (disposed || !smokeTexture) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, smokeTexture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      texWidth = img.naturalWidth || 1600;
      texHeight = img.naturalHeight || 900;
      texReady = 1;
      canvas.dataset.smokeTexture = 'loaded';
    };

    const smokeImg = new Image();
    smokeImg.decoding = 'async';

    const initPipeline = (): boolean => {
      vertShader = compileShader(
        gl,
        gl.VERTEX_SHADER,
        isWebGL2 ? VERTEX_SHADER_GL2 : VERTEX_SHADER_GL1
      );
      fragShader = compileShader(
        gl,
        gl.FRAGMENT_SHADER,
        isWebGL2 ? FRAGMENT_SHADER_GL2 : FRAGMENT_SHADER_GL1
      );
      if (!vertShader || !fragShader) return false;

      program = gl.createProgram();
      if (!program) return false;
      gl.attachShader(program, vertShader);
      gl.attachShader(program, fragShader);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        program = null;
        return false;
      }

      gl.useProgram(program);

      const posLoc = gl.getAttribLocation(program, 'a_pos');
      texLoc = gl.getUniformLocation(program, 'uSmokeTex');
      texReadyLoc = gl.getUniformLocation(program, 'uTexReady');
      texSizeLoc = gl.getUniformLocation(program, 'uTexSize');
      timeLoc = gl.getUniformLocation(program, 'uTime');
      resLoc = gl.getUniformLocation(program, 'uResolution');
      revealLoc = gl.getUniformLocation(program, 'uReveal');
      burstLoc = gl.getUniformLocation(program, 'uBurst');
      expansionLoc = gl.getUniformLocation(program, 'uExpansion');
      mouseLoc = gl.getUniformLocation(program, 'uMouse');

      if (isWebGL2) {
        vao = (gl as WebGL2RenderingContext).createVertexArray();
        (gl as WebGL2RenderingContext).bindVertexArray(vao);
      }

      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      // Create 1x1 transparent placeholder texture until image finishes decoding
      smokeTexture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, smokeTexture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0])
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(texLoc, 0);

      if (smokeImg.complete && smokeImg.naturalWidth > 0) {
        uploadImageToTexture(smokeImg);
      }

      return true;
    };

    if (!initPipeline()) {
      return;
    }

    // Detect software WebGL (e.g. headless SwiftShader) while keeping real GPUs at DPR <= 1.5
    let isSoftwareGl = false;
    try {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const renderer = dbg
        ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '')
        : String(gl.getParameter(gl.RENDERER) || '');
      isSoftwareGl = /swiftshader|llvmpipe|software|mesa/i.test(renderer);
    } catch {
      isSoftwareGl = false;
    }

    let rafId = 0;
    let lastDrawTime = 0;
    let isContextLost = false;
    let isVisibleInViewport = true;
    const startTime = performance.now();
    const initialPhase = 12.0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent || isContextLost) return;
      const rect = parent.getBoundingClientRect();
      const { width, height } = computeSmokeResolution(
        rect.width,
        rect.height,
        window.devicePixelRatio || 1,
        isSoftwareGl
      );
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    let lastAttrSync = 0;

    const render = (now: number) => {
      rafId = 0;
      if (disposed || isContextLost || !program || !isVisibleInViewport) return;

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }

      if (isSoftwareGl && now - lastDrawTime < 55) {
        return;
      }
      lastDrawTime = now;

      const u = uniformsRef.current;
      const elapsed = (now - startTime) * 0.001 + initialPhase;

      gl.useProgram(program);
      if (isWebGL2 && vao) {
        (gl as WebGL2RenderingContext).bindVertexArray(vao);
      }
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, smokeTexture);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1i(texLoc, 0);
      gl.uniform1f(texReadyLoc, texReady);
      gl.uniform2f(texSizeLoc, texWidth, texHeight);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(revealLoc, u.reveal);
      gl.uniform1f(burstLoc, u.burst);
      gl.uniform1f(expansionLoc, u.expansion);
      gl.uniform2f(mouseLoc, u.mouseX, u.mouseY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (now - lastAttrSync > 200 || u.reveal === 0 || u.reveal === 1) {
        lastAttrSync = now;
        canvas.dataset.smokeReveal = u.reveal.toFixed(2);
        canvas.dataset.smokeBurst = u.burst.toFixed(2);
        canvas.dataset.smokeExpansion = u.expansion.toFixed(2);
      }
    };

    smokeImg.onload = () => {
      if (!disposed && !isContextLost) {
        uploadImageToTexture(smokeImg);
        if (prefersReducedMotion && isVisibleInViewport) {
          render(performance.now());
        }
      }
    };
    smokeImg.onerror = () => {
      canvas.dataset.smokeTexture = 'fallback';
    };
    smokeImg.src = SMOKE_TEXTURE_URL;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleContextRestored = () => {
      isContextLost = false;
      if (initPipeline()) {
        resize();
        if (isVisibleInViewport) {
          render(performance.now());
        }
      }
    };

    const handleWindowResize = () => {
      resize();
      if (prefersReducedMotion && isVisibleInViewport) {
        render(performance.now());
      }
    };

    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    canvas.addEventListener('webglcontextrestored', handleContextRestored, false);
    window.addEventListener('resize', handleWindowResize, { passive: true });

    const observer = new ResizeObserver(() => {
      handleWindowResize();
    });
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    const visibilityObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              const nextVisible = Boolean(entry?.isIntersecting);
              if (nextVisible === isVisibleInViewport) return;
              isVisibleInViewport = nextVisible;
              if (isVisibleInViewport) {
                if (!rafId && !isContextLost && !disposed) {
                  render(performance.now());
                }
              } else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
              }
            },
            { rootMargin: '240px 0px' }
          )
        : null;

    if (visibilityObserver) {
      visibilityObserver.observe(canvas);
    }

    resize();
    render(startTime);

    return () => {
      disposed = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      observer.disconnect();
      visibilityObserver?.disconnect();
      window.removeEventListener('resize', handleWindowResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      if (!isContextLost) {
        if (smokeTexture) gl.deleteTexture(smokeTexture);
        if (buffer) gl.deleteBuffer(buffer);
        if (isWebGL2 && vao) {
          (gl as WebGL2RenderingContext).deleteVertexArray(vao);
        }
        if (program) gl.deleteProgram(program);
        if (vertShader) gl.deleteShader(vertShader);
        if (fragShader) gl.deleteShader(fragShader);
      }
    };
  }, [uniformsRef]);

  return (
    <div
      ref={smokeLayerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden will-change-transform ${className}`}
    >
      <canvas
        ref={canvasRef}
        data-testid="volumetric-smoke-canvas"
        className="h-full w-full mix-blend-screen"
      />
      {/* Subtle top & upper-center vignette so volumetric smoke never washes out face or split typography */}
      {showVignette && (
        <div className="cyber-smoke-vignette pointer-events-none absolute inset-0" />
      )}
    </div>
  );
};
