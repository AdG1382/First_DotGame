export class PhysicsEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.gravity = 0.1;
    this.forceMagnitude = 0.2;
    this.timeStep = 1/60; // 60 FPS
    this.frameCount = 0;
    this.totalWorkDone = 0;
    this.initialEnergy = 0;
    this.previousAccelerations = new Map(); // Store previous accelerations for Verlet
  }

  updatePhysics(dot, gameState, keys) {
    this.frameCount++;
    
    // Store initial position for displacement calculation
    const initialX = dot.x;
    const initialY = dot.y;
    
    // Get previous acceleration for this dot (or initialize if first time)
    const dotId = dot.id || 'default';
    let prevAx = this.previousAccelerations.get(dotId)?.x || 0;
    let prevAy = this.previousAccelerations.get(dotId)?.y || 0;
    
    // Calculate forces based on input
    gameState.forceX = 0;
    gameState.forceY = 0;
    
    if (keys["ArrowUp"]) gameState.forceY = -this.forceMagnitude;
    if (keys["ArrowDown"]) gameState.forceY = this.forceMagnitude;
    if (keys["ArrowLeft"]) gameState.forceX = -this.forceMagnitude;
    if (keys["ArrowRight"]) gameState.forceX = this.forceMagnitude;
    
    // Apply F = ma (current acceleration = force / mass)
    const ax = gameState.forceX / dot.mass;
    const ay = gameState.forceY / dot.mass;
    
    // Velocity Verlet Integration
    // Step 1: Update position using current velocity and previous acceleration
    dot.x += dot.vx * this.timeStep + 0.5 * prevAx * this.timeStep * this.timeStep;
    dot.y += dot.vy * this.timeStep + 0.5 * prevAy * this.timeStep * this.timeStep;
    
    // Apply gravity if enabled (as acceleration)
    let totalAy = ay;
    if (gameState.gravityEnabled) {
      totalAy += this.gravity;
    }
    
    // Step 2: Update velocity using average of old and new acceleration
    dot.vx += 0.5 * (prevAx + ax) * this.timeStep;
    dot.vy += 0.5 * (prevAy + totalAy) * this.timeStep;
    
    // Calculate displacement for this frame
    const displacementX = dot.x - initialX;
    const displacementY = dot.y - initialY;
    const displacementMagnitude = Math.sqrt(displacementX * displacementX + displacementY * displacementY);
    
    // Calculate work done by forces
    const workByForce = (gameState.forceX * displacementX + gameState.forceY * displacementY);
    const workByGravity = gameState.gravityEnabled ? (dot.mass * this.gravity * displacementY) : 0;
    const workByFriction = gameState.frictionEnabled ? 
      -gameState.frictionCoefficient * dot.mass * 9.8 * displacementMagnitude * 0.1 : 0;
    
    const totalWork = workByForce + workByGravity + workByFriction;
    this.totalWorkDone += totalWork;
    
    // Apply friction if enabled (as velocity damping)
    if (gameState.frictionEnabled) {
      dot.vx *= gameState.frictionCoefficient;
      dot.vy *= gameState.frictionCoefficient;
    }
    
    // Handle collisions
    this.handleCollisions(dot, gameState);
    
    // Handle dot-to-dot collisions
    if (this.dots && this.dots.length > 1) {
      this.handleDotCollisions(dot, this.dots);
    }
    
    // Update trail with enhanced data
    dot.trail.push({ 
      x: dot.x, 
      y: dot.y,
      vx: dot.vx,
      vy: dot.vy,
      time: this.frameCount * this.timeStep
    });
    if (dot.trail.length > 60) { // Extended trail for better path visualization
      dot.trail.shift();
    }
    
    // Store current acceleration for next frame
    this.previousAccelerations.set(dotId, { x: ax, y: totalAy });
    
    return { 
      ax, 
      ay: totalAy, 
      displacementX,
      displacementY,
      displacementMagnitude,
      time: this.frameCount * this.timeStep,
      workByForce,
      workByGravity,
      workByFriction,
      totalWork,
      cumulativeWork: this.totalWorkDone
    };
  }

  handleCollisions(dot, gameState) {
    // Boundary collisions
    if (dot.x - dot.radius < 0) {
      dot.x = dot.radius;
      dot.vx *= -0.8;
    }
    if (dot.x + dot.radius > this.canvas.width) {
      dot.x = this.canvas.width - dot.radius;
      dot.vx *= -0.8;
    }
    
    // Floor collision if gravity enabled
    if (gameState.gravityEnabled) {
      const floorY = this.canvas.height - 50;
      if (dot.y + dot.radius > floorY) {
        dot.y = floorY - dot.radius;
        dot.vy *= -0.6; // Inelastic collision
      }
    } else {
      // Normal ceiling/floor collision
      if (dot.y - dot.radius < 0) {
        dot.y = dot.radius;
        dot.vy *= -0.8;
      }
      if (dot.y + dot.radius > this.canvas.height) {
        dot.y = this.canvas.height - dot.radius;
        dot.vy *= -0.8;
      }
    }
  }

  getSpeed(dot) {
    return Math.sqrt(dot.vx * dot.vx + dot.vy * dot.vy);
  }
  
  getKineticEnergy(dot) {
    const speed = this.getSpeed(dot);
    return 0.5 * dot.mass * speed * speed;
  }
  
  getPotentialEnergy(dot, gameState) {
    if (!gameState.gravityEnabled) return 0;
    // Using canvas height as reference level
    const height = (this.canvas.height - 50) - dot.y;
    return dot.mass * this.gravity * height * 100; // Scale for visibility
  }
  
  getTotalEnergy(dot, gameState) {
    return this.getKineticEnergy(dot) + this.getPotentialEnergy(dot, gameState);
  }
  
  getPower(dot, force, timeInterval) {
    const work = force.x * dot.vx + force.y * dot.vy;
    return Math.abs(work);
  }
  
  getMomentum(dot) {
    return {
      x: dot.mass * dot.vx,
      y: dot.mass * dot.vy,
      magnitude: dot.mass * this.getSpeed(dot)
    };
  }
  
  getRelativeVelocity(dot1, dot2) {
    return {
      x: dot1.vx - dot2.vx,
      y: dot1.vy - dot2.vy
    };
  }
  
  calculateDistance(dot1, dot2) {
    const dx = dot1.x - dot2.x;
    const dy = dot1.y - dot2.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
  
  handleDotCollisions(currentDot, allDots) {
    allDots.forEach(otherDot => {
      if (currentDot === otherDot) return;
      
      const distance = this.calculateDistance(currentDot, otherDot);
      const minDistance = currentDot.radius + otherDot.radius;
      
      if (distance < minDistance) {
        // Elastic collision physics
        const dx = otherDot.x - currentDot.x;
        const dy = otherDot.y - currentDot.y;
        const angle = Math.atan2(dy, dx);
        
        // Separate overlapping dots
        const overlap = minDistance - distance;
        const separationX = overlap * Math.cos(angle) / 2;
        const separationY = overlap * Math.sin(angle) / 2;
        
        currentDot.x -= separationX;
        currentDot.y -= separationY;
        otherDot.x += separationX;
        otherDot.y += separationY;
        
        // Calculate relative velocity
        const v1 = Math.sqrt(currentDot.vx ** 2 + currentDot.vy ** 2);
        const v2 = Math.sqrt(otherDot.vx ** 2 + otherDot.vy ** 2);
        
        const dir1 = Math.atan2(currentDot.vy, currentDot.vx);
        const dir2 = Math.atan2(otherDot.vy, otherDot.vx);
        
        const v1x = v1 * Math.cos(dir1 - angle);
        const v1y = v1 * Math.sin(dir1 - angle);
        const v2x = v2 * Math.cos(dir2 - angle);
        const v2y = v2 * Math.sin(dir2 - angle);
        
        // Conservation of momentum and energy (elastic collision)
        const m1 = currentDot.mass;
        const m2 = otherDot.mass;
        
        const v1x_final = ((m1 - m2) * v1x + 2 * m2 * v2x) / (m1 + m2);
        const v2x_final = ((m2 - m1) * v2x + 2 * m1 * v1x) / (m1 + m2);
        
        // Convert back to x,y coordinates
        currentDot.vx = Math.cos(angle) * v1x_final + Math.cos(angle + Math.PI/2) * v1y;
        currentDot.vy = Math.sin(angle) * v1x_final + Math.sin(angle + Math.PI/2) * v1y;
        otherDot.vx = Math.cos(angle) * v2x_final + Math.cos(angle + Math.PI/2) * v2y;
        otherDot.vy = Math.sin(angle) * v2x_final + Math.sin(angle + Math.PI/2) * v2y;
      }
    });
  }
  
  setDots(dots) {
    this.dots = dots;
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
