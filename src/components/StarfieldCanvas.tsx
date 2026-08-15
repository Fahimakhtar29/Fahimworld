import React, { useEffect, useRef } from 'react';

interface StarfieldCanvasProps {
  particleDensityMultiplier?: number;
}

export const StarfieldCanvas: React.FC<StarfieldCanvasProps> = ({
  particleDensityMultiplier = 1.0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse position for subtle parallax
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;

    const isMobile = window.innerWidth < 768;
    const baseStarCount = isMobile ? 80 : 220;
    const starCount = Math.floor(baseStarCount * particleDensityMultiplier);

    // Star data structure
    interface Star {
      x: number;
      y: number;
      z: number;
      size: number;
      color: string;
      alpha: number;
      twinkleSpeed: number;
      baseAlpha: number;
    }

    const starColors = [
      '#ffffff',
      '#f0f9ff',
      '#e0f2fe',
      '#bae6fd',
      '#38bdf8',
      '#c084fc',
      '#fef08a'
    ];

    const stars: Star[] = Array.from({ length: starCount }, () => {
      const baseAlpha = 0.2 + Math.random() * 0.7;
      return {
        x: (Math.random() - 0.5) * width * 2,
        y: (Math.random() - 0.5) * height * 2,
        z: Math.random() * width,
        size: 0.5 + Math.random() * 2.2,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        alpha: baseAlpha,
        twinkleSpeed: 0.005 + Math.random() * 0.02,
        baseAlpha
      };
    });

    // Shooting stars
    interface ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      opacity: number;
      active: boolean;
      life: number;
      maxLife: number;
    }

    const shootingStars: ShootingStar[] = [];

    const createShootingStar = () => {
      if (Math.random() > 0.03) return; // frequency check
      if (shootingStars.filter(s => s.active).length > (isMobile ? 1 : 3)) return;

      shootingStars.push({
        x: Math.random() * width,
        y: Math.random() * (height * 0.5),
        length: 80 + Math.random() * 100,
        speed: 12 + Math.random() * 10,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2, // ~45 deg
        opacity: 1,
        active: true,
        life: 0,
        maxLife: 40 + Math.random() * 20
      });
    };

    // Handle Resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Main animation loop
    let time = 0;
    const render = () => {
      time += 0.01;

      // Smooth lerp mouse position
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const offsetX = (mouseX - width / 2) * 0.03;
      const offsetY = (mouseY - height / 2) * 0.03;

      // Clear with radial gradient nebula background
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, width, height);

      // Deep space nebula glow
      const grad1 = ctx.createRadialGradient(
        width * 0.2 + offsetX * 2,
        height * 0.3 + offsetY * 2,
        50,
        width * 0.2,
        height * 0.3,
        width * 0.6
      );
      grad1.addColorStop(0, 'rgba(88, 28, 135, 0.12)'); // Deep purple
      grad1.addColorStop(0.5, 'rgba(30, 58, 138, 0.08)'); // Dark blue
      grad1.addColorStop(1, 'rgba(3, 7, 18, 0)');

      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(
        width * 0.8 - offsetX,
        height * 0.7 - offsetY,
        30,
        width * 0.8,
        height * 0.7,
        width * 0.5
      );
      grad2.addColorStop(0, 'rgba(6, 182, 212, 0.08)'); // Cyan nebula
      grad2.addColorStop(1, 'rgba(3, 7, 18, 0)');

      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Render Stars
      stars.forEach(star => {
        // Twinkle logic
        star.alpha = star.baseAlpha + Math.sin(time * 5 + star.z) * 0.25;
        if (star.alpha < 0.1) star.alpha = 0.1;
        if (star.alpha > 1) star.alpha = 1;

        // Perspective Parallax
        const parallaxX = (width / 2 + star.x + offsetX * (width / (star.z + 1))) % width;
        const parallaxY = (height / 2 + star.y + offsetY * (height / (star.z + 1))) % height;

        const posX = parallaxX < 0 ? parallaxX + width : parallaxX;
        const posY = parallaxY < 0 ? parallaxY + height : parallaxY;

        ctx.save();
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = star.color;

        if (star.size > 1.8) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = star.color;
        }

        ctx.beginPath();
        ctx.arc(posX, posY, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Spawn & Render Shooting Stars
      createShootingStar();
      shootingStars.forEach(s => {
        if (!s.active) return;

        s.life++;
        if (s.life >= s.maxLife) {
          s.active = false;
          return;
        }

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity = 1 - s.life / s.maxLife;

        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const starGrad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        starGrad.addColorStop(0, `rgba(255, 255, 255, ${s.opacity})`);
        starGrad.addColorStop(0.3, `rgba(56, 189, 248, ${s.opacity * 0.8})`);
        starGrad.addColorStop(1, 'rgba(3, 7, 18, 0)');

        ctx.save();
        ctx.strokeStyle = starGrad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright head glow
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleDensityMultiplier]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 w-full h-full"
    />
  );
};
