import { PhysicsEngine } from './physics.js';
import { Renderer } from './renderer.js';
import { UIControls } from './ui-controls.js';
import { InputHandler } from './input-handler.js';

export class Game {
  constructor() {
    this.canvas = document.getElementById("game");
    this.ctx = this.canvas.getContext("2d");
    
    this.setupCanvas();
    this.initializeGameObjects();
    this.initializeSystems();
  }

  setupCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  initializeGameObjects() {
    this.dots = [{
      x: this.canvas.width / 2,
      y: this.canvas.height / 2,
      radius: 8,
      vx: 0,
      vy: 0,
      trail: [],
      color: '#4CAF50',
      mass: 1.0,
      id: 'dot1'
    }];

    this.gameState = {
      frictionEnabled: true,
      gravityEnabled: false,
      isPaused: false,
      forceX: 0,
      forceY: 0,
      selectedDot: 0,
      time: 0,
      forceStrength: 0.2,
      frictionCoefficient: 0.98,
      projectileMode: false,
      launchAngle: 45,
      launchSpeed: 10,
      showTrajectory: false,
      circularMode: false,
      circularRadius: 100,
      circularCenter: { x: this.canvas.width / 2, y: this.canvas.height / 2 },
      centripetalForce: 0.5
    };
  }

  initializeSystems() {
    this.physics = new PhysicsEngine(this.canvas);
    this.renderer = new Renderer(this.canvas, this.ctx);
    this.ui = new UIControls(this.physics, this.gameState);
    this.input = new InputHandler();
  }

  updatePhysics() {
    const selectedDot = this.dots[this.gameState.selectedDot];
    
    // Set dots in physics engine for collision detection
    this.physics.setDots(this.dots);
    
    // Apply circular motion constraints if enabled (before physics update)
    if (this.gameState.circularMode) {
      this.updateCircularMotion(selectedDot);
    }
    
    const physicsData = this.physics.updatePhysics(
      selectedDot, 
      this.gameState, 
      this.input.getKeys()
    );
    
    // Update force display (circular motion may have modified forces)
    this.gameState.forceX = physicsData.ax * selectedDot.mass;
    this.gameState.forceY = physicsData.ay * selectedDot.mass;
    this.gameState.time = physicsData.time;
    
    // Update UI with enhanced data
    this.ui.updatePhysicsDisplay(selectedDot, physicsData);
    this.ui.updateAccelerationDisplay(physicsData.ax, physicsData.ay);
  }

  render() {
    this.renderer.draw(this.dots, this.gameState);
  }

  handleUIEvents() {
    // Handle color changes
    document.querySelectorAll('.color-option').forEach(option => {
      option.addEventListener('click', () => {
        const selectedDot = this.dots[this.gameState.selectedDot];
        selectedDot.color = option.dataset.color;
      });
    });

    // Handle mass changes
    const massSlider = document.getElementById('massSlider');
    massSlider.addEventListener('input', () => {
      const selectedDot = this.dots[this.gameState.selectedDot];
      selectedDot.mass = parseFloat(massSlider.value);
    });
    
    // Handle force strength changes
    const forceSlider = document.getElementById('forceSlider');
    const forceValue = document.getElementById('forceValue');
    forceSlider.addEventListener('input', () => {
      this.gameState.forceStrength = parseFloat(forceSlider.value);
      forceValue.textContent = this.gameState.forceStrength.toFixed(1);
      this.physics.forceMagnitude = this.gameState.forceStrength;
    });
    
    // Handle friction coefficient changes
    const frictionSlider = document.getElementById('frictionSlider');
    const frictionValue = document.getElementById('frictionValue');
    frictionSlider.addEventListener('input', () => {
      this.gameState.frictionCoefficient = parseFloat(frictionSlider.value);
      frictionValue.textContent = this.gameState.frictionCoefficient.toFixed(2);
    });

    // Handle toggle buttons
    document.getElementById('frictionToggle').addEventListener('click', () => {
      this.gameState.frictionEnabled = !this.gameState.frictionEnabled;
    });

    document.getElementById('gravityToggle').addEventListener('click', () => {
      this.gameState.gravityEnabled = !this.gameState.gravityEnabled;
    });

    document.getElementById('pauseToggle').addEventListener('click', () => {
      this.gameState.isPaused = !this.gameState.isPaused;
    });

    document.getElementById('stepBtn').addEventListener('click', () => {
      if (this.gameState.isPaused) {
        this.updatePhysics();
        this.render();
      }
    });
    
    // Handle multi-dot controls
    document.getElementById('addDotBtn').addEventListener('click', () => {
      this.addDot();
    });
    
    document.getElementById('removeDotBtn').addEventListener('click', () => {
      this.removeDot();
    });
    
    document.getElementById('clearDotsBtn').addEventListener('click', () => {
      this.clearAllDots();
    });
    
    // Handle projectile controls
    document.getElementById('projectileToggle').addEventListener('click', () => {
      this.gameState.projectileMode = !this.gameState.projectileMode;
      this.gameState.gravityEnabled = this.gameState.projectileMode;
      this.gameState.frictionEnabled = !this.gameState.projectileMode;
    });
    
    document.getElementById('trajectoryToggle').addEventListener('click', () => {
      this.gameState.showTrajectory = !this.gameState.showTrajectory;
    });
    
    const angleSlider = document.getElementById('angleSlider');
    const angleValue = document.getElementById('angleValue');
    angleSlider.addEventListener('input', () => {
      this.gameState.launchAngle = parseFloat(angleSlider.value);
      angleValue.textContent = this.gameState.launchAngle.toFixed(0);
    });
    
    const speedSlider = document.getElementById('speedSlider');
    const speedValue = document.getElementById('speedValue');
    speedSlider.addEventListener('input', () => {
      this.gameState.launchSpeed = parseFloat(speedSlider.value);
      speedValue.textContent = this.gameState.launchSpeed.toFixed(1);
    });
    
    document.getElementById('launchBtn').addEventListener('click', () => {
      this.launchProjectile();
    });
    
    // Handle circular motion controls
    document.getElementById('circularToggle').addEventListener('click', () => {
      this.gameState.circularMode = !this.gameState.circularMode;
      if (this.gameState.circularMode) {
        this.gameState.projectileMode = false;
        this.gameState.gravityEnabled = false;
        this.gameState.frictionEnabled = false;
      }
    });
    
    const radiusSlider = document.getElementById('radiusSlider');
    const radiusValue = document.getElementById('radiusValue');
    radiusSlider.addEventListener('input', () => {
      this.gameState.circularRadius = parseFloat(radiusSlider.value);
      radiusValue.textContent = this.gameState.circularRadius.toFixed(0);
    });
    
    const centripetalSlider = document.getElementById('centripetalSlider');
    const centripetalValue = document.getElementById('centripetalValue');
    centripetalSlider.addEventListener('input', () => {
      this.gameState.centripetalForce = parseFloat(centripetalSlider.value);
      centripetalValue.textContent = this.gameState.centripetalForce.toFixed(2);
    });
    
    document.getElementById('resetCircularBtn').addEventListener('click', () => {
      this.resetCircularMotion();
    });
  }

  addDot() {
    const colors = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0'];
    const newDot = {
      x: Math.random() * (this.canvas.width - 100) + 50,
      y: Math.random() * (this.canvas.height - 100) + 50,
      radius: 8,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      trail: [],
      color: colors[this.dots.length % colors.length],
      mass: 1.0,
      id: `dot${this.dots.length + 1}`
    };
    this.dots.push(newDot);
    this.renderer.multipleDots = true;
  }
  
  removeDot() {
    if (this.dots.length > 1) {
      this.dots.splice(this.gameState.selectedDot, 1);
      this.gameState.selectedDot = Math.min(this.gameState.selectedDot, this.dots.length - 1);
      if (this.dots.length === 1) {
        this.renderer.multipleDots = false;
      }
    }
  }
  
  clearAllDots() {
    this.dots = [{
      x: this.canvas.width / 2,
      y: this.canvas.height / 2,
      radius: 8,
      vx: 0,
      vy: 0,
      trail: [],
      color: '#4CAF50',
      mass: 1.0,
      id: 'dot1'
    }];
    this.gameState.selectedDot = 0;
    this.renderer.multipleDots = false;
  }
  
  launchProjectile() {
    const selectedDot = this.dots[this.gameState.selectedDot];
    const angleRad = (this.gameState.launchAngle * Math.PI) / 180;
    
    selectedDot.vx = this.gameState.launchSpeed * Math.cos(angleRad);
    selectedDot.vy = -this.gameState.launchSpeed * Math.sin(angleRad); // Negative for upward
    
    // Clear trail for clean trajectory visualization
    selectedDot.trail = [];
  }
  
  calculateTrajectory(dot) {
    const trajectory = [];
    const angleRad = (this.gameState.launchAngle * Math.PI) / 180;
    const v0x = this.gameState.launchSpeed * Math.cos(angleRad);
    const v0y = -this.gameState.launchSpeed * Math.sin(angleRad);
    const g = this.physics.gravity;
    
    let x = dot.x;
    let y = dot.y;
    let vx = v0x;
    let vy = v0y;
    const dt = 0.1; // Time step for prediction
    
    for (let t = 0; t < 10; t += dt) { // Predict 10 seconds
      x = dot.x + v0x * t;
      y = dot.y + v0y * t + 0.5 * g * t * t;
      
      // Stop if hit ground or boundaries
      if (y > this.canvas.height - 50 || x > this.canvas.width || x < 0) {
        break;
      }
      
      trajectory.push({ x, y });
    }
    
    return trajectory;
  }
  
  resetCircularMotion() {
    const selectedDot = this.dots[this.gameState.selectedDot];
    const angle = 0; // Start at rightmost point
    const radius = this.gameState.circularRadius;
    
    selectedDot.x = this.gameState.circularCenter.x + radius;
    selectedDot.y = this.gameState.circularCenter.y;
    
    // Set tangential velocity for circular motion
    const speed = Math.sqrt(this.gameState.centripetalForce * radius / selectedDot.mass);
    selectedDot.vx = 0;
    selectedDot.vy = -speed; // Start moving upward
    
    selectedDot.trail = [];
  }
  
  updateCircularMotion(dot) {
    if (!this.gameState.circularMode) return;
    
    const centerX = this.gameState.circularCenter.x;
    const centerY = this.gameState.circularCenter.y;
    const dx = dot.x - centerX;
    const dy = dot.y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > 0) {
      // Apply centripetal force toward center
      const forceMagnitude = this.gameState.centripetalForce;
      const fx = -forceMagnitude * (dx / distance);
      const fy = -forceMagnitude * (dy / distance);
      
      // Update game state forces for Verlet integration
      this.gameState.forceX = fx;
      this.gameState.forceY = fy;
      
      // Constrain to circular path (position correction)
      const targetRadius = this.gameState.circularRadius;
      if (Math.abs(distance - targetRadius) > 1) {
        // Correct position to maintain radius
        const correction = (targetRadius - distance) / distance;
        dot.x += dx * correction;
        dot.y += dy * correction;
        
        // Adjust velocity to be tangential (for circular motion stability)
        const tangentX = -dy / distance;
        const tangentY = dx / distance;
        const speed = Math.sqrt(dot.vx * dot.vx + dot.vy * dot.vy);
        dot.vx = tangentX * speed;
        dot.vy = tangentY * speed;
      }
    }
  }
  
  start() {
    this.handleUIEvents();
    this.gameLoop();
  }

  gameLoop() {
    if (!this.gameState.isPaused) {
      this.updatePhysics();
    }
    this.render();
    requestAnimationFrame(() => this.gameLoop());
  }
}
