"use client";

import { useEffect, useRef } from "react";

/*
 * The sketch "turns its head" toward the cursor. A WebGL shader samples the
 * portrait with an offset scaled by a hand-made depth map: the face (high
 * depth) shifts further than the ears and shoulders, which reads as a small
 * head turn. The plain <img> is always rendered underneath for no-JS,
 * no-WebGL and reduced-motion visitors.
 */

const VERT = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec2 uv;
uniform sampler2D img;
uniform sampler2D depth;
uniform vec2 look;
void main() {
  float d = texture2D(depth, uv).r;
  // two refinement steps keep features from smearing at larger offsets
  vec2 off = look * d;
  float d2 = texture2D(depth, uv - off).r;
  off = look * mix(d, d2, 0.5);
  vec4 c = texture2D(img, clamp(uv - off, 0.0, 1.0));
  gl_FragColor = c;
}`;

function load(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.decoding = "async";
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

export default function PortraitTurn({
  src,
  depth,
  width,
  height,
  alt,
  className = "",
  // where the face sits in the image, used to aim the gaze (0..1)
  face = { x: 0.5, y: 0.3 },
  strength = 1,
}: {
  src: string;
  depth: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
  face?: { x: number; y: number };
  strength?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: false,
      alpha: true,
      antialias: true,
    });
    if (!gl) return;

    let disposed = false;
    let raf = 0;
    const cleanups: (() => void)[] = [];

    (async () => {
      let im: HTMLImageElement, dm: HTMLImageElement;
      try {
        [im, dm] = await Promise.all([load(src), load(depth)]);
      } catch {
        return;
      }
      if (disposed) return;

      const sh = (type: number, code: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, code);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );
      const loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const tex = (unit: number, image: HTMLImageElement) => {
        const t = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          image,
        );
      };
      tex(0, im);
      tex(1, dm);
      gl.uniform1i(gl.getUniformLocation(prog, "img"), 0);
      gl.uniform1i(gl.getUniformLocation(prog, "depth"), 1);
      const uLook = gl.getUniformLocation(prog, "look");
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const resize = () => {
        const r = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(r.width * dpr));
        canvas.height = Math.max(1, Math.round(r.height * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      cleanups.push(() => ro.disconnect());

      let px = 0;
      let py = 0;
      let last = -1e9;
      const onMove = (e: PointerEvent) => {
        px = e.clientX;
        py = e.clientY;
        last = performance.now();
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", onMove));

      let visible = true;
      const io = new IntersectionObserver((es) => {
        visible = es.some((e) => e.isIntersecting);
        if (visible && !raf) raf = requestAnimationFrame(frame);
      });
      io.observe(canvas);
      cleanups.push(() => io.disconnect());

      let lx = 0;
      let ly = 0;
      const AX = 0.028 * strength;
      const AY = 0.016 * strength;
      function frame(now: number) {
        raf = 0;
        if (disposed || !visible) return;
        const r = canvas!.getBoundingClientRect();
        let tx: number;
        let ty: number;
        if (now - last > 3500) {
          const t = now / 1000;
          tx = Math.sin(t * 0.5) * 0.35;
          ty = Math.sin(t * 0.31) * 0.15;
        } else {
          const fx = r.left + face.x * r.width;
          const fy = r.top + face.y * r.height;
          const dx = px - fx;
          const dy = py - fy;
          tx = dx / (Math.abs(dx) + 320);
          ty = dy / (Math.abs(dy) + 320);
        }
        lx += (tx - lx) * 0.06;
        ly += (ty - ly) * 0.06;
        gl!.clearColor(0, 0, 0, 0);
        gl!.clear(gl!.COLOR_BUFFER_BIT);
        // sampling at uv - off moves the picture toward +off (the cursor)
        gl!.uniform2f(uLook, lx * AX, ly * AY);
        gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      wrap.dataset.gl = "on";
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanups.forEach((c) => c());
    };
  }, [src, depth, face.x, face.y, strength]);

  return (
    <div
      ref={wrapRef}
      className={`group/pt relative ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-contain group-data-[gl=on]/pt:opacity-0"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
