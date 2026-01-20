export class UIControls {
  constructor(physics = null, gameState = null) {
    this.physics = physics;
    this.gameState = gameState;
    this.setupColorSelector();
    this.setupMassSlider();
    this.setupToggleButtons();
  }

  setupColorSelector() {
    document.querySelectorAll('.color-option').forEach(option => {
      option.addEventListener('click', function() {
        document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        return this.dataset.color;
      });
    });
  }

  setupMassSlider() {
    const massSlider = document.getElementById('massSlider');
    const massValue = document.getElementById('massValue');
    
    massSlider.addEventListener('input', function() {
      const mass = parseFloat(this.value);
      massValue.textContent = mass.toFixed(1);
      return mass;
    });
  }

  setupToggleButtons() {
    const frictionToggle = document.getElementById('frictionToggle');
    const gravityToggle = document.getElementById('gravityToggle');
    const pauseToggle = document.getElementById('pauseToggle');
    const stepBtn = document.getElementById('stepBtn');

    frictionToggle.addEventListener('click', function() {
      const enabled = !this.classList.contains('off');
      this.textContent = `Friction: ${enabled ? 'ON' : 'OFF'}`;
      this.classList.toggle('off', !enabled);
      return enabled;
    });

    gravityToggle.addEventListener('click', function() {
      const enabled = !this.classList.contains('off');
      this.textContent = `Gravity: ${enabled ? 'ON' : 'OFF'}`;
      this.classList.toggle('off', !enabled);
      return enabled;
    });

    pauseToggle.addEventListener('click', function() {
      const paused = !this.classList.contains('off');
      this.textContent = `Pause: ${paused ? 'ON' : 'OFF'}`;
      this.classList.toggle('off', paused);
      return paused;
    });

    stepBtn.addEventListener('click', function() {
      return true; // Signal to step when paused
    });
  }

  updatePhysicsDisplay(dot, physicsData = null) {
    const speed = Math.sqrt(dot.vx * dot.vx + dot.vy * dot.vy);
    const momentum = Math.sqrt((dot.mass * dot.vx) ** 2 + (dot.mass * dot.vy) ** 2);
    const kineticEnergy = 0.5 * dot.mass * speed * speed;
    
    let displayHTML = `Position: (${Math.round(dot.x)}, ${Math.round(dot.y)})<br>`;
    displayHTML += `Velocity: (${dot.vx.toFixed(2)}, ${dot.vy.toFixed(2)})<br>`;
    displayHTML += `Speed: ${speed.toFixed(2)}<br>`;
    
    if (physicsData) {
      displayHTML += `Displacement: (${physicsData.displacementX.toFixed(3)}, ${physicsData.displacementY.toFixed(3)})<br>`;
      displayHTML += `|Δr|: ${physicsData.displacementMagnitude.toFixed(3)}<br>`;
      displayHTML += `Time: ${physicsData.time.toFixed(2)}s`;
    }
    
    document.getElementById('physicsDisplay').innerHTML = displayHTML;
    
    // Update enhanced physics display
    const enhancedDisplay = document.getElementById('enhancedPhysicsDisplay');
    if (enhancedDisplay) {
      const potentialEnergy = this.physics ? this.physics.getPotentialEnergy(dot, this.gameState) : 0;
      const totalEnergy = kineticEnergy + potentialEnergy;
      
      enhancedDisplay.innerHTML = 
        `Momentum: ${momentum.toFixed(2)}<br>` +
        `Kinetic Energy: ${kineticEnergy.toFixed(2)}<br>` +
        `Potential Energy: ${potentialEnergy.toFixed(2)}<br>` +
        `Total Energy: ${totalEnergy.toFixed(2)}<br>` +
        `Mass: ${dot.mass.toFixed(1)}`;
    }
    
    // Update work-energy display
    const workDisplay = document.getElementById('workEnergyDisplay');
    if (workDisplay && physicsData) {
      workDisplay.innerHTML = 
        `Work by Force: ${physicsData.workByForce.toFixed(3)}<br>` +
        `Work by Gravity: ${physicsData.workByGravity.toFixed(3)}<br>` +
        `Work by Friction: ${physicsData.workByFriction.toFixed(3)}<br>` +
        `Total Work: ${physicsData.totalWork.toFixed(3)}<br>` +
        `Cumulative Work: ${physicsData.cumulativeWork.toFixed(2)}`;
    }
  }

  updateAccelerationDisplay(ax, ay) {
    document.getElementById('accelDisplay').textContent = `(${ax.toFixed(2)}, ${ay.toFixed(2)})`;
  }
}
