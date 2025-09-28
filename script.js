// Physiotherapy Exercise Recommendation System - JavaScript

// Global variables
let signalChart = null;
let currentSignalType = null;
let currentTimestamp = null;

// Hardcoded prediction data based on signal type
const predictionData = {
    eeg: {
        severity: 3,
        sparsity: 0.65,
        signalName: "Electroencephalogram (EEG)"
    },
    ecg: {
        severity: 1,
        sparsity: 0.22,
        signalName: "Electrocardiogram (ECG)"
    }
};

// Exercise recommendations based on severity grade
const exerciseRecommendations = {
    0: [
        "Gentle neck stretches",
        "Basic range of motion exercises",
        "Breathing exercises",
        "Light walking"
    ],
    1: [
        "Gentle stretching",
        "Range of motion exercises",
        "Balance training with support",
        "Light aerobic activity"
    ],
    2: [
        "Light resistance training",
        "Balance exercises",
        "Coordination training",
        "Moderate stretching"
    ],
    3: [
        "Light resistance training",
        "Balance exercises",
        "Functional movement training",
        "Endurance building activities"
    ],
    4: [
        "Moderate resistance training",
        "Gait training",
        "Advanced balance exercises",
        "Strength building activities"
    ],
    5: [
        "Moderate resistance training",
        "Gait training",
        "Intensive rehabilitation exercises",
        "Advanced motor skill training"
    ]
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize the application
 */
function initializeApp() {
    console.log('Initializing Physiotherapy Exercise Recommendation System...');
    
    // Initialize Chart.js
    initializeChart();
    
    // Add event listeners
    setupEventListeners();
    
    // Update timestamp
    updateLastAnalysisTime();
    
    console.log('Application initialized successfully');
}

/**
 * Initialize Chart.js for signal visualization
 */
function initializeChart() {
    const ctx = document.getElementById('signalChart').getContext('2d');
    
    signalChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Signal Amplitude',
                data: [],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Time (seconds)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Amplitude (μV)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        font: {
                            size: 12,
                            weight: 'bold'
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#667eea',
                    borderWidth: 1
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

/**
 * Setup event listeners for buttons and forms
 */
function setupEventListeners() {
    // Signal simulation buttons
    document.getElementById('simulateEEG').addEventListener('click', function() {
        simulateSignal('eeg');
    });
    
    document.getElementById('simulateECG').addEventListener('click', function() {
        simulateSignal('ecg');
    });
    
    // Clinician override form
    document.getElementById('overrideForm').addEventListener('submit', function(e) {
        e.preventDefault();
        handleClinicianOverride();
    });
    
    // Add loading states to buttons
    addLoadingStates();
}

/**
 * Simulate signal generation and display results
 * @param {string} signalType - Type of signal ('eeg' or 'ecg')
 */
function simulateSignal(signalType) {
    console.log(`Simulating ${signalType.toUpperCase()} signal...`);
    
    currentSignalType = signalType;
    currentTimestamp = new Date();
    
    // Show loading state
    showLoadingState(signalType);
    
    // Simulate processing delay
    setTimeout(() => {
        // Generate signal data
        const signalData = generateSignalData(signalType);
        
        // Update chart
        updateChart(signalData, signalType);
        
        // Update signal info
        updateSignalInfo(signalType);
        
        // Update predictions
        updatePredictions(signalType);
        
        // Update exercise recommendations
        updateExerciseRecommendations(signalType);
        
        // Update last analysis time
        updateLastAnalysisTime();
        
        // Hide loading state
        hideLoadingState(signalType);
        
        // Add animations
        addResultAnimations();
        
        console.log(`${signalType.toUpperCase()} signal simulation completed`);
    }, 1500); // 1.5 second delay to simulate processing
}

/**
 * Generate simulated signal data
 * @param {string} signalType - Type of signal
 * @returns {Object} Signal data with time and amplitude arrays
 */
function generateSignalData(signalType) {
    const duration = 10; // seconds
    const sampleRate = 100; // samples per second
    const totalSamples = duration * sampleRate;
    const timeData = [];
    const amplitudeData = [];
    
    // Generate time array
    for (let i = 0; i < totalSamples; i++) {
        timeData.push((i / sampleRate).toFixed(1));
    }
    
    // Generate amplitude data based on signal type
    for (let i = 0; i < totalSamples; i++) {
        const t = i / sampleRate;
        let amplitude;
        
        if (signalType === 'eeg') {
            // EEG-like signal: combination of different frequency components
            amplitude = 50 * Math.sin(2 * Math.PI * 8 * t) +  // Alpha waves (8Hz)
                       30 * Math.sin(2 * Math.PI * 12 * t) +  // Beta waves (12Hz)
                       20 * Math.sin(2 * Math.PI * 4 * t) +   // Theta waves (4Hz)
                       (Math.random() - 0.5) * 20;            // Noise
        } else {
            // ECG-like signal: periodic spikes
            const heartRate = 72; // BPM
            const period = 60 / heartRate;
            const phase = (t % period) / period;
            
            if (phase < 0.1) {
                amplitude = 200 * Math.sin(Math.PI * phase / 0.1); // QRS complex
            } else if (phase < 0.2) {
                amplitude = -50 * Math.sin(Math.PI * (phase - 0.1) / 0.1); // T wave
            } else {
                amplitude = (Math.random() - 0.5) * 10; // Baseline with noise
            }
        }
        
        amplitudeData.push(amplitude);
    }
    
    return {
        time: timeData,
        amplitude: amplitudeData
    };
}

/**
 * Update the chart with new signal data
 * @param {Object} signalData - Generated signal data
 * @param {string} signalType - Type of signal
 */
function updateChart(signalData, signalType) {
    // Update chart data
    signalChart.data.labels = signalData.time;
    signalChart.data.datasets[0].data = signalData.amplitude;
    
    // Update chart colors based on signal type
    if (signalType === 'eeg') {
        signalChart.data.datasets[0].borderColor = '#667eea';
        signalChart.data.datasets[0].backgroundColor = 'rgba(102, 126, 234, 0.1)';
    } else {
        signalChart.data.datasets[0].borderColor = '#11998e';
        signalChart.data.datasets[0].backgroundColor = 'rgba(17, 153, 142, 0.1)';
    }
    
    // Update chart title
    signalChart.data.datasets[0].label = `${signalType.toUpperCase()} Signal Amplitude`;
    
    // Update y-axis label
    signalChart.options.scales.y.title.text = signalType === 'eeg' ? 'Amplitude (μV)' : 'Amplitude (mV)';
    
    // Update and animate chart
    signalChart.update('active');
}

/**
 * Update signal information display
 * @param {string} signalType - Type of signal
 */
function updateSignalInfo(signalType) {
    const signalInfo = document.getElementById('signalInfo');
    const prediction = predictionData[signalType];
    
    signalInfo.innerHTML = `
        <div class="alert alert-info fade-in">
            <i class="fas fa-check-circle me-2"></i>
            <strong>${prediction.signalName}</strong> signal successfully generated and analyzed
            <br><small>Signal duration: 10 seconds | Sample rate: 100 Hz | Generated at: ${currentTimestamp.toLocaleTimeString()}</small>
        </div>
    `;
}

/**
 * Update prediction results display
 * @param {string} signalType - Type of signal
 */
function updatePredictions(signalType) {
    const predictionResults = document.getElementById('predictionResults');
    const prediction = predictionData[signalType];
    
    predictionResults.innerHTML = `
        <div class="prediction-item fade-in">
            <div class="prediction-label">Predicted Stroke Severity</div>
            <div class="prediction-value">${prediction.severity}/5</div>
        </div>
        <div class="prediction-item fade-in" style="animation-delay: 0.2s;">
            <div class="prediction-label">Brain Sparsity Score</div>
            <div class="prediction-value">${prediction.sparsity.toFixed(2)}</div>
        </div>
    `;
}

/**
 * Update exercise recommendations based on severity
 * @param {string} signalType - Type of signal
 */
function updateExerciseRecommendations(signalType) {
    const exerciseContainer = document.getElementById('exerciseRecommendations');
    const prediction = predictionData[signalType];
    const exercises = exerciseRecommendations[prediction.severity];
    
    exerciseContainer.innerHTML = `
        <div class="exercise-category slide-in-left">
            <h5><i class="fas fa-dumbbell me-2"></i>Recommended Exercises (Severity Grade ${prediction.severity})</h5>
            <ul>
                ${exercises.map(exercise => `<li class="slide-in-left">${exercise}</li>`).join('')}
            </ul>
        </div>
    `;
}

/**
 * Handle clinician override form submission
 */
function handleClinicianOverride() {
    const grade = document.getElementById('clinicianGrade').value;
    const comments = document.getElementById('clinicianComments').value;
    
    // Validate input
    if (!grade || grade < 0 || grade > 5) {
        alert('Please enter a valid severity grade between 0 and 5');
        return;
    }
    
    // Show confirmation
    alert('Override submitted!');
    
    // Clear form
    document.getElementById('overrideForm').reset();
    
    console.log('Clinician override submitted:', { grade, comments });
}

/**
 * Update last analysis timestamp
 */
function updateLastAnalysisTime() {
    const lastAnalysisElement = document.getElementById('lastAnalysis');
    if (currentTimestamp) {
        lastAnalysisElement.textContent = currentTimestamp.toLocaleString();
    }
}

/**
 * Show loading state for signal simulation
 * @param {string} signalType - Type of signal
 */
function showLoadingState(signalType) {
    const button = document.getElementById(signalType === 'eeg' ? 'simulateEEG' : 'simulateECG');
    const originalText = button.innerHTML;
    
    button.disabled = true;
    button.innerHTML = `<span class="loading me-2"></span>Processing...`;
    
    // Store original text for restoration
    button.dataset.originalText = originalText;
}

/**
 * Hide loading state for signal simulation
 * @param {string} signalType - Type of signal
 */
function hideLoadingState(signalType) {
    const button = document.getElementById(signalType === 'eeg' ? 'simulateEEG' : 'simulateECG');
    
    button.disabled = false;
    button.innerHTML = button.dataset.originalText;
}

/**
 * Add loading states to buttons
 */
function addLoadingStates() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Add a subtle click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

/**
 * Add animations to result elements
 */
function addResultAnimations() {
    // Add staggered animations to prediction items
    const predictionItems = document.querySelectorAll('.prediction-item');
    predictionItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
        item.classList.add('fade-in');
    });
    
    // Add animation to exercise list items
    const exerciseItems = document.querySelectorAll('.exercise-list li');
    exerciseItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('slide-in-left');
    });
}

/**
 * Utility function to format numbers
 * @param {number} num - Number to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted number
 */
function formatNumber(num, decimals = 2) {
    return num.toFixed(decimals);
}

/**
 * Utility function to get severity description
 * @param {number} severity - Severity grade (0-5)
 * @returns {string} Severity description
 */
function getSeverityDescription(severity) {
    const descriptions = {
        0: 'No impairment',
        1: 'Minimal impairment',
        2: 'Mild impairment',
        3: 'Moderate impairment',
        4: 'Severe impairment',
        5: 'Critical impairment'
    };
    return descriptions[severity] || 'Unknown severity';
}

// Export functions for potential future use
window.PhysioSystem = {
    simulateSignal,
    generateSignalData,
    formatNumber,
    getSeverityDescription
};

