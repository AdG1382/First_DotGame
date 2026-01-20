# PhysicsEngine Class API

Handles all physics calculations and simulations using real-world physics principles.

## Constructor

```javascript
new PhysicsEngine(canvas)
```

Creates a new physics engine instance.

### Parameters
- **canvas**: HTMLCanvasElement - Canvas for boundary calculations

### Properties
- **canvas**: HTMLCanvasElement - Reference canvas
- **gravity**: number = 0.1 - Gravitational acceleration (pixels/frame²)
- **forceMagnitude**: number = 0.2 - Force applied per key press (pixels/frame²)

## Methods

### updatePhysics()
```javascript
updatePhysics(dot, gameState, keys): {ax, ay}
```
Performs one physics simulation timestep.

### Parameters
- **dot**: Object - Physics object with position, velocity, mass
- **gameState**: Object - Game settings (friction, gravity, etc.)
- **keys**: Object - Current keyboard state

### Returns
- **{ax, ay}**: Object - Calculated acceleration values

### Physics Steps

1. **Force Calculation**
   ```javascript
   gameState.forceX = 0;
   gameState.forceY = 0;
   
   if (keys["ArrowUp"]) gameState.forceY = -this.forceMagnitude;
   if (keys["ArrowDown"]) gameState.forceY = this.forceMagnitude;
   if (keys["ArrowLeft"]) gameState.forceX = -this.forceMagnitude;
   if (keys["ArrowRight"]) gameState.forceX = this.forceMagnitude;
   ```

2. **Acceleration (Newton's Second Law)**
   ```javascript
   const ax = gameState.forceX / dot.mass;
   const ay = gameState.forceY / dot.mass;
   ```

3. **Velocity Integration**
   ```javascript
   dot.vx += ax;
   dot.vy += ay;
   ```

4. **Gravity Application**
   ```javascript
   if (gameState.gravityEnabled) {
     dot.vy += this.gravity;
   }
   ```

5. **Position Integration**
   ```javascript
   dot.x += dot.vx;
   dot.y += dot.vy;
   ```

6. **Friction Application**
   ```javascript
   if (gameState.frictionEnabled) {
     dot.vx *= 0.98;
     dot.vy *= 0.98;
   }
   ```

7. **Collision Handling**
   ```javascript
   this.handleCollisions(dot, gameState);
   ```

8. **Trail Update**
   ```javascript
   dot.trail.push({ x: dot.x, y: dot.y });
   if (dot.trail.length > 30) {
     dot.trail.shift();
   }
   ```

### handleCollisions()
```javascript
handleCollisions(dot, gameState): void
```
Handles boundary collisions with energy loss.

#### Boundary Collisions
- **Left/Right Walls**: Velocity reversal with 0.8 restitution
- **Ceiling**: Velocity reversal with 0.8 restitution
- **Floor**: Different behavior based on gravity state

#### Collision Physics
```javascript
// Wall collision
if (dot.x - dot.radius < 0) {
  dot.x = dot.radius;
  dot.vx *= -0.8;  // 80% energy retention
}

// Floor collision (gravity mode)
if (gameState.gravityEnabled) {
  const floorY = this.canvas.height - 50;
  if (dot.y + dot.radius > floorY) {
    dot.y = floorY - dot.radius;
    dot.vy *= -0.6;  // 60% energy retention (more inelastic)
  }
}
```

### getSpeed()
```javascript
getSpeed(dot): number
```
Calculates current speed from velocity components.

```javascript
return Math.sqrt(dot.vx * dot.vx + dot.vy * dot.vy);
```

## Physics Constants

| Constant | Value | Description |
|----------|-------|-------------|
| `gravity` | 0.1 | Gravitational acceleration (pixels/frame²) |
| `forceMagnitude` | 0.2 | Applied force per key press |
| `frictionCoefficient` | 0.98 | Velocity damping factor |
| `wallRestitution` | 0.8 | Energy retained after wall collision |
| `floorRestitution` | 0.6 | Energy retained after floor collision |
| `trailLength` | 30 | Number of trail points maintained |

## Physics Formulas

### Newton's Second Law
```
F = ma
a = F/m
```

### Euler Integration
```
v(t+Δt) = v(t) + a·Δt
x(t+Δt) = x(t) + v·Δt
```

### Friction Force (Simplified)
```
F_friction = -μ·v
v_new = v_old × 0.98
```

### Collision Response
```
v_new = -v_old × e
```
Where `e` is the coefficient of restitution.

## Performance Notes

- **Fixed Timestep**: Physics updates at consistent 60 FPS
- **Simple Integration**: Uses Euler method (sufficient for educational purposes)
- **Boundary Checking**: Simple AABB collision detection
- **Memory Management**: Trail length limited to prevent memory growth

## Extension Points

The physics engine is designed for easy extension:

1. **New Forces**: Add force calculations in `updatePhysics()`
2. **Advanced Collisions**: Enhance `handleCollisions()` for complex shapes
3. **Integration Methods**: Replace Euler with Verlet or RK4
4. **Environmental Effects**: Add wind, buoyancy, magnetic fields
