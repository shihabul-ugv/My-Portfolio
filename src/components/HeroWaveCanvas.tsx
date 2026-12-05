"use client";

import { useEffect, useRef } from "react";

export function HeroWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });

    if (!gl) return;

    const vertexSrc = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fragmentSrc = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_resolution;

      void main() {
        vec2 uv = v_uv;
        float aspect = u_resolution.x / max(u_resolution.y, 1.0);

        // Organic layered aurora wave cresting below letter tops
        float wave1 = sin(uv.x * 3.4 + u_time * 0.55) * 0.11;
        float wave2 = cos(uv.x * 5.8 - u_time * 0.38) * 0.06;
        float wave3 = sin(uv.x * 1.9 * (0.7 + 0.3 * aspect) + u_time * 0.25) * 0.08;

        float crest = 0.44 + wave1 + wave2 + wave3;
        float dist = uv.y - crest;

        // Smooth fade from deep midnight sapphire / electric cobalt / sky aura into #050505
        float bodyMask = smoothstep(0.24, -0.32, dist);
        float coreMask = smoothstep(0.06, -0.45, dist);

        vec3 bg = vec3(0.0196, 0.0196, 0.0196);
        vec3 abyss = vec3(0.047, 0.137, 0.408);
        vec3 cobalt = vec3(0.145, 0.388, 0.922);
        vec3 sky = vec3(0.376, 0.647, 0.980);

        vec3 col = mix(bg, abyss, smoothstep(0.0, 0.45, bodyMask));
        col = mix(col, cobalt, smoothstep(0.28, 0.85, bodyMask));
        col = mix(col, sky, pow(coreMask, 1.7) * 0.72);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSrc);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const start = performance.now();
    const render = (now: number) => {
      const elapsed = (now - start) * 0.001;
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <div className="absolute inset-x-0 bottom-0 h-[220px] sm:h-[290px] md:h-[340px] pointer-events-none overflow-hidden">
      {/* Fallback soft glow gradient */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 100%, rgba(37,99,235,0.75) 0%, rgba(15,37,110,0.45) 45%, rgba(5,5,5,0) 80%)",
        }}
      />
      <canvas ref={canvasRef} className="w-full h-full block opacity-95" />
    </div>
  );
}
