export class Renderer {
  constructor(canvas, ctx) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.colorSchemes = {
      '#4CAF50': {
        arrow: '#FF5722',
        trail: 'rgba(76, 175, 80, 0.3)',
        border: '#81C784'
      },
      '#2196F3': {
        arrow: '#FFC107',
        trail: 'rgba(33, 150, 243, 0.3)',
        border: '#64B5F6'
      },
      '#FF9800': {
        arrow: '#4CAF50',
        trail: 'rgba(255, 152, 0, 0.3)',
        border: '#FFB74D'
      },
      '#E91E63': {
        arrow: '#00BCD4',
        trail: 'rgba(233, 30, 99, 0.3)',
        border: '#F06292'
      },
      '#9C27B0': {
        arrow: '#FFEB3B',
        trail: 'rgba(156, 39, 176, 0.3)',
        border: '#BA68C8'
      }
    };
  }

  draw(dots, gameState) {
    this.dots = dots; // Store reference for circular path drawing
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.drawBorder();
    if (gameState.gravityEnabled) {
      this.drawFloor();
    }
    this.drawGrid();
    
    // Draw circular path if enabled
    if (gameState.circularMode) {
      this.drawCircularPath(gameState);
    }
    
    // Draw trajectory prediction if enabled
    if (gameState.showTrajectory && gameState.projectileMode) {
      const selectedDot = dots[gameState.selectedDot];
      this.drawTrajectoryPrediction(selectedDot, gameState);
    }
    
    // Draw trails for all dots
    dots.forEach(dot => this.drawTrail(dot));
    
    // Draw force vector for selected dot
    const selectedDot = dots[gameState.selectedDot];
    this.drawForceVector(selectedDot, gameState);
    
    // Draw velocity vectors for all dots
    dots.forEach(dot => this.drawVelocityVector(dot));
    
    // Draw all dots
    dots.forEach(dot => this.drawDot(dot, dot === selectedDot));
    
    // Draw center of mass if multiple dots
    if (dots.length > 1) {
      this.drawCenterOfMass(dots);
    }
  }

  drawBorder() {
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 1)';
    this.ctx.lineWidth = 1;
    this.ctx.strokeRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawFloor() {
    const floorY = this.canvas.height - 50;
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.moveTo(0, floorY);
    this.ctx.lineTo(this.canvas.width, floorY);
    this.ctx.stroke();
  }

  drawGrid() {
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    this.ctx.lineWidth = 1;
    
    for (let x = 0; x <= this.canvas.width; x += 50) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.canvas.height);
      this.ctx.stroke();
    }
    
    for (let y = 0; y <= this.canvas.height; y += 50) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.canvas.width, y);
      this.ctx.stroke();
    }
  }

  drawTrail(dot) {
    if (dot.trail.length > 1) {
      const scheme = this.colorSchemes[dot.color];
      
      // Draw trail with gradient effect
      for (let i = 1; i < dot.trail.length; i++) {
        const alpha = (i / dot.trail.length) * 0.5;
        this.ctx.strokeStyle = scheme.trail.replace(/[\d.]+\)/, `${alpha})`);
        this.ctx.lineWidth = 2 * (i / dot.trail.length);
        this.ctx.beginPath();
        this.ctx.moveTo(dot.trail[i-1].x, dot.trail[i-1].y);
        this.ctx.lineTo(dot.trail[i].x, dot.trail[i].y);
        this.ctx.stroke();
      }
      
      // Draw displacement vector for last frame
      if (dot.trail.length > 0) {
        const lastPoint = dot.trail[dot.trail.length - 1];
        const prevPoint = dot.trail[Math.max(0, dot.trail.length - 2)];
        
        this.ctx.strokeStyle = '#FFD700';
        this.ctx.lineWidth = 1;
        this.ctx.setLineDash([5, 5]);
        this.ctx.beginPath();
        this.ctx.moveTo(prevPoint.x, prevPoint.y);
        this.ctx.lineTo(lastPoint.x, lastPoint.y);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
      }
    }
  }

  drawForceVector(dot, gameState) {
    const forceScale = 100;
    if (Math.abs(gameState.forceX) > 0.01 || Math.abs(gameState.forceY) > 0.01) {
      this.ctx.strokeStyle = '#FF0000';
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.moveTo(dot.x, dot.y);
      this.ctx.lineTo(dot.x + gameState.forceX * forceScale, dot.y + gameState.forceY * forceScale);
      this.ctx.stroke();
      
      // Force arrow head
      const angle = Math.atan2(gameState.forceY, gameState.forceX);
      const arrowLength = 10;
      this.ctx.beginPath();
      this.ctx.moveTo(dot.x + gameState.forceX * forceScale, dot.y + gameState.forceY * forceScale);
      this.ctx.lineTo(
        dot.x + gameState.forceX * forceScale - arrowLength * Math.cos(angle - Math.PI/6),
        dot.y + gameState.forceY * forceScale - arrowLength * Math.sin(angle - Math.PI/6)
      );
      this.ctx.moveTo(dot.x + gameState.forceX * forceScale, dot.y + gameState.forceY * forceScale);
      this.ctx.lineTo(
        dot.x + gameState.forceX * forceScale - arrowLength * Math.cos(angle + Math.PI/6),
        dot.y + gameState.forceY * forceScale - arrowLength * Math.sin(angle + Math.PI/6)
      );
      this.ctx.stroke();
    }
  }

  drawVelocityVector(dot) {
    const vectorScale = 20;
    if (Math.abs(dot.vx) > 0.1 || Math.abs(dot.vy) > 0.1) {
      const scheme = this.colorSchemes[dot.color];
      this.ctx.strokeStyle = scheme.arrow;
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.moveTo(dot.x, dot.y);
      this.ctx.lineTo(dot.x + dot.vx * vectorScale, dot.y + dot.vy * vectorScale);
      this.ctx.stroke();
      
      // Arrow head
      const angle = Math.atan2(dot.vy, dot.vx);
      const arrowLength = 8;
      this.ctx.beginPath();
      this.ctx.moveTo(dot.x + dot.vx * vectorScale, dot.y + dot.vy * vectorScale);
      this.ctx.lineTo(
        dot.x + dot.vx * vectorScale - arrowLength * Math.cos(angle - Math.PI/6),
        dot.y + dot.vy * vectorScale - arrowLength * Math.sin(angle - Math.PI/6)
      );
      this.ctx.moveTo(dot.x + dot.vx * vectorScale, dot.y + dot.vy * vectorScale);
      this.ctx.lineTo(
        dot.x + dot.vx * vectorScale - arrowLength * Math.cos(angle + Math.PI/6),
        dot.y + dot.vy * vectorScale - arrowLength * Math.sin(angle + Math.PI/6)
      );
      this.ctx.stroke();
    }
  }

  drawDot(dot, isSelected = false) {
    const scheme = this.colorSchemes[dot.color];
    
    // Draw dot
    this.ctx.beginPath();
    this.ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = dot.color;
    this.ctx.fill();
    
    // Draw selection indicator
    if (isSelected) {
      this.ctx.strokeStyle = '#FFFFFF';
      this.ctx.lineWidth = 3;
      this.ctx.stroke();
      
      // Draw selection ring
      this.ctx.beginPath();
      this.ctx.arc(dot.x, dot.y, dot.radius + 5, 0, Math.PI * 2);
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      this.ctx.lineWidth = 1;
      this.ctx.stroke();
    } else {
      this.ctx.strokeStyle = scheme.border;
      this.ctx.lineWidth = 2;
      this.ctx.stroke();
    }
    
    // Draw dot ID if multiple dots
    if (this.multipleDots) {
      this.ctx.fillStyle = '#FFFFFF';
      this.ctx.font = '10px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.fillText(dot.id, dot.x, dot.y - dot.radius - 5);
    }
  }
  
  drawCircularPath(gameState) {
    const centerX = gameState.circularCenter.x;
    const centerY = gameState.circularCenter.y;
    const radius = gameState.circularRadius;
    
    // Draw circular path
    this.ctx.strokeStyle = 'rgba(156, 39, 176, 0.3)';
    this.ctx.lineWidth = 2;
    this.ctx.setLineDash([10, 5]);
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    this.ctx.stroke();
    this.ctx.setLineDash([]);
    
    // Draw center point
    this.ctx.fillStyle = '#9C27B0';
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, 5, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Draw center crosshair
    this.ctx.strokeStyle = '#9C27B0';
    this.ctx.lineWidth = 1;
    this.ctx.beginPath();
    this.ctx.moveTo(centerX - 10, centerY);
    this.ctx.lineTo(centerX + 10, centerY);
    this.ctx.moveTo(centerX, centerY - 10);
    this.ctx.lineTo(centerX, centerY + 10);
    this.ctx.stroke();
    
    // Draw radius line
    const selectedDot = this.dots ? this.dots[gameState.selectedDot] : null;
    if (selectedDot) {
      this.ctx.strokeStyle = 'rgba(156, 39, 176, 0.5)';
      this.ctx.lineWidth = 1;
      this.ctx.setLineDash([5, 5]);
      this.ctx.beginPath();
      this.ctx.moveTo(centerX, centerY);
      this.ctx.lineTo(selectedDot.x, selectedDot.y);
      this.ctx.stroke();
      this.ctx.setLineDash([]);
    }
  }
  
  drawTrajectoryPrediction(dot, gameState) {
    const trajectory = this.calculateTrajectory(dot, gameState);
    if (trajectory.length > 1) {
      this.ctx.strokeStyle = 'rgba(255, 152, 0, 0.5)';
      this.ctx.lineWidth = 2;
      this.ctx.setLineDash([10, 5]);
      this.ctx.beginPath();
      this.ctx.moveTo(trajectory[0].x, trajectory[0].y);
      for (let i = 1; i < trajectory.length; i++) {
        this.ctx.lineTo(trajectory[i].x, trajectory[i].y);
      }
      this.ctx.stroke();
      this.ctx.setLineDash([]);
      
      // Draw predicted impact point
      if (trajectory.length > 0) {
        const lastPoint = trajectory[trajectory.length - 1];
        this.ctx.fillStyle = '#FF9800';
        this.ctx.beginPath();
        this.ctx.arc(lastPoint.x, lastPoint.y, 4, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }
  }
  
  calculateTrajectory(dot, gameState) {
    const trajectory = [];
    const angleRad = (gameState.launchAngle * Math.PI) / 180;
    const v0x = gameState.launchSpeed * Math.cos(angleRad);
    const v0y = -gameState.launchSpeed * Math.sin(angleRad);
    const g = 0.1; // Gravity constant
    
    for (let t = 0; t < 10; t += 0.1) { // Predict 10 seconds
      const x = dot.x + v0x * t;
      const y = dot.y + v0y * t + 0.5 * g * t * t;
      
      // Stop if hit ground or boundaries
      if (y > this.canvas.height - 50 || x > this.canvas.width || x < 0) {
        break;
      }
      
      trajectory.push({ x, y });
    }
    
    return trajectory;
  }
  
  drawCenterOfMass(dots) {
    const com = this.calculateCenterOfMass(dots);
    
    // Draw COM marker
    this.ctx.strokeStyle = '#FFD700';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.arc(com.x, com.y, 5, 0, Math.PI * 2);
    this.ctx.stroke();
    
    // Draw COM crosshair
    this.ctx.beginPath();
    this.ctx.moveTo(com.x - 10, com.y);
    this.ctx.lineTo(com.x + 10, com.y);
    this.ctx.moveTo(com.x, com.y - 10);
    this.ctx.lineTo(com.x, com.y + 10);
    this.ctx.stroke();
    
    // Label
    this.ctx.fillStyle = '#FFD700';
    this.ctx.font = '12px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('COM', com.x, com.y - 15);
  }
  
  calculateCenterOfMass(dots) {
    if (dots.length === 0) return { x: 0, y: 0 };
    
    let totalMass = 0;
    let comX = 0;
    let comY = 0;
    
    dots.forEach(dot => {
      comX += dot.x * dot.mass;
      comY += dot.y * dot.mass;
      totalMass += dot.mass;
    });
    
    return {
      x: comX / totalMass,
      y: comY / totalMass
    };
  }
}
